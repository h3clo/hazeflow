import Foundation
import os
import WatchConnectivity

/// Forwards the phone's one Live Activity payload. Watch does not schedule notifications.
final class HazeWatchRelay: NSObject, WCSessionDelegate {
    static let shared = HazeWatchRelay()
    var onRefreshRequest: (() -> Void)?
    private var latest: [String: Any]?
    private var retryAttempt = 0
    private let logger = Logger(subsystem: "io.h3clo.hazeflow", category: "watch-relay")

    func start() {
        guard WCSession.isSupported() else { return }
        let session = WCSession.default
        if session.delegate == nil { session.delegate = self }
        session.activate()
    }

    func publish(_ payload: HazeLivePayload?, phase: String = "ready") {
        var context: [String: Any] = [
            "sentAt": HazeWatchDates.string(Date()),
            "active": false,
            "phase": phase == "pending" ? "pending" : "ready"
        ]
        if phase != "pending", let payload {
            context["active"] = true
            context["recordId"] = payload.recordId
            context["title"] = payload.title
            context["startedAt"] = HazeWatchDates.string(payload.startedAt)
        }
        latest = context
        retryAttempt = 0
        let active = context["active"] as? Bool == true
        logger.info("watch-relay publish phase=\(context["phase"] as? String ?? "", privacy: .public) active=\(active, privacy: .public)")
        DispatchQueue.main.async { self.send() }
    }

    private func send() {
        guard WCSession.isSupported(), let latest else { return }
        let session = WCSession.default
        let plan = hazeWatchRelayPlan(activated: session.activationState == .activated, failed: false, attempt: retryAttempt)
        if plan == .waitForActivation {
            logger.info("watch-relay wait-activation")
            return
        }
        do {
            try session.updateApplicationContext(latest)
            retryAttempt = 0
            let active = latest["active"] as? Bool == true
            logger.info("watch-relay sent phase=\(latest["phase"] as? String ?? "", privacy: .public) active=\(active, privacy: .public) reachable=\(session.isReachable, privacy: .public)")
        } catch {
            let code = (error as NSError).code
            logger.error("watch-relay send-failed code=\(code, privacy: .public)")
            let next = hazeWatchRelayPlan(activated: true, failed: true, attempt: retryAttempt)
            retryAttempt += 1
            if next == .retry {
                DispatchQueue.main.asyncAfter(deadline: .now() + 0.4) { self.send() }
            }
        }
    }

    private func deliverRefresh() {
        logger.info("watch-relay snapshot-request")
        DispatchQueue.main.async { self.onRefreshRequest?() }
    }

    func session(_ session: WCSession, activationDidCompleteWith activationState: WCSessionActivationState, error: Error?) {
        if let error {
            logger.error("watch-relay activation-failed code=\((error as NSError).code, privacy: .public)")
        }
        DispatchQueue.main.async { self.send() }
    }

    func session(_ session: WCSession, didReceiveMessage message: [String: Any]) {
        guard hazeWatchIsRefreshRequest(message) else { return }
        deliverRefresh()
    }

    func session(_ session: WCSession, didReceiveUserInfo userInfo: [String: Any] = [:]) {
        guard hazeWatchIsRefreshRequest(userInfo) else { return }
        deliverRefresh()
    }

    func sessionReachabilityDidChange(_ session: WCSession) {
        logger.info("watch-relay reachable=\(session.isReachable, privacy: .public)")
        DispatchQueue.main.async { self.send() }
    }

    func sessionDidBecomeInactive(_ session: WCSession) {}

    func sessionDidDeactivate(_ session: WCSession) {
        session.activate()
    }
}
