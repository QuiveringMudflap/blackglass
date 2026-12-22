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
    static NSCache *kept; if (!kept) kept = [NSCache new];
    NSString *k = [NSString stringWithFormat:@"%d %.0f", i, s]; UIImage *had = [kept objectForKey:k]; if (had) return had;
    srand48(i * 7 + 1);
    UIImage *m = [[[UIGraphicsImageRenderer alloc] initWithSize:CGSizeMake(s, s)] imageWithActions:^(UIGraphicsImageRendererContext *c) {
        [[UIColor colorWithHue:fmod(i * 0.17, 1) saturation:0.7 brightness:0.45 alpha:1] setFill];
        UIRectFill(CGRectMake(0, 0, s, s));
        for (int n = 0; n < 26; n++) {
            [[UIColor colorWithHue:fmod(i * 0.17 + drand48() * 0.5, 1) saturation:0.4 + drand48() * 0.6 brightness:0.15 + drand48() * 0.85 alpha:0.9] setFill];
            CGFloat w = s * (0.08 + drand48() * 0.35), h = s * (0.05 + drand48() * 0.3);
            [[UIBezierPath bezierPathWithOvalInRect:CGRectMake(drand48() * s * 1.1 - w / 2, drand48() * s * 1.1 - h / 2, w, h)] fill];
        }
        [[NSString stringWithFormat:@"%d", i] drawAtPoint:CGPointMake(s * .36, s * .3) withAttributes:@{NSFontAttributeName: [UIFont boldSystemFontOfSize:s * .34], NSForegroundColorAttributeName: UIColor.whiteColor}];
    }];
    [kept setObject:m forKey:k]; return m;
}
static void tellSystem(double at) {
    gStart = CACurrentMediaTime() - at;
    UIImage *art = cover(gSong, 640);
    MPNowPlayingInfoCenter.defaultCenter.nowPlayingInfo = @{MPMediaItemPropertyTitle: title(gSong), MPMediaItemPropertyArtist: @"The Placeholders", MPMediaItemPropertyPlaybackDuration: @200, MPNowPlayingInfoPropertyElapsedPlaybackTime: @(at), MPNowPlayingInfoPropertyPlaybackRate: @1, MPMediaItemPropertyArtwork: [[MPMediaItemArtwork alloc] initWithBoundsSize:CGSizeMake(640, 640) requestHandler:^UIImage *(CGSize z) { return art; }]};
}
static void (^gShowSong)(void), (^gShowPlayer)(void);
static void go(int to) {
    gSong = to;
    // The real app takes a moment to switch too.
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW, 90 * NSEC_PER_MSEC), dispatch_get_main_queue(), ^{ tellSystem(0); if (gShowSong) gShowSong(); if (gShowPlayer) gShowPlayer(); note(@"songShown"); });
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

