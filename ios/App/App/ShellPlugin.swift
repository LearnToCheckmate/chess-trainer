import AuthenticationServices
import Capacitor
import CryptoKit
#if canImport(DeclaredAgeRange)
import DeclaredAgeRange
#endif
import SafariServices
import UIKit

/// What the web app asks of the phone (ios/shell/shell.js calls it as Capacitor.Plugins.Shell):
///   open({url})          a web page in the phone's browser sheet, over the app; Done closes it
///   google({clientId})   Google's sign in page in the phone's own sign in sheet; answers {idToken, accessToken}
///   apple()              Apple's own sign in sheet; answers {idToken, nonce, code, name}
///   age({})              the age group Apple shares, where a law makes an app read it; answers {lower, upper}, {say} or {}
/// A refusal carries a short code: cancelled, offline, or what went wrong.
@objc(ShellPlugin)
public class ShellPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "ShellPlugin"
    public let jsName = "Shell"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "open", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "google", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "apple", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "age", returnType: CAPPluginReturnPromise)
    ]

    private var session: ASWebAuthenticationSession?
    private var appleAnswer: AppleAnswer?

    /// The screen in front: the app's own, or a sheet that is over it.
    private var front: UIViewController? {
        var screen = bridge?.viewController
        while let over = screen?.presentedViewController, !over.isBeingDismissed {
            screen = over
        }
        return screen
    }

    @objc func open(_ call: CAPPluginCall) {
        guard let url = URL(string: call.getString("url") ?? ""), ["https", "http"].contains(url.scheme?.lowercased() ?? "") else {
            call.reject("This is not a web address.", "address")
            return
        }
        DispatchQueue.main.async {
            guard let front = self.front else {
                call.reject("There is no screen to show it on.", "screen")
                return
            }
            front.present(SFSafariViewController(url: url), animated: true) {
                call.resolve()
            }
        }
    }

    // MARK: - Age

    /// Apple is asked first if a law makes this app read the age group of this person. Where none does nothing more is asked and the answer is empty.
    /// Nothing is kept here: the group goes to the page and nowhere else. No network, or an iPhone under iOS 26.4: an empty answer, and the app is as always.
    @objc func age(_ call: CAPPluginCall) {
        #if canImport(DeclaredAgeRange)
        guard #available(iOS 26.4, *) else {
            call.resolve()
            return
        }
        Task { @MainActor in
            let service = AgeRangeService.shared
            guard let rules = try? await service.requiredRegulatoryFeatures, rules.contains(.declaredAgeRangeRequired), let front = self.front else {
                call.resolve()
                return
            }
            do {
                switch try await service.requestAgeRange(ageGates: 13, 16, 18, in: front) {
                case .sharing(let range):
                    var group: [String: Any] = [:]
                    if let lower = range.lowerBound { group["lower"] = lower }
                    if let upper = range.upperBound { group["upper"] = upper }
                    call.resolve(group.isEmpty ? ["say": "unknown"] : group)
                case .declinedSharing:
                    call.resolve(["say": "hidden"])
                @unknown default:
                    call.resolve()
                }
            } catch AgeRangeService.Error.declinedOnboarding {
                call.resolve(["say": "hidden"])
            } catch AgeRangeService.Error.invalidAccount {
                call.resolve(["say": "unknown"])
            } catch {
                call.resolve()
            }
        }
        #else
        call.resolve()
        #endif
    }

    // MARK: - Google

    /// Google's steps for an app on a phone: its page in the phone's sheet, a code that comes back to this app only, and the code
    /// exchanged for the tokens. There is no secret in the app; the verifier, made here for one sign in, proves who asked.
    @objc func google(_ call: CAPPluginCall) {
        let ending = ".apps.googleusercontent.com"
        guard let client = call.getString("clientId"), client.hasSuffix(ending) else {
            call.reject("The Google client ID is missing.", "setup")
            return
        }
        let scheme = "com.googleusercontent.apps." + String(client.dropLast(ending.count))
        let back = scheme + ":/oauth2callback"
        let verifier = Self.random(64)
        let state = Self.random(32)
        let page = "https://accounts.google.com/o/oauth2/v2/auth?" + Self.form([
            "client_id": client, "redirect_uri": back, "response_type": "code", "scope": "openid email profile",
            "code_challenge": Self.challenge(verifier), "code_challenge_method": "S256", "state": state, "prompt": "select_account"
        ])
        guard let url = URL(string: page) else {
            call.reject("The address of the sign in page could not be made.", "setup")
            return
        }
        DispatchQueue.main.async {
            let session = ASWebAuthenticationSession(url: url, callbackURLScheme: scheme) { answer, error in
                self.session = nil
                guard let answer = answer else {
                    let closed = (error as? ASWebAuthenticationSessionError)?.code == .canceledLogin
                    call.reject(error?.localizedDescription ?? "No answer came back.", closed ? "cancelled" : "sheet")
                    return
                }
                let items = URLComponents(url: answer, resolvingAgainstBaseURL: false)?.queryItems ?? []
                func value(_ name: String) -> String? {
                    items.first(where: { $0.name == name })?.value
                }
                guard value("state") == state, let code = value("code") else {
                    let refused = value("error") ?? "The answer does not belong to this sign in."
                    call.reject(refused, refused == "access_denied" ? "cancelled" : "answer")
                    return
                }
                self.tokens(call, ["client_id": client, "code": code, "code_verifier": verifier, "grant_type": "authorization_code", "redirect_uri": back])
            }
            session.presentationContextProvider = self
            self.session = session
            if !session.start() {
                self.session = nil
                call.reject("The sign in sheet did not open.", "sheet")
            }
        }
    }

    private func tokens(_ call: CAPPluginCall, _ fields: [String: String]) {
        guard let url = URL(string: "https://oauth2.googleapis.com/token") else { return }
        var request = URLRequest(url: url)
        request.httpMethod = "POST"
        request.setValue("application/x-www-form-urlencoded", forHTTPHeaderField: "Content-Type")
        request.httpBody = Data(Self.form(fields).utf8)
        URLSession.shared.dataTask(with: request) { data, _, error in
            if let error = error {
                call.reject(error.localizedDescription, "offline")
                return
            }
            let answer = data.flatMap { try? JSONSerialization.jsonObject(with: $0) } as? [String: Any] ?? [:]
            guard let idToken = answer["id_token"] as? String else {
                call.reject(answer["error"] as? String ?? "Google sent no token.", "answer")
                return
            }
            call.resolve(["idToken": idToken, "accessToken": answer["access_token"] as? String ?? ""])
        }.resume()
    }

    // MARK: - Apple

    /// Apple's own sheet. It answers with the token for the service; the word the token was made for, so the service can see that it
    /// was made for this one sign in; the code that takes the token back when the account is deleted; and the name, which Apple gives
    /// with the first sign in only. Nothing of it is kept on the phone by this app.
    @objc func apple(_ call: CAPPluginCall) {
        let nonce = Self.random(32)
        let request = ASAuthorizationAppleIDProvider().createRequest()
        request.requestedScopes = [.fullName, .email]
        request.nonce = Self.fingerprint(nonce)
        DispatchQueue.main.async {
            let answer = AppleAnswer(call: call, nonce: nonce) { [weak self] in
                self?.appleAnswer = nil
            }
            self.appleAnswer = answer
            let sheet = ASAuthorizationController(authorizationRequests: [request])
            sheet.delegate = answer
            sheet.presentationContextProvider = self
            sheet.performRequests()
        }
    }

    // MARK: - Small tools

    private static let plain = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~"

    private static func random(_ length: Int) -> String {
        String((0..<length).compactMap { _ in plain.randomElement() })
    }

    /// The word as Apple wants it handed in: its SHA-256 in small hexadecimal letters. The service gets the word itself.
    private static func fingerprint(_ word: String) -> String {
        SHA256.hash(data: Data(word.utf8)).map { String(format: "%02x", $0) }.joined()
    }

    private static func challenge(_ verifier: String) -> String {
        Data(SHA256.hash(data: Data(verifier.utf8))).base64EncodedString()
            .replacingOccurrences(of: "+", with: "-").replacingOccurrences(of: "/", with: "_").replacingOccurrences(of: "=", with: "")
    }

    private static func form(_ fields: [String: String]) -> String {
        let allowed = CharacterSet(charactersIn: plain)
        return fields.map { $0.key + "=" + ($0.value.addingPercentEncoding(withAllowedCharacters: allowed) ?? "") }.joined(separator: "&")
    }
}

