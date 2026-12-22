// A small stand-in music app: the same kinds of parts BlackGlass looks for, laid out the same way,
// with made-up songs. It writes down what happens so the tests can check it.
#import <UIKit/UIKit.h>
#import <MediaPlayer/MediaPlayer.h>
#import <dlfcn.h>

static NSMutableArray *gLog;
static int gSong = 2, gRestarts, gSwiped, gPrev;
static double gStart;
static NSString *logPath(void) { return NSProcessInfo.processInfo.environment[@"BG_LOG"] ?: @"/tmp/bglog.json"; }
static void note(NSString *what) {
    if (!gLog) gLog = [NSMutableArray array];
    [gLog addObject:@{@"t": @(CACurrentMediaTime()), @"what": what, @"song": @(gSong), @"restarts": @(gRestarts), @"swiped": @(gSwiped), @"prev": @(gPrev)}];
    [[NSJSONSerialization dataWithJSONObject:gLog options:0 error:nil] writeToFile:logPath() atomically:YES];
}
static NSString *title(int i) { return [NSString stringWithFormat:@"Test Song %d", i]; }
static UIImage *cover(int i, CGFloat s) {
    return [[[UIGraphicsImageRenderer alloc] initWithSize:CGSizeMake(s, s)] imageWithActions:^(UIGraphicsImageRendererContext *c) {
        [[UIColor colorWithHue:fmod(i * 0.17, 1) saturation:0.8 brightness:0.9 alpha:1] setFill];
        UIRectFill(CGRectMake(0, 0, s, s));
        [[UIColor colorWithHue:fmod(i * 0.17 + 0.4, 1) saturation:0.7 brightness:0.5 alpha:1] setFill];
        [[UIBezierPath bezierPathWithOvalInRect:CGRectMake(s * .2, s * .25, s * .6, s * .6)] fill];
    }];
}
static void tellSystem(double at) {
    gStart = CACurrentMediaTime() - at;
    MPNowPlayingInfoCenter.defaultCenter.nowPlayingInfo = @{MPMediaItemPropertyTitle: title(gSong), MPMediaItemPropertyArtist: @"The Placeholders", MPMediaItemPropertyPlaybackDuration: @200, MPNowPlayingInfoPropertyElapsedPlaybackTime: @(at), MPNowPlayingInfoPropertyPlaybackRate: @1};
}
static void (^gShowSong)(void);
static void go(int to) {
    gSong = to;
    // The real app takes a moment to switch too.
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW, 90 * NSEC_PER_MSEC), dispatch_get_main_queue(), ^{ tellSystem(0); if (gShowSong) gShowSong(); note(@"songShown"); });
}

@interface Win : UIWindow
@end
@implementation Win
- (void)sendEvent:(UIEvent *)e {
    UITouch *t = e.allTouches.anyObject;
    if (e.type == UIEventTypeTouches && t.phase == UITouchPhaseBegan) note(@"touchDown");
    if (e.type == UIEventTypeTouches && (t.phase == UITouchPhaseEnded || t.phase == UITouchPhaseCancelled)) note(@"touchUp");
    [super sendEvent:e];
}
@end

__attribute__((objc_runtime_name("NowPlaying_BarImpl.InformationCollectionView")))
@interface InfoList : UICollectionView
@end
@implementation InfoList
@end
@interface InfoCell : UICollectionViewCell
@property (nonatomic) UILabel *a, *b;
@end
@implementation InfoCell
- (instancetype)initWithFrame:(CGRect)f {
    self = [super initWithFrame:f];
    _a = [[UILabel alloc] initWithFrame:CGRectMake(8, 11, 210, 17)];
    _b = [[UILabel alloc] initWithFrame:CGRectMake(8, 28, 210, 17)];
    _a.font = [UIFont systemFontOfSize:13 weight:UIFontWeightBold];
    _b.font = [UIFont systemFontOfSize:13];
    _a.textColor = _b.textColor = UIColor.whiteColor;
    [self.contentView addSubview:_a]; [self.contentView addSubview:_b];
    return self;
}
@end

