import XCTest

final class BlackGlassTests: XCTestCase {
    let app = XCUIApplication()
    let log = "/tmp/bgout/log.json", out = "/tmp/bgout"
    struct Ev { let t: Double; let what: String; let song: Int; let restarts: Int; let swiped: Int; let prev: Int }

    func events() -> [Ev] {
        guard let d = FileManager.default.contents(atPath: log), let a = try? JSONSerialization.jsonObject(with: d) as? [[String: Any]] else { return [] }
        return a.map { Ev(t: $0["t"] as! Double, what: $0["what"] as! String, song: $0["song"] as! Int, restarts: $0["restarts"] as! Int, swiped: $0["swiped"] as! Int, prev: $0["prev"] as! Int) }
    }
    func start(_ popup: String? = nil) {
        continueAfterFailure = true
        try? FileManager.default.removeItem(atPath: log)
        app.launchEnvironment = ["BG_DYLIB": "/tmp/bgout/BlackGlass.dylib", "BG_LOG": log]
        if let p = popup { app.launchEnvironment["BG_POPUP"] = p }
        app.launchArguments = ["-blackglass.strikes", "0", "-blackglass.autoupdate", "NO"]
        app.launch()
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
        let a = XCUIApplication(); a.launch(); Thread.sleep(forTimeInterval: 8); a.terminate()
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
}
