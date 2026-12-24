package app.twa;

import android.app.Activity;
import android.content.ComponentName;
import android.content.Context;
import android.net.Uri;
import android.os.Bundle;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.browser.customtabs.CustomTabsClient;
import androidx.browser.customtabs.CustomTabsServiceConnection;
import androidx.browser.customtabs.CustomTabsSession;

import com.google.android.play.agesignals.AgeSignalsAccessRequest;
import com.google.android.play.agesignals.AgeSignalsManager;
import com.google.android.play.agesignals.AgeSignalsManagerFactory;
import com.google.android.play.agesignals.AgeSignalsRequest;
import com.google.android.play.agesignals.AgeSignalsResult;
import com.google.android.play.agesignals.ApplicableAgeFeaturesRequest;
import com.google.android.play.agesignals.model.AgeSignalsStatus;
import com.google.android.play.agesignals.model.ApplicableAgeFeature;
import com.google.android.play.agesignals.model.SignificantChangeStatus;
import com.google.androidbrowserhelper.trusted.QualityEnforcer;

/**
 * The age group Google Play sends, for the states whose law makes an app read it. [WB13]
 *
 * <p>Google Play is asked first if such a law holds for this user. Where none does nothing more is asked, and the app is as it would be without this class. Where one does, the answer goes to the
 * web app over the browser's own channel between an app and its website, and only to our own address. It is held in {@link #said} while the app runs and is nowhere else: not in the address, not in
 * storage, not in a log. When Google Play cannot answer (no network, an old version of it) nothing is said and the app opens as it always does.
 *
 * <p>chess.jsx (AGE) reads what is said: {"lower":13,"upper":15,"change":"pending"}, or {"say":"unknown"}, or {"say":"hidden"}, each with "store":"Google Play", the name the app's own words
 * send the user to. The web app names no store itself, for the iPhone app has the same files.
 */
final class Age extends QualityEnforcer {
    /** The number of the browser session the app opens. This class speaks on the same one. */
    static final int SESSION = 96375;

    private static Age one;

    private final Context app;
    private final String browser;
    private final Uri site;
    private CustomTabsSession session;
    private boolean bound;
    private boolean loaded;
    private String said;

    private Age(Context app, String browser) {
        this.app = app;
        this.browser = browser;
        this.site = Uri.parse("https://" + app.getString(R.string.hostName));
    }

    /** Off until the app is made for the store: "ageSignals" in android/switches.json. */
    static boolean on(Context context) {
        return context.getResources().getBoolean(R.bool.ageSignals);
    }

    /** Called each time the app is opened, so an answer that has changed in the store counts from the next start. */
    static Age start(Activity activity, String browser) {
        if (one == null || !browser.equals(one.browser)) {
            one = new Age(activity.getApplicationContext(), browser);
        }
        one.loaded = false;
        one.ask(activity);
        return one;
    }

    private void ask(Activity activity) {
        AgeSignalsManager store = AgeSignalsManagerFactory.create(app);
        store.getApplicableAgeFeatures(ApplicableAgeFeaturesRequest.builder().build()).addOnSuccessListener(rules -> {
            if (!rules.features().contains(ApplicableAgeFeature.MANDATORY_SHARING)) {
                return;
            }
            store.requestAgeSignalsAccess(AgeSignalsAccessRequest.builder().setActivity(activity).build()).addOnSuccessListener(access -> {
                Integer status = access.ageSignalsStatus();
                if (status == null) {
                    return;
                }
                if (status == AgeSignalsStatus.SHARED) {
                    store.checkAgeSignals(AgeSignalsRequest.builder().build()).addOnSuccessListener(age -> say(group(age)));
                } else if (status == AgeSignalsStatus.VERIFICATION_REQUIRED) {
                    say("{\"say\":\"unknown\"}");
                } else if (status == AgeSignalsStatus.NOT_SHARED) {
                    say("{\"say\":\"hidden\"}");
                }
            });
        });
    }

    private static String group(AgeSignalsResult age) {
        Integer change = age.significantChangeStatus();
        String answer = change == null ? "" : change == SignificantChangeStatus.PENDING ? "pending" : change == SignificantChangeStatus.DECLINED ? "declined" : "";
        return "{\"lower\":" + age.ageLower() + ",\"upper\":" + age.ageUpper() + ",\"change\":\"" + answer + "\"}";
    }

    private void say(String answer) {
        said = answer.substring(0, answer.length() - 1) + ",\"store\":\"Google Play\"}";
        open();
    }

    /** Opens the channel to the page that has just loaded. Every page needs its own, so this runs after each load. */
    private void open() {
        if (said == null || !loaded) {
            return;
        }
        if (session != null) {
            session.requestPostMessageChannel(site, site, new Bundle());
        } else if (!bound) {
            bound = CustomTabsClient.bindCustomTabsService(app, browser, new CustomTabsServiceConnection() {
                @Override
                public void onCustomTabsServiceConnected(@NonNull ComponentName name, @NonNull CustomTabsClient client) {
                    client.warmup(0L);
                    session = client.newSession(Age.this, SESSION);
                    open();
                }

                @Override
                public void onServiceDisconnected(ComponentName name) {
                    session = null;
                    bound = false;
                }
            });
        }
    }

    @Override
    public void onNavigationEvent(int event, @Nullable Bundle extras) {
        super.onNavigationEvent(event, extras);
        if (event == NAVIGATION_FINISHED) {
            loaded = true;
            open();
        }
    }

    @Override
    public void onMessageChannelReady(@Nullable Bundle extras) {
        if (session != null && said != null) {
            session.postMessage(said, null);
        }
    }
}
