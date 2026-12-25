{
  "packageId": "{{package|com.example.app}}",
  "host": "{{nextDomain}}",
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
  "startUrl": "{{nextPath}}",
  "iconUrl": "{{nextAddress}}icon-512.png",
  "maskableIconUrl": "{{nextAddress}}icon-maskable-512.png",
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
      "url": "{{nextAddress}}?open=play",
      "chosenMonochromeIconUrl": "{{nextAddress}}android/shortcut-icons/play.png"
    },
    {
      "name": "Solve puzzles",
      "shortName": "Puzzles",
      "url": "{{nextAddress}}?open=puzzles",
      "chosenMonochromeIconUrl": "{{nextAddress}}android/shortcut-icons/puzzles.png"
    },
    {
      "name": "Review a game",
      "shortName": "Review",
      "url": "{{nextAddress}}?open=review",
      "chosenMonochromeIconUrl": "{{nextAddress}}android/shortcut-icons/review.png"
    },
    {
      "name": "Openings and endgames",
      "shortName": "Discover",
      "url": "{{nextAddress}}?open=discover",
      "chosenMonochromeIconUrl": "{{nextAddress}}android/shortcut-icons/discover.png"
    }
  ],
  "generatorApp": "unknown",
  "webManifestUrl": "{{nextAddress}}manifest.webmanifest",
  "fallbackType": "customtabs",
  "features": {},
  "alphaDependencies": {
    "enabled": false
  },
  "enableSiteSettingsShortcut": true,
  "isChromeOSOnly": false,
  "isMetaQuest": false,
  "fullScopeUrl": "{{nextAddress}}",
  "minSdkVersion": 24,
  "orientation": "any",
  "fingerprints": [],
  "additionalTrustedOrigins": [],
  "retainedBundles": []
}