__attribute__((objc_runtime_name("NowPlaying_ViewPageImpl.NPVScrollViewController")))
@interface PlayerPage : UIViewController
@end
@implementation PlayerPage
- (void)viewDidLoad {
    [super viewDidLoad];
    CGFloat W = UIScreen.mainScreen.bounds.size.width;
    self.view.backgroundColor = UIColor.blackColor;
    UIImageView *c = [[UIImageView alloc] initWithImage:cover(gSong, 600)];
    c.frame = CGRectMake(24, 150, W - 48, W - 48);
    [self.view addSubview:c];
    UILabel *l = [[UILabel alloc] initWithFrame:CGRectMake(24, 150 + W - 20, W - 48, 30)];
    l.text = title(gSong); l.textColor = UIColor.whiteColor; l.font = [UIFont boldSystemFontOfSize:22];
    [self.view addSubview:l];
}
@end
__attribute__((objc_runtime_name("NowPlaying_ViewPageImpl.NowPlayingOverlayContainer")))
@interface Player : UIViewController
@end
@implementation Player
- (void)viewDidLoad {
    [super viewDidLoad];
    PlayerPage *p = [PlayerPage new];
    [self addChildViewController:p];
    p.view.frame = self.view.bounds;
    p.view.autoresizingMask = 18;
    [self.view addSubview:p.view];
    [p didMoveToParentViewController:self];
    UIButton *x = [UIButton buttonWithType:UIButtonTypeSystem];
    x.frame = CGRectMake(160, UIScreen.mainScreen.bounds.size.height - 110, 80, 44); // BlackGlass hides the one up top on purpose
    x.accessibilityIdentifier = @"closePlayer";
    [x setTitle:@"Close" forState:UIControlStateNormal];
    [x addTarget:self action:@selector(bye) forControlEvents:UIControlEventTouchUpInside];
    [self.view addSubview:x];
}
- (void)bye { [self dismissViewControllerAnimated:YES completion:^{ note(@"playerClosed"); }]; }
- (void)viewDidAppear:(BOOL)a { [super viewDidAppear:a]; note(@"playerOpen"); }
@end

