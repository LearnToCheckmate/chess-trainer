/*
 * Written out from Bubblewrap 1.28.1's template (Copyright Google Inc., Apache License 2.0), with a package of its own (app.twa).
 * Switched off while "enableNotifications" is false in twa-manifest.json: the app sends no notifications.
 */
package app.twa;

public class DelegationService extends com.google.androidbrowserhelper.trusted.DelegationService {
    @Override
    public void onCreate() {
        super.onCreate();
    }
}
