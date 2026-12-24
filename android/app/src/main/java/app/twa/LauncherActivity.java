/*
 * Copyright 2020 Google Inc.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * Changed: written out from Bubblewrap 1.28.1's template, with a package of its own (app.twa); the two methods for Age.java.
 */
package app.twa;

import android.content.pm.ActivityInfo;
import android.os.Bundle;

import androidx.browser.customtabs.CustomTabsCallback;

import com.google.androidbrowserhelper.trusted.SharedPreferencesTokenStore;
import com.google.androidbrowserhelper.trusted.TwaLauncher;

/**
 * Opens the web app; everything it does is Google's own LauncherActivity's. The app turns with the phone, so no direction is held.
 * With "ageSignals" on (android/switches.json) the age group Google Play sends is handed to the web app: Age.java.
 */
public class LauncherActivity extends com.google.androidbrowserhelper.trusted.LauncherActivity {
    private String browser;

    @Override
    protected TwaLauncher createTwaLauncher() {
        if (!Age.on(this)) {
            return super.createTwaLauncher();
        }
        TwaLauncher launcher = new TwaLauncher(this, null, Age.SESSION, new SharedPreferencesTokenStore(this));
        browser = launcher.getProviderPackage();
        return launcher;
    }

    @Override
    protected CustomTabsCallback getCustomTabsCallback() {
        return browser == null ? super.getCustomTabsCallback() : Age.start(this, browser);
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED);
    }
}