__attribute__((objc_runtime_name("NowPlaying_BarImpl.NowPlayingBarViewController")))
@interface Bar : UIViewController <UICollectionViewDataSource, UICollectionViewDelegate>
@property (nonatomic) UIView *card;
@property (nonatomic) InfoList *list;
@property (nonatomic) UIImageView *pic;
@property (nonatomic) BOOL dark;
@end
@implementation Bar
- (void)viewDidLoad {
    [super viewDidLoad];
    CGFloat w = UIScreen.mainScreen.bounds.size.width - 16;
    _card = [[UIView alloc] initWithFrame:CGRectMake(8, 0, w, 56)];
    _card.layer.cornerRadius = 8;
    _card.backgroundColor = [UIColor colorWithRed:.35 green:.1 blue:.1 alpha:1];
    _card.accessibilityIdentifier = @"mini";
    [self.view addSubview:_card];
    _pic = [[UIImageView alloc] initWithFrame:CGRectMake(8, 8, 40, 40)];
    [_card addSubview:_pic];
    UICollectionViewFlowLayout *f = [UICollectionViewFlowLayout new];
    f.scrollDirection = UICollectionViewScrollDirectionHorizontal;
    f.itemSize = CGSizeMake(235, 56); f.minimumLineSpacing = 0;
    UIView *fade = [[UIView alloc] initWithFrame:CGRectMake(48, 0, 235, 56)];
    [_card addSubview:fade];
    UIView *in = [[UIView alloc] initWithFrame:fade.bounds];
    [fade addSubview:in];
    _list = [[InfoList alloc] initWithFrame:in.bounds collectionViewLayout:f];
    _list.pagingEnabled = YES; _list.showsHorizontalScrollIndicator = NO;
    _list.backgroundColor = UIColor.clearColor;
    _list.dataSource = self; _list.delegate = self;
    [_list registerClass:InfoCell.class forCellWithReuseIdentifier:@"c"];
    [in addSubview:_list];
    [_card addGestureRecognizer:[[UITapGestureRecognizer alloc] initWithTarget:self action:@selector(open)]];
    __weak Bar *me = self;
    gShowSong = ^{ me.pic.image = cover(gSong, 80); [me.list reloadData]; [me.list layoutIfNeeded]; me.list.contentOffset = CGPointMake(235, 0); };
    CADisplayLink *l = [CADisplayLink displayLinkWithTarget:self selector:@selector(watch)];
    [l addToRunLoop:NSRunLoop.mainRunLoop forMode:NSRunLoopCommonModes];
}
- (void)watch { // when the card is out of sight and back, as seen on screen
    BOOL dark = ((CALayer *)_card.layer.presentationLayer).opacity < 0.9 || fabs(((CALayer *)_card.layer.presentationLayer).affineTransform.ty) > 2;
    if (dark != _dark) { _dark = dark; note(dark ? @"cardAway" : @"cardBack"); }
}
- (void)viewDidAppear:(BOOL)a { [super viewDidAppear:a]; gShowSong(); }
- (void)open { note(@"openAsked"); Player *p = [Player new]; p.modalPresentationStyle = UIModalPresentationFullScreen; [self.view.window.rootViewController presentViewController:p animated:YES completion:nil]; }
- (NSInteger)collectionView:(UICollectionView *)c numberOfItemsInSection:(NSInteger)s { return 3; }
- (UICollectionViewCell *)collectionView:(UICollectionView *)c cellForItemAtIndexPath:(NSIndexPath *)i {
    InfoCell *x = [c dequeueReusableCellWithReuseIdentifier:@"c" forIndexPath:i];
    x.a.text = title(gSong + (int)i.item - 1); x.b.text = @"The Placeholders";
    return x;
}
- (void)scrollViewDidEndDecelerating:(UIScrollView *)s { // the app's own sideways skip
    int page = (int)round(s.contentOffset.x / 235);
    if (page != 1) { gSwiped++; note(@"ownSwipe"); go(gSong + page - 1); }
}
@end

__attribute__((objc_runtime_name("Mock.InteractableLayoutBackingButton")))
@interface Pill : UIButton
@end
@implementation Pill
@end

@interface List : UITableViewController
@property (nonatomic) BOOL plain;
@property (nonatomic) CADisplayLink *eye;
@end
@implementation List
- (void)viewDidLoad { [super viewDidLoad]; [self.tableView registerClass:UITableViewCell.class forCellReuseIdentifier:@"r"]; self.tableView.rowHeight = 64; self.tableView.accessibilityIdentifier = @"playlist";
    if (!_plain) {
        CGFloat W = UIScreen.mainScreen.bounds.size.width;
        UIView *h = [[UIView alloc] initWithFrame:CGRectMake(0, 0, W, 330)];
        UIImageView *c = [[UIImageView alloc] initWithImage:cover(2, 600)];
        c.frame = CGRectMake((W - 260) / 2, 40, 260, 260);
        [h addSubview:c];
        self.tableView.tableHeaderView = h;
    }
    _eye = [CADisplayLink displayLinkWithTarget:self selector:@selector(look)];
    [_eye addToRunLoop:NSRunLoop.mainRunLoop forMode:NSRunLoopCommonModes];
}
- (void)look { // when nothing is left flying over the page
    for (UIView *v in self.navigationController.view.subviews) if ([v isKindOfClass:UIImageView.class] && v.bounds.size.width > 100) return;
    if (!self.view.window) return;
    [_eye invalidate];
    note(@"pageClear");
}
- (void)viewDidAppear:(BOOL)a { [super viewDidAppear:a]; note(@"pageOpen"); }
- (NSInteger)tableView:(UITableView *)t numberOfRowsInSection:(NSInteger)s { return 60; }
- (UITableViewCell *)tableView:(UITableView *)t cellForRowAtIndexPath:(NSIndexPath *)i {
    UITableViewCell *c = [t dequeueReusableCellWithIdentifier:@"r" forIndexPath:i];
    c.textLabel.text = [NSString stringWithFormat:@"Track %ld", (long)i.row + 1]; c.textLabel.textColor = UIColor.whiteColor;
    c.imageView.image = cover((int)i.row, 48);
    return c;
}
@end

