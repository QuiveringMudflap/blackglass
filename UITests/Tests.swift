import XCTest

final class BlackGlassTests: XCTestCase {
    let app = XCUIApplication()
    let log = "/tmp/bgout/log.json", out = "/tmp/bgout"
    struct Ev { let t: Double; let what: String; let song: Int; let restarts: Int; let swiped: Int; let prev: Int }

    func events() -> [Ev] {
        guard let d = FileManager.default.contents(atPath: log), let a = try? JSONSerialization.jsonObject(with: d) as? [[String: Any]] else { return [] }
        return a.map { Ev(t: $0["t"] as! Double, what: $0["what"] as! String, song: $0["song"] as! Int, restarts: $0["restarts"] as! Int, swiped: $0["swiped"] as! Int, prev: $0["prev"] as! Int) }
    }
    func start(_ popup: String? = nil, args: [String] = [], env: [String: String] = [:]) {
        continueAfterFailure = true
        try? FileManager.default.removeItem(atPath: log)
        app.launchEnvironment = ["BG_DYLIB": "/tmp/bgout/BlackGlass.dylib", "BG_LOG": log]
        if let p = popup { app.launchEnvironment["BG_POPUP"] = p }
        app.launchArguments = ["-blackglass.strikes", "0", "-blackglass.autoupdate", "NO"] + args
        for (k, v) in env { app.launchEnvironment[k] = v }
        app.launch()
        until { $0.contains { $0.what == "ready" } }
        XCTAssertTrue(events().contains { $0.what == "ready" }, "app and plugin did not start: \(events().map(\.what))")
        Thread.sleep(forTimeInterval: 1.2)
    }
    // Waits for something to happen rather than guessing how slow the machine is today.
    @discardableResult func until(_ most: Double = 12, _ ok: ([Ev]) -> Bool) -> Bool {
        let end = Date().addingTimeInterval(most)
        while Date() < end { if ok(events()) { return true }; Thread.sleep(forTimeInterval: 0.1) }
        return false
    }
    func saw(_ w: String) -> Bool { until { $0.contains { $0.what == w } } }
    override class func setUp() { // the very first launch on a fresh phone is slow; get it out of the way
        // The wallpaper never stops moving, and by default every tap waits for it to.
        if let c = NSClassFromString("XCUIApplicationProcess") {
            for n in ["waitForQuiescenceIncludingAnimationsIdle:", "waitForQuiescenceIncludingAnimationsIdle:isPreEvent:"] {
                guard let m = class_getInstanceMethod(c, NSSelectorFromString(n)) else { continue }
                if n.hasSuffix("isPreEvent:") { let b: @convention(block) (AnyObject, Bool, Bool) -> Void = { _, _, _ in }; method_setImplementation(m, imp_implementationWithBlock(b)) }
                else { let b: @convention(block) (AnyObject, Bool) -> Void = { _, _ in }; method_setImplementation(m, imp_implementationWithBlock(b)) }
            }
        }
        let a = XCUIApplication(); a.launch(); Thread.sleep(forTimeInterval: 5); a.terminate()
    }
    var card: XCUICoordinate { app.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: app.frame.width / 2, dy: app.frame.height - 132)) }
    func drag(_ dx: CGFloat, _ dy: CGFloat, _ v: XCUIGestureVelocity = 700, hold: Double = 0) {
        card.press(forDuration: 0.01, thenDragTo: card.withOffset(CGVector(dx: dx, dy: dy)), withVelocity: v, thenHoldForDuration: hold)
    }
    func shot(_ n: String) { try? XCUIScreen.main.screenshot().pngRepresentation.write(to: URL(fileURLWithPath: "\(out)/\(n).png")) }
    func measure(_ n: String, _ from: String, _ to: String) {
        let e = events()
        guard let b = e.last(where: { $0.what == to }), let a = e.last(where: { $0.what == from && $0.t <= b.t }) else { XCTFail("never saw \(from) then \(to): \(e.map(\.what))"); return }
        let line = String(format: "%@: %.0f ms\n", n, (b.t - a.t) * 1000)
        let f = "\(out)/timings.txt", old = (try? String(contentsOfFile: f, encoding: .utf8)) ?? ""
        try? (old + line).write(toFile: f, atomically: true, encoding: .utf8)
    }

    func test01_swipeLeftRestarts() {
        start(); shot("home"); drag(-120, 0); until { $0.last?.restarts == 1 }; Thread.sleep(forTimeInterval: 1)
        let l = events().last!
        XCTAssertEqual(l.song, 2, "left must not change the song"); XCTAssertEqual(l.restarts, 1); XCTAssertEqual(l.swiped, 0)
    }
    func test02_swipeRightRestarts() {
        start(); drag(120, 0); until { $0.last?.restarts == 1 }; Thread.sleep(forTimeInterval: 1)
        let l = events().last!
        XCTAssertEqual(l.song, 2, "right must not change the song"); XCTAssertEqual(l.restarts, 1); XCTAssertEqual(l.prev, 0)
    }
    func test03_flickDownSkips() {
        start(); drag(0, 45, 900); Thread.sleep(forTimeInterval: 1.5)
        XCTAssertEqual(events().last!.song, 3); XCTAssertEqual(events().last!.restarts, 0)
        shot("after-skip")
        measure("Skip, finger up to new song settled", "touchUp", "cardBack")
    }
    func test04_twoFlicksInARow() {
        start(); drag(0, 45, 900); drag(0, 45, 900); Thread.sleep(forTimeInterval: 1.5)
        XCTAssertEqual(events().last!.song, 4)
    }
    func test05_smallNudgeDoesNothing() {
        start(); drag(0, 16, 60, hold: 0.3); Thread.sleep(forTimeInterval: 1)
        XCTAssertEqual(events().last!.song, 2); XCTAssertEqual(events().last!.restarts, 0)
    }
    func test06_swipeUpShortcuts() {
        start(); drag(0, -70); Thread.sleep(forTimeInterval: 0.6)
        XCTAssertTrue(app.staticTexts["Jump to"].exists); shot("shortcuts")
        app.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: 106, dy: 544)).tap(); Thread.sleep(forTimeInterval: 1.5)
        XCTAssertTrue(events().contains { $0.what == "pillPressed pill 2" }, "must open the one that was picked: \(events().map(\.what))")
        XCTAssertTrue(events().contains { $0.what == "pageOpen" }, "picking a shortcut must open it")
        measure("Shortcut, tap to playlist open", "touchUp", "pageOpen")
    }
    func test07_tapOpensPlayerThenCloses() {
        start(); card.tap(); Thread.sleep(forTimeInterval: 1.5)
        XCTAssertTrue(events().contains { $0.what == "playerOpen" }); shot("player")
        measure("Player, tap to open", "touchUp", "playerOpen")
        app.buttons["closePlayer"].tap(); Thread.sleep(forTimeInterval: 1.2)
        XCTAssertTrue(events().contains { $0.what == "playerClosed" })
        measure("Player, tap to closed", "touchUp", "playerClosed")
    }
    func test08_pillOpensPlaylist() {
        start(); app.buttons["pill 2"].tap(); Thread.sleep(forTimeInterval: 1.5)
        XCTAssertTrue(events().contains { $0.what == "pageOpen" }); shot("playlist")
        measure("Home pill, tap to playlist open", "touchUp", "pageOpen")
        measure("Home pill, tap to cover settled", "touchUp", "pageClear")
    }
    func test12_pageWithoutCoverIsClearFast() {
        start(); app.buttons["pill 7"].tap(); Thread.sleep(forTimeInterval: 3); shot("nocover")
        let e = events()
        guard let a = e.first(where: { $0.what.hasPrefix("pillPressed") }), let b = e.first(where: { $0.what == "pageClear" }) else { XCTFail("no page"); return }
        XCTAssertLessThan(b.t - a.t, 1.4, "a cover sat on top of the songs")
        measure("Page with no cover, tap to clear", "touchUp", "pageClear")
    }
    func test13_mixedSwipesFast() {
        start()
        for _ in 0..<5 { drag(0, 45, 900); drag(100, 0) }
        Thread.sleep(forTimeInterval: 1.5)
        let l = events().last!
        XCTAssertEqual(l.song, 7, "five skips, five restarts, mixed"); XCTAssertEqual(l.restarts, 5); XCTAssertEqual(l.swiped, 0)
    }
    func test09_offerClosesItself() {
        start("offer"); _ = saw("popupShown"); _ = saw("popupDismissed")
        let w = events().map(\.what)
        XCTAssertTrue(w.contains("popupShown")); XCTAssertTrue(w.contains("popupDismissed")); XCTAssertFalse(w.contains("popupAccepted"))
    }
    func test10_notificationNagClosesItself() {
        start("nag"); _ = saw("popupShown"); _ = saw("popupDismissed")
        let w = events().map(\.what)
        XCTAssertTrue(w.contains("popupDismissed")); XCTAssertFalse(w.contains("popupAccepted"))
    }
    func test11_realQuestionStaysAndIsReadable() {
        start("ask"); _ = saw("popupShown"); until { $0.contains { $0.what.hasPrefix("box") } }; Thread.sleep(forTimeInterval: 1); shot("question")
        let w = events().map(\.what)
        XCTAssertFalse(w.contains("popupDismissed"), "a real question must not be closed"); XCTAssertTrue(w.contains("boxDark"), "white text on white")
    }

    // Player: the cover turns over
    func openPlayer() { card.tap(); _ = saw("playerOpen"); _ = saw("cover resting"); Thread.sleep(forTimeInterval: 1) }
    var gaps: Int { events().filter { $0.what.hasPrefix("gap") }.count }
    var cover: XCUICoordinate { app.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: app.frame.width / 2, dy: 330)) }
    func settled() { until { e in guard let i = e.lastIndex(where: { $0.what == "cover turning" }) else { return false }; return e[i...].contains { $0.what.hasPrefix("rest") } }; Thread.sleep(forTimeInterval: 0.5) }
    func test20_flipBySwipe() {
        start(); openPlayer(); shot("player")
        cover.press(forDuration: 0.01, thenDragTo: cover.withOffset(CGVector(dx: -150, dy: 0)), withVelocity: 700, thenHoldForDuration: 0)
        shot("flip-mid"); settled(); shot("flip-done")
        let e = events()
        XCTAssertEqual(e.last!.song, 3, "swipe left is the next song: \(e.map(\.what))"); XCTAssertEqual(e.last!.swiped, 0)
        XCTAssertTrue(e.contains { $0.what == "cover turning" }); XCTAssertEqual(e.last(where: { $0.what.hasPrefix("rest") })?.what, "restRight")
        XCTAssertEqual(gaps, 0, "the cover vanished")
    }
    func test21_flipHalfwayAndBack() {
        start(); openPlayer()
        cover.press(forDuration: 0.01, thenDragTo: cover.withOffset(CGVector(dx: -45, dy: 0)), withVelocity: 60, thenHoldForDuration: 0.4)
        settled(); XCTAssertEqual(events().last!.song, 2, "a small nudge must not skip"); XCTAssertEqual(gaps, 0)
    }
    func test22_flipByButtonsFast() {
        start(); openPlayer()
        let next = app.buttons["pNext"], back = app.buttons["pBack"]
        let p = next.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5))
        for _ in 0..<6 { p.tap() }
        settled(); shot("after-six")
        var e = events()
        XCTAssertEqual(e.last!.song, 8, "six taps, six songs"); XCTAssertEqual(gaps, 0, "flickered")
        XCTAssertEqual(e.last(where: { $0.what.hasPrefix("rest") })?.what, "restRight", "landed on the wrong cover")
        back.tap(); settled(); e = events()
        XCTAssertEqual(e.last!.song, 7); XCTAssertEqual(e.last(where: { $0.what.hasPrefix("rest") })?.what, "restRight")
        XCTAssertFalse(e.contains { $0.what.contains("rowSeen") && $0.what.hasPrefix("cover turning") }, "Spotify's own covers showed behind")
    }
    // Playlist page
    func test23_bigCoverAndNoGap() {
        start(); app.buttons["pill 2"].tap(); until { $0.contains { $0.what.hasPrefix("roots") } }; Thread.sleep(forTimeInterval: 0.6); shot("roots")
        let w = events().map(\.what), r = w.first { $0.hasPrefix("roots") } ?? "", g = w.first { $0.hasPrefix("rowGap") } ?? ""
        XCTAssertGreaterThan(Double(r.split(separator: " ")[1]) ?? 0, 420, r); XCTAssertTrue(r.hasSuffix("0.01"), r)
        let n = g.split(separator: " ").compactMap { Double($0) }
        XCTAssertEqual(n.count, 2); if n.count == 2 { XCTAssertEqual(n[0], n[1], accuracy: 4, "empty slot still there") }
        let a = app.coordinate(withNormalizedOffset: .zero)
        a.withOffset(CGVector(dx: 200, dy: 600)).press(forDuration: 0.05, thenDragTo: a.withOffset(CGVector(dx: 200, dy: 380)), withVelocity: 300, thenHoldForDuration: 0.5)
        _ = until { $0.contains { $0.what.hasPrefix("scrolled") } }; shot("scrolled")
        let s = events().last { $0.what.hasPrefix("scrolled") }!.what.split(separator: " ")
        XCTAssertGreaterThan(Double(s[3])!, 0.9, "heading vanished too early: \(s)")
    }
    // Mini player
    func test24_holdSwipeUpAdds() {
        start(); Thread.sleep(forTimeInterval: 1)
        card.press(forDuration: 0.7, thenDragTo: card.withOffset(CGVector(dx: -90, dy: -300)), withVelocity: 350, thenHoldForDuration: 1.2); shot("added")
        XCTAssertTrue(until { $0.contains { $0.what.hasPrefix("addedTo") } }, "\(events().map(\.what))")
        XCTAssertEqual(events().last!.song, 2)
    }
    func test25_holdSwipeUpThenTap() {
        start(); Thread.sleep(forTimeInterval: 1)
        card.press(forDuration: 0.7, thenDragTo: card.withOffset(CGVector(dx: 0, dy: -40)), withVelocity: 300, thenHoldForDuration: 0.1)
        XCTAssertTrue(app.buttons["Add to Playlist 4"].waitForExistence(timeout: 6)); shot("add-panel")
        XCTAssertFalse(app.buttons["Add to Playlist 3"].exists, "someone else's playlist can't be added to")
        app.buttons["Add to Playlist 4"].tap()
        XCTAssertTrue(until { $0.contains { $0.what == "addedTo list4" } }, "\(events().map(\.what))")
    }
    func test26_noSignInSaysSo() {
        start(env: ["BG_NOSIGNIN": "1"])
        card.press(forDuration: 0.7, thenDragTo: card.withOffset(CGVector(dx: 0, dy: -40)), withVelocity: 300, thenHoldForDuration: 0.1); Thread.sleep(forTimeInterval: 1); shot("no-signin")
        XCTAssertFalse(events().contains { $0.what.hasPrefix("addedTo") }); XCTAssertTrue(app.staticTexts.containing(NSPredicate(format: "label CONTAINS 'checked in'")).firstMatch.exists)
    }
    func test27_jamBar() {
        start(env: ["BG_JAMBAR": "1"]); until { $0.contains { $0.what.hasPrefix("strayGlass") } }; shot("jambar")
        XCTAssertEqual(events().first { $0.what.hasPrefix("strayGlass") }?.what, "strayGlass 0 round 1")
        drag(0, 45, 900); Thread.sleep(forTimeInterval: 1.5); XCTAssertEqual(events().last!.song, 3, "swipes still work with a Jam on")
    }
    // Lists
    func test28_friends() {
        start(); app.buttons["What friends are playing"].tap()
        XCTAssertTrue(app.staticTexts["Sam"].waitForExistence(timeout: 6)); shot("friends")
        XCTAssertTrue(app.staticTexts["now"].exists); XCTAssertTrue(app.staticTexts["2 hr"].exists)
        app.staticTexts["Sam"].tap(); XCTAssertTrue(saw("playAsked"))
    }
    func test29_topSongs() {
        start(); app.buttons["pill 6"].tap()
        XCTAssertTrue(app.buttons["See more top songs"].waitForExistence(timeout: 6)); shot("artist"); app.buttons["See more top songs"].tap()
        XCTAssertTrue(app.staticTexts["1. Hit 7"].waitForExistence(timeout: 6), "best first"); Thread.sleep(forTimeInterval: 0.6); shot("topsongs")
        XCTAssertFalse(app.staticTexts["Hit 9"].exists, "someone else's song")
        app.staticTexts["1. Hit 7"].tap(); XCTAssertTrue(saw("playAsked"))
    }
    // Jam
    func test30_jamRequest() {
        start("jam"); _ = saw("popupShown"); Thread.sleep(forTimeInterval: 0.25); shot("jam-entrance"); Thread.sleep(forTimeInterval: 1.5)
        XCTAssertFalse(events().contains { $0.what == "popupDismissed" }, "a request must wait for an answer")
        app.buttons["Accept"].tap()
        XCTAssertTrue(until { $0.contains { $0.what == "popupGone Something went wrong" } }, "\(events().map(\.what))"); shot("jam-after")
    }
    func test31_realErrorsStay() {
        start("error"); _ = saw("popupShown"); Thread.sleep(forTimeInterval: 3)
        XCTAssertFalse(events().contains { $0.what.hasPrefix("popupGone") }, "an ordinary error must not be hidden")
    }
    // Cyber sigil
    func test40_sigil() {
        let on = ["-blackglass.sigil", "YES"]
        start(args: on); Thread.sleep(forTimeInterval: 1.5); shot("sigil-home")
        drag(0, -70); Thread.sleep(forTimeInterval: 0.6); shot("sigil-shortcuts")
        start(args: on); Thread.sleep(forTimeInterval: 1); app.buttons["pill 2"].tap(); Thread.sleep(forTimeInterval: 2.5); shot("sigil-playlist")
        start(args: on); openPlayer(); Thread.sleep(forTimeInterval: 1); shot("sigil-player"); print("error: SKY", events().first { $0.what.hasPrefix("sky") }?.what ?? "none")
        app.buttons["pNext"].tap(); settled(); XCTAssertEqual(events().last!.song, 3); XCTAssertEqual(gaps, 0)
    }
    func test41_sigilColour() {
        start(args: ["-blackglass.sigil", "YES", "-blackglass.accent", "#FF8A3D", "-blackglass.base", "preset:ember"]); Thread.sleep(forTimeInterval: 1.5); shot("sigil-colour"); app.buttons["pill 2"].tap(); Thread.sleep(forTimeInterval: 2.5); shot("sigil-colour-playlist")
    }
}