extension ShellPlugin: ASWebAuthenticationPresentationContextProviding {
    public func presentationAnchor(for session: ASWebAuthenticationSession) -> ASPresentationAnchor {
        bridge?.viewController?.view.window ?? ASPresentationAnchor()
    }
}

extension ShellPlugin: ASAuthorizationControllerPresentationContextProviding {
    public func presentationAnchor(for controller: ASAuthorizationController) -> ASPresentationAnchor {
        bridge?.viewController?.view.window ?? ASPresentationAnchor()
    }
}

/// One Apple sign in, from the sheet opening to its answer. The sheet does not hold on to it, so the plugin does until it has answered.
private final class AppleAnswer: NSObject, ASAuthorizationControllerDelegate {
    private let call: CAPPluginCall
    private let nonce: String
    private let done: () -> Void

    init(call: CAPPluginCall, nonce: String, done: @escaping () -> Void) {
        self.call = call
        self.nonce = nonce
        self.done = done
    }

    func authorizationController(controller: ASAuthorizationController, didCompleteWithAuthorization authorization: ASAuthorization) {
        defer { done() }
        guard let person = authorization.credential as? ASAuthorizationAppleIDCredential,
              let token = person.identityToken.flatMap({ String(data: $0, encoding: .utf8) }) else {
            call.reject("Apple sent no token.", "answer")
            return
        }
        let code = person.authorizationCode.flatMap { String(data: $0, encoding: .utf8) } ?? ""
        let name = [person.fullName?.givenName, person.fullName?.familyName].compactMap { $0 }.joined(separator: " ")
        call.resolve(["idToken": token, "nonce": nonce, "code": code, "name": name])
    }

    func authorizationController(controller: ASAuthorizationController, didCompleteWithError error: Error) {
        defer { done() }
        let closed = (error as? ASAuthorizationError)?.code == .canceled
        let offline = (error as NSError).domain == NSURLErrorDomain
        call.reject(error.localizedDescription, closed ? "cancelled" : offline ? "offline" : "sheet")
    }
}