@interface Home : UIViewController
@end
@implementation Home
- (void)viewDidLoad {
    [super viewDidLoad];
    self.view.backgroundColor = [UIColor colorWithWhite:0.07 alpha:1];
    CGFloat w = (UIScreen.mainScreen.bounds.size.width - 40) / 2;
    for (int i = 0; i < 8; i++) {
        Pill *b = [[Pill alloc] initWithFrame:CGRectMake(16 + (i % 2) * (w + 8), 150 + (i / 2) * 64, w, 56)];
        b.accessibilityIdentifier = @"Shortcut.Card.Home";
        b.accessibilityLabel = [NSString stringWithFormat:@"pill %d", i];
        b.backgroundColor = [UIColor colorWithWhite:1 alpha:0.1];
        UIImageView *p = [[UIImageView alloc] initWithImage:cover(i, 112)];
        p.frame = CGRectMake(0, 0, 56, 56);
        [b addSubview:p];
        UILabel *l = [[UILabel alloc] initWithFrame:CGRectMake(64, 0, w - 70, 56)];
        l.text = [NSString stringWithFormat:@"Mix %d", i + 1]; l.textColor = UIColor.whiteColor; l.font = [UIFont boldSystemFontOfSize:13];
        [b addSubview:l];
        [b addTarget:self action:@selector(open:) forControlEvents:UIControlEventTouchUpInside];
        [self.view addSubview:b];
    }
}
- (void)open:(UIButton *)b { note([@"pillPressed " stringByAppendingString:b.accessibilityLabel]); List *l = [List new]; l.plain = [b.accessibilityLabel hasSuffix:@"7"]; [self.navigationController pushViewController:l animated:YES]; }
@end

@interface Popup : UIViewController
@property (nonatomic) NSString *head, *body, *yes, *no;
@property (nonatomic) BOOL white;
@end
@implementation Popup
- (void)viewDidLoad {
    [super viewDidLoad];
    self.view.backgroundColor = [UIColor colorWithWhite:0 alpha:0.6];
    UIView *box = [[UIView alloc] initWithFrame:CGRectMake(40, 300, UIScreen.mainScreen.bounds.size.width - 80, 240)];
    box.backgroundColor = _white ? UIColor.whiteColor : [UIColor colorWithWhite:0.05 alpha:1];
    [self.view addSubview:box];
    int i = 0;
    for (NSString *t in @[_head, _body]) {
        UILabel *l = [[UILabel alloc] initWithFrame:CGRectMake(12, 20 + 50 * i++, box.bounds.size.width - 24, 44)];
        l.text = t; l.numberOfLines = 2; l.textColor = UIColor.whiteColor; l.textAlignment = NSTextAlignmentCenter;
        [box addSubview:l];
    }
    for (NSString *t in @[_yes, _no]) {
        UIButton *b = [UIButton buttonWithType:UIButtonTypeCustom];
        b.frame = CGRectMake(12, 40 + 50 * i++, box.bounds.size.width - 24, 40);
        [b setTitle:t forState:UIControlStateNormal];
        if (t == _no) [b addTarget:self action:@selector(bye) forControlEvents:UIControlEventTouchUpInside];
        else [b addTarget:self action:@selector(took) forControlEvents:UIControlEventTouchUpInside];
        [box addSubview:b];
    }
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW, 2500 * NSEC_PER_MSEC), dispatch_get_main_queue(), ^{ CGFloat w = 1; [box.backgroundColor getWhite:&w alpha:NULL]; note(w > 0.5 ? @"boxWhite" : @"boxDark"); });
}
- (void)viewDidAppear:(BOOL)a { [super viewDidAppear:a]; note(@"popupShown"); }
- (void)took { note(@"popupAccepted"); }
- (void)bye { note(@"popupDismissed"); [self dismissViewControllerAnimated:YES completion:nil]; }
@end

