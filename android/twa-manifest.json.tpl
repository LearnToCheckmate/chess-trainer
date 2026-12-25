{
  "packageId": "{{package|com.example.app}}",
  "host": "{{domain}}",
  "name": "{{name}}",
  "launcherName": "{{shortName}}",
  "display": "standalone",
  "themeColor": "#0E1626",
  "themeColorDark": "#0E1626",
  "navigationColor": "#0E1626",
  "navigationColorDark": "#0E1626",
  "navigationDividerColor": "#0E1626",
  "navigationDividerColorDark": "#0E1626",
  "backgroundColor": "#0E1626",
  "enableNotifications": false,
  "startUrl": "{{path}}",
  "iconUrl": "{{address}}icon-512.png",
  "maskableIconUrl": "{{address}}icon-maskable-512.png",
  "splashScreenFadeOutDuration": 300,
  "signingKey": {
    "path": "./android.keystore",
    "alias": "android"
  },
  "appVersionCode": 1,
  "appVersion": "1",
  "shortcuts": [
    {
      "name": "Play a game",
      "shortName": "Play",
      "url": "{{address}}?open=play",
      "chosenMonochromeIconUrl": "{{address}}android/shortcut-icons/play.png"
    },
    {
      "name": "Solve puzzles",
      "shortName": "Puzzles",
      "url": "{{address}}?open=puzzles",
      "chosenMonochromeIconUrl": "{{address}}android/shortcut-icons/puzzles.png"
    },
    {
      "name": "Review a game",
      "shortName": "Review",
      "url": "{{address}}?open=review",
      "chosenMonochromeIconUrl": "{{address}}android/shortcut-icons/review.png"
    },
    {
      "name": "Openings and endgames",
      "shortName": "Discover",
      "url": "{{address}}?open=discover",
      "chosenMonochromeIconUrl": "{{address}}android/shortcut-icons/discover.png"
    }
  ],
  "generatorApp": "unknown",
  "webManifestUrl": "{{address}}manifest.webmanifest",
  "fallbackType": "customtabs",
  "features": {},
  "alphaDependencies": {
    "enabled": false
  },
  "enableSiteSettingsShortcut": true,
  "isChromeOSOnly": false,
  "isMetaQuest": false,
  "fullScopeUrl": "{{address}}",
  "minSdkVersion": 24,
  "orientation": "any",
  "fingerprints": [],
  "additionalTrustedOrigins": [],
  "retainedBundles": []
}