__attribute__((objc_runtime_name("NowPlaying_ContentLayerPlatformImpl.AccessibleCollectionView")))
@interface Covers : UIScrollView
@end
@implementation Covers
@end
__attribute__((objc_runtime_name("Mock.PlayButtonView")))
@interface PlayB : UIButton
@end
@implementation PlayB
@end
__attribute__((objc_runtime_name("NowPlaying_ViewPageImpl.NPVScrollViewController")))
@interface PlayerPage : UIViewController <UIScrollViewDelegate>
@property (nonatomic) CADisplayLink *eye;
@property (nonatomic) Covers *row;
@property (nonatomic) NSString *last;
@property (nonatomic) int gaps;
@end
@implementation PlayerPage
- (void)viewDidLoad {
    [super viewDidLoad];
    CGFloat W = UIScreen.mainScreen.bounds.size.width, H = UIScreen.mainScreen.bounds.size.height;
    self.view.backgroundColor = UIColor.blackColor;
    UIScrollView *down = [[UIScrollView alloc] initWithFrame:self.view.bounds];
    down.autoresizingMask = 18; down.contentSize = CGSizeMake(W, H + 500); down.contentInsetAdjustmentBehavior = 2;
    [self.view addSubview:down];
    UIView *page = [[UIView alloc] initWithFrame:CGRectMake(0, 0, W, H)];
    [down addSubview:page];
    _row = [[Covers alloc] initWithFrame:CGRectMake(0, 155, W, W - 48)];
    _row.pagingEnabled = YES; _row.showsHorizontalScrollIndicator = NO; _row.contentSize = CGSizeMake(W * 3, W - 48); _row.delegate = self;
    [page addSubview:_row];
    NSMutableArray *pics = [NSMutableArray array];
    for (int i = 0; i < 3; i++) { UIImageView *c = [[UIImageView alloc] initWithFrame:CGRectMake(W * i + 24, 0, W - 48, W - 48)]; c.layer.cornerRadius = 8; c.clipsToBounds = YES; [_row addSubview:c]; [pics addObject:c]; }
    UILabel *l = [[UILabel alloc] initWithFrame:CGRectMake(24, 548, W - 120, 28)], *m = [[UILabel alloc] initWithFrame:CGRectMake(24, 576, W - 120, 22)];
    l.font = [UIFont boldSystemFontOfSize:22]; m.font = [UIFont systemFontOfSize:16]; l.textColor = m.textColor = UIColor.whiteColor; m.text = @"The Placeholders";
    [page addSubview:l]; [page addSubview:m];
    UISlider *bar = [[UISlider alloc] initWithFrame:CGRectMake(24, 612, W - 48, 30)]; bar.value = 0.3; [page addSubview:bar];
    NSArray *icons = @[@"shuffle", @"backward.end.fill", @"play.circle.fill", @"forward.end.fill", @"repeat"];
    CGFloat xs[] = {-150, -86, 0, 86, 150};
    for (int i = 0; i < 5; i++) {
        UIButton *b = i == 2 ? [PlayB buttonWithType:UIButtonTypeCustom] : [UIButton buttonWithType:UIButtonTypeCustom];
        CGFloat d = i == 2 ? 64 : 48; b.frame = CGRectMake(W / 2 + xs[i] - d / 2, 684 - d / 2, d, d); b.tintColor = UIColor.whiteColor;
        [b setImage:[UIImage systemImageNamed:icons[i]] forState:0]; b.accessibilityIdentifier = @[@"shuffle", @"pBack", @"pPlay", @"pNext", @"repeat"][i];
        if (i == 1) [b addTarget:self action:@selector(back) forControlEvents:64]; if (i == 3) [b addTarget:self action:@selector(next) forControlEvents:64];
        [page addSubview:b];
    }
    __weak PlayerPage *me = self;
    gShowPlayer = ^{ if (!me) return; l.text = title(gSong); for (int i = 0; i < 3; i++) ((UIImageView *)pics[i]).image = cover(gSong + i - 1, 640); me.row.contentOffset = CGPointMake(W, 0); };
    gShowPlayer();
    _eye = [CADisplayLink displayLinkWithTarget:self selector:@selector(look)]; [_eye addToRunLoop:NSRunLoop.mainRunLoop forMode:NSRunLoopCommonModes];
}
- (void)next { note(@"nextTapped"); go(gSong + 1); }
- (void)back { note(@"backTapped"); go(gSong - 1); }
- (void)scrollViewDidEndDecelerating:(UIScrollView *)s { int p = (int)round(s.contentOffset.x / s.bounds.size.width); if (s == _row && p != 1) { gSwiped++; note(@"ownSwipe"); go(gSong + p - 1); } }
// Every frame: is there a cover to be seen, and does it hold a picture? A gap is a flicker.
- (UIView *)find:(NSString *)c in:(UIView *)v { if ([NSStringFromClass(v.class) isEqual:c]) return v; for (UIView *s in v.subviews) { UIView *h = [self find:c in:s]; if (h) return h; } return nil; }
- (void)look {
    static BOOL was; if (!self.view.window) { if (was) { was = NO; [_eye invalidate]; } return; } was = YES;
    UIView *sky = [self find:@"BGSigilSky" in:self.view]; static BOOL told; if (sky.layer.sublayers.count && !told) { told = YES; NSMutableArray *n = [NSMutableArray array]; for (UIView *v in sky.superview.subviews) [n addObject:NSStringFromClass(v.class)]; note([NSString stringWithFormat:@"sky %@ of %@, %@", NSStringFromCGRect(sky.frame), [n componentsJoinedByString:@","], sky.layer.sublayers.firstObject.contents ? @"drawn" : @"empty"]); }
    UIView *own = [self find:@"BGOwnCover" in:self.view], *flip = [self find:@"BGFlipCard" in:self.view];
    BOOL a = own && !own.hidden && own.layer.opacity > 0.9 && ((UIImageView *)own).image, b = flip && !flip.hidden && flip.layer.sublayers.firstObject.contents, real = _row.layer.opacity > 0.5;
    if (own && !a && !b && !real) { _gaps++; note([NSString stringWithFormat:@"gap %d", _gaps]); }
    NSString *now = [NSString stringWithFormat:@"%@%@", b ? @"turning" : a ? @"resting" : @"none", real ? @" rowSeen" : @""];
    if (![now isEqual:_last]) { _last = now; note([@"cover " stringByAppendingString:now]); if ([now isEqual:@"resting"]) note(((UIImageView *)own).image == cover(gSong, 640) ? @"restRight" : @"restWrong"); }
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
    if (getenv("BG_JAMBAR")) dispatch_after(dispatch_time(DISPATCH_TIME_NOW, 900 * NSEC_PER_MSEC), dispatch_get_main_queue(), ^{ // slides in above, as wide and nearly as tall
        UIView *j = [[UIView alloc] initWithFrame:CGRectMake(8, -44, w, 42)]; j.backgroundColor = [UIColor colorWithRed:.11 green:.18 blue:.22 alpha:1]; j.layer.cornerRadius = 8; j.layer.maskedCorners = 3; j.accessibilityIdentifier = @"jamBar";
        UILabel *t = [[UILabel alloc] initWithFrame:CGRectMake(16, 0, 200, 42)]; t.text = @"Tester\u2019s Jam"; t.textColor = UIColor.whiteColor; t.font = [UIFont boldSystemFontOfSize:12]; [j addSubview:t];
        [self.view insertSubview:j atIndex:0]; [self.view setNeedsLayout];
        dispatch_after(dispatch_time(DISPATCH_TIME_NOW, 1200 * NSEC_PER_MSEC), dispatch_get_main_queue(), ^{ int glass = 0; for (UIView *v in self.view.subviews) if (v != j && v != self.card && !v.hidden) glass++; for (UIView *v in j.subviews) if ([v isKindOfClass:UIVisualEffectView.class]) glass++; note([NSString stringWithFormat:@"strayGlass %d round %d", glass, j.layer.maskedCorners == 15]); });
    });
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

__attribute__((objc_runtime_name("LegacyUI_ECMCoreKit.HeaderLayout")))
@interface Head : UIView
@end
@implementation Head
- (UIView *)hitTest:(CGPoint)p withEvent:(UIEvent *)e { UIView *h = [super hitTest:p withEvent:e]; return h == self ? nil : h; }
@end
__attribute__((objc_runtime_name("_TtC4Mock9ImageView")))
@interface CoverV : UIView
@end
@implementation CoverV
@end
__attribute__((objc_runtime_name("Mock.HeaderActionsRowElement")))
@interface Actions : UIView
@end
@implementation Actions
@end
__attribute__((objc_runtime_name("Mock.SPTEncoreLabel")))
@interface ELabel : UILabel
@end
@implementation ELabel
@end
@interface List : UIViewController <UITableViewDataSource, UITableViewDelegate>
@property (nonatomic) BOOL plain, artist;
@property (nonatomic) CADisplayLink *eye;
@property (nonatomic) UITableView *tableView;
@property (nonatomic) Head *head;
@property (nonatomic) UIView *inside;
@property (nonatomic) Actions *row;
@end
@implementation List
- (void)viewDidLoad {
    [super viewDidLoad];
    CGFloat W = UIScreen.mainScreen.bounds.size.width;
    self.view.backgroundColor = UIColor.blackColor;
    _tableView = [[UITableView alloc] initWithFrame:self.view.bounds]; _tableView.autoresizingMask = 18; _tableView.dataSource = self; _tableView.delegate = self; _tableView.contentInsetAdjustmentBehavior = 2;
    [_tableView registerClass:UITableViewCell.class forCellReuseIdentifier:@"r"]; _tableView.rowHeight = 64; _tableView.accessibilityIdentifier = @"playlist"; _tableView.separatorStyle = 0;
    _tableView.tableFooterView = [[UIView alloc] initWithFrame:CGRectMake(0, 0, W, 180)];
    [self.view addSubview:_tableView];
    if (!_plain) {
        _tableView.contentInset = UIEdgeInsetsMake(496, 0, 0, 0); _tableView.contentOffset = CGPointMake(0, -496);
        _head = [[Head alloc] initWithFrame:CGRectMake(0, 0, W, 496)]; _head.clipsToBounds = YES;
        [self.view addSubview:_head];
        _inside = [[UIView alloc] initWithFrame:_head.bounds]; [_head addSubview:_inside];
        CoverV *c = [[CoverV alloc] initWithFrame:CGRectMake((W - 238) / 2, 68, 238, 238)];
        UIImageView *i = [[UIImageView alloc] initWithFrame:c.bounds]; i.image = cover(2, 640); i.autoresizingMask = 18; [c addSubview:i]; [_inside addSubview:c];
        NSArray *w = @[@"just some of the best", @"2500+ songs", @"Tester", @"5 saves \u2022 138h 19m"]; CGFloat ys[] = {324, 352, 378, 408}, fs[] = {24, 12, 13, 12};
        for (int k = 0; k < 4; k++) { ELabel *l = [[ELabel alloc] initWithFrame:CGRectMake(16, ys[k], W - 32, fs[k] + 8)]; l.text = w[k]; l.font = [UIFont boldSystemFontOfSize:fs[k]]; l.textColor = UIColor.whiteColor; [_inside addSubview:l]; }
        _row = [[Actions alloc] initWithFrame:CGRectMake(4, 436, W - 8, 48)]; [_inside addSubview:_row];
        NSArray *ic = @[@"arrow.down.circle.fill", @"", @"square.and.arrow.up", @"ellipsis"];
        for (int k = 0; k < 4; k++) { UIButton *b = [UIButton buttonWithType:UIButtonTypeCustom]; b.frame = CGRectMake(k * 50, 0, 48, 48); b.tag = k; b.tintColor = UIColor.orangeColor; if ([ic[k] length]) [b setImage:[UIImage systemImageNamed:ic[k]] forState:0]; [_row addSubview:b]; }
        if (_artist) { ELabel *p = [[ELabel alloc] initWithFrame:CGRectMake(16, 500, 120, 28)]; p.text = @"Popular"; p.font = [UIFont boldSystemFontOfSize:20]; p.textColor = UIColor.whiteColor; UIView *line = [[UIView alloc] initWithFrame:CGRectMake(0, 0, W, 44)]; p.frame = CGRectMake(16, 8, 120, 28); [line addSubview:p]; _tableView.tableHeaderView = line; }
        dispatch_after(dispatch_time(DISPATCH_TIME_NOW, 1800 * NSEC_PER_MSEC), dispatch_get_main_queue(), ^{
            NSMutableArray *x = [NSMutableArray array]; for (UIView *b in self.row.subviews) if ([b isKindOfClass:UIButton.class] && b.tag != 1) [x addObject:@(CGRectGetMidX([b convertRect:b.bounds toView:self.row]))];
            note([NSString stringWithFormat:@"rowGap %.0f %.0f", [x[1] doubleValue] - [x[0] doubleValue], [x[2] doubleValue] - [x[1] doubleValue]]);
            UIView *r = nil; for (UIView *v in self.head.subviews) if ([NSStringFromClass(v.class) isEqual:@"BGRoots"]) r = v;
            note([NSString stringWithFormat:@"roots %.0f cover %.2f", r.bounds.size.width, c.alpha]);
        });
    }
    _eye = [CADisplayLink displayLinkWithTarget:self selector:@selector(look)];
    [_eye addToRunLoop:NSRunLoop.mainRunLoop forMode:NSRunLoopCommonModes];
}
- (void)scrollViewDidScroll:(UIScrollView *)s { // folds up from the top the way the real one does
    if (!_head) return;
    CGFloat off = s.contentOffset.y + 496, h = MAX(100, 496 - off);
    _head.frame = CGRectMake(0, 0, _head.bounds.size.width, h); _inside.frame = CGRectMake(0, h - 496, _head.bounds.size.width, 496);
}
- (void)scrollViewDidEndDecelerating:(UIScrollView *)s { note([NSString stringWithFormat:@"scrolled %.0f head %.2f tall %.0f", s.contentOffset.y + 496, _head.layer.opacity, _head.bounds.size.height]); }
- (void)scrollViewDidEndDragging:(UIScrollView *)s willDecelerate:(BOOL)d { if (!d) [self scrollViewDidEndDecelerating:s]; }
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

// Stands where Spotify's own link opener does.
__attribute__((objc_runtime_name("SPTLinkDispatcherImplementation")))
@interface Links : NSObject
@end
@implementation Links
- (void)navigateToURI:(NSURL *)u options:(NSInteger)o interactionID:(NSString *)i { note([@"went " stringByAppendingString:u.absoluteString]); }
@end
static Links *gLinks;

// A pretend Spotify, so nothing here ever talks to the real one.
@interface FakeWeb : NSURLProtocol
@end
@implementation FakeWeb
+ (BOOL)canInitWithRequest:(NSURLRequest *)r { return [r.URL.host hasSuffix:@"spotify.com"]; }
+ (NSURLRequest *)canonicalRequestForRequest:(NSURLRequest *)r { return r; }
- (void)stopLoading {}
- (void)startLoading {
    NSURL *u = self.request.URL; NSString *p = u.path, *m = self.request.HTTPMethod; id j = @{}; int code = 200;
    BOOL signedIn = [[self.request valueForHTTPHeaderField:@"Authorization"] hasPrefix:@"Bearer TEST"];
    if (!signedIn) code = 401;
    else if ([p isEqual:@"/v1/me"]) j = @{@"id": @"tester"};
    else if ([p isEqual:@"/v1/me/playlists"]) { NSMutableArray *a = [NSMutableArray array]; for (int i = 1; i < 14; i++) [a addObject:@{@"id": [NSString stringWithFormat:@"list%d", i], @"name": [NSString stringWithFormat:@"Playlist %d", i], @"owner": @{@"id": i == 3 ? @"someoneelse" : @"tester"}, @"images": @[]}]; j = @{@"items": a}; }
    else if ([p isEqual:@"/v1/me/player/currently-playing"]) j = @{@"item": @{@"uri": [NSString stringWithFormat:@"spotify:track:song%d", gSong], @"name": title(gSong)}};
    else if ([p hasPrefix:@"/v1/playlists/"] && [m isEqual:@"POST"]) { dispatch_async(dispatch_get_main_queue(), ^{ note([@"addedTo " stringByAppendingString:p.pathComponents[3]]); }); code = 201; }
    else if ([p hasSuffix:@"buddylist"]) { double now = NSDate.date.timeIntervalSince1970 * 1000; j = @{@"friends": @[@{@"timestamp": @(now - 7.3e6), @"user": @{@"name": @"Robin"}, @"track": @{@"uri": @"spotify:track:b", @"name": @"Slow Song", @"artist": @{@"name": @"Nobody"}, @"context": @{@"name": @"Late nights"}}}, @{@"timestamp": @(now - 6e4), @"user": @{@"name": @"Sam"}, @"track": @{@"uri": @"spotify:track:a", @"name": @"Loud Song", @"artist": @{@"name": @"Somebody"}, @"context": @{@"name": @"Loud things"}}}]}; }
    else if ([p hasPrefix:@"/v1/artists/"]) j = @{@"name": @"The Placeholders", @"id": p.lastPathComponent};
    else if ([p isEqual:@"/v1/search"]) { NSURLComponents *c = [NSURLComponents componentsWithURL:u resolvingAgainstBaseURL:NO]; int off = 0; for (NSURLQueryItem *q in c.queryItems) if ([q.name isEqual:@"offset"]) off = q.value.intValue; NSMutableArray *a = [NSMutableArray array]; for (int i = off; i < MIN(off + 50, 70); i++) [a addObject:@{@"uri": [NSString stringWithFormat:@"spotify:track:t%d", i], @"name": [NSString stringWithFormat:@"Hit %d", i], @"popularity": @(i == 7 ? 99 : 90 - i), @"artists": @[@{@"id": i % 10 == 9 ? @"other" : @"4Z8W4fKeB5YxbusRsdQVPb"}], @"album": @{@"name": @"The Album"}}]; j = @{@"tracks": @{@"items": a}}; }
    else if ([p hasSuffix:@"/player/play"]) { code = 204; dispatch_async(dispatch_get_main_queue(), ^{ note(@"playAsked"); }); }
    else code = 404;
    NSHTTPURLResponse *r = [[NSHTTPURLResponse alloc] initWithURL:u statusCode:code HTTPVersion:@"HTTP/1.1" headerFields:@{}];
    [self.client URLProtocol:self didReceiveResponse:r cacheStoragePolicy:NSURLCacheStorageNotAllowed];
    if (code != 204) [self.client URLProtocol:self didLoadData:[NSJSONSerialization dataWithJSONObject:j options:0 error:nil]];
    [self.client URLProtocolDidFinishLoading:self];
}
@end

// The Home header, where the filters and our buttons sit.
__attribute__((objc_runtime_name("Mock.HomeHeaderView")))
@interface HomeHead : UIView
@end
@implementation HomeHead
@end

@interface Home : UIViewController
@end
@implementation Home
- (void)viewDidLoad {
    [super viewDidLoad];
    self.view.backgroundColor = [UIColor colorWithWhite:0.07 alpha:1];
    CGFloat w = (UIScreen.mainScreen.bounds.size.width - 40) / 2;
    HomeHead *hh = [[HomeHead alloc] initWithFrame:CGRectMake(0, 84, UIScreen.mainScreen.bounds.size.width, 48)]; [self.view addSubview:hh];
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
- (void)open:(UIButton *)b { note([@"pillPressed " stringByAppendingString:b.accessibilityLabel]); List *l = [List new]; l.plain = [b.accessibilityLabel hasSuffix:@"7"]; l.artist = [b.accessibilityLabel hasSuffix:@"6"]; if (l.artist) [gLinks navigateToURI:[NSURL URLWithString:@"spotify:artist:4Z8W4fKeB5YxbusRsdQVPb"] options:0 interactionID:nil]; [self.navigationController pushViewController:l animated:YES]; }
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
- (void)took {
    note(@"popupAccepted");
    if (![_yes isEqual:@"Accept"]) return;
    UIViewController *over = self.presentingViewController;
    [self dismissViewControllerAnimated:YES completion:^{ // they're in, and Spotify says it failed anyway
        Popup *p = [Popup new]; p.modalPresentationStyle = UIModalPresentationOverFullScreen; p.head = @"Something went wrong"; p.body = @"Please try again."; p.yes = @"Retry"; p.no = @"OK";
        [over presentViewController:p animated:YES completion:nil];
    }];
}
- (void)viewDidDisappear:(BOOL)a { [super viewDidDisappear:a]; note([@"popupGone " stringByAppendingString:_head]); }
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
    [NSURLProtocol registerClass:FakeWeb.class];
    gLinks = [Links new];
    if (!getenv("BG_NOSIGNIN")) { NSMutableURLRequest *r = [NSMutableURLRequest requestWithURL:[NSURL URLWithString:@"https://spclient.wg.spotify.com/hello"]]; [r setValue:@"Bearer TESTTESTTESTTESTTESTTESTTESTTESTTESTTESTTEST" forHTTPHeaderField:@"Authorization"]; [[NSURLSession.sharedSession dataTaskWithRequest:r] resume]; }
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
        else if ([pop isEqual:@"jam"]) { p.head = @"Robin wants to join your Jam"; p.body = @"They can add songs."; p.yes = @"Accept"; p.no = @"Not now"; }
        else if ([pop isEqual:@"error"]) { p.head = @"Something went wrong"; p.body = @"Please try again."; p.yes = @"Retry"; p.no = @"OK"; }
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