@interface App : UIResponder <UIApplicationDelegate>
@property (nonatomic, strong) UIWindow *window;
@end
@implementation App
- (BOOL)application:(UIApplication *)a didFinishLaunchingWithOptions:(NSDictionary *)o {
    MPRemoteCommandCenter *c = MPRemoteCommandCenter.sharedCommandCenter;
    [c.nextTrackCommand addTargetWithHandler:^(MPRemoteCommandEvent *e) { note(@"next"); go(gSong + 1); return MPRemoteCommandHandlerStatusSuccess; }];
    [c.previousTrackCommand addTargetWithHandler:^(MPRemoteCommandEvent *e) { gPrev++; note(@"prev"); go(gSong - 1); return MPRemoteCommandHandlerStatusSuccess; }];
    [c.changePlaybackPositionCommand addTargetWithHandler:^(MPRemoteCommandEvent *e) {
        double at = ((MPChangePlaybackPositionCommandEvent *)e).positionTime;
        if (at < 0.01) gRestarts++;
        tellSystem(at); note([NSString stringWithFormat:@"seek %.1f", at]);
        return MPRemoteCommandHandlerStatusSuccess;
    }];
    self.window = [[Win alloc] initWithFrame:UIScreen.mainScreen.bounds];
    UITabBarController *tabs = [UITabBarController new];
    NSMutableArray *all = [NSMutableArray array];
    for (NSString *n in @[@"Home", @"Search", @"Library"]) {
        UIViewController *v = [n isEqual:@"Home"] ? [Home new] : [UIViewController new];
        UINavigationController *nav = [[UINavigationController alloc] initWithRootViewController:v];
        nav.navigationBarHidden = YES;
        nav.tabBarItem = [[UITabBarItem alloc] initWithTitle:n image:[UIImage systemImageNamed:@"circle.fill"] tag:0];
        [all addObject:nav];
    }
    tabs.viewControllers = all;
    self.window.rootViewController = tabs;
    self.window.overrideUserInterfaceStyle = UIUserInterfaceStyleDark;
    [self.window makeKeyAndVisible];
    Bar *b = [Bar new];
    [tabs addChildViewController:b];
    CGSize s = UIScreen.mainScreen.bounds.size;
    b.view.frame = CGRectMake(0, s.height - 160, s.width, 56);
    [tabs.view addSubview:b.view];
    [b didMoveToParentViewController:tabs];
    tellSystem(60);
    note(@"ready");
    NSString *pop = NSProcessInfo.processInfo.environment[@"BG_POPUP"];
    if (pop) dispatch_after(dispatch_time(DISPATCH_TIME_NOW, 1500 * NSEC_PER_MSEC), dispatch_get_main_queue(), ^{
        Popup *p = [Popup new];
        p.modalPresentationStyle = UIModalPresentationOverFullScreen;
        if ([pop isEqual:@"offer"]) { p.head = @"3 months free of Audiobooks+"; p.body = @"Get 15 hours a month."; p.yes = @"REQUEST"; p.no = @"Dismiss"; }
        else if ([pop isEqual:@"nag"]) { p.head = @"Don\u2019t miss a thing from sam"; p.body = @"Turn on push notifications so you don\u2019t miss a reply."; p.yes = @"Go to Settings"; p.no = @"Not now"; p.white = YES; }
        else { p.head = @"Delete this playlist?"; p.body = @"This can\u2019t be undone."; p.yes = @"Delete"; p.no = @"Not now"; p.white = YES; }
        [tabs presentViewController:p animated:YES completion:nil];
    });
    return YES;
}
@end

int main(int argc, char **argv) {
    @autoreleasepool {
        const char *lib = getenv("BG_DYLIB");
        if (lib && !dlopen(lib, RTLD_NOW)) { note([NSString stringWithFormat:@"loadFailed %s", dlerror()]); return 1; }
        note(@"loaded");
        return UIApplicationMain(argc, argv, nil, @"App");
    }
}
