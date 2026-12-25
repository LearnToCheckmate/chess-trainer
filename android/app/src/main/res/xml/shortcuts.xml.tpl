<?xml version="1.0" encoding="utf-8"?>
<!-- What a long press on the icon offers: the same four as Home's tiles, in the order of twa-manifest.json (android/check.js holds the two together).
     Their names come from there too, through app/build.gradle. -->
<shortcuts xmlns:android="http://schemas.android.com/apk/res/android">
    <shortcut
        android:shortcutId="shortcut0"
        android:enabled="true"
        android:icon="@drawable/shortcut_0"
        android:shortcutShortLabel="@string/shortcut_short_name_0"
        android:shortcutLongLabel="@string/shortcut_name_0">
        <intent
            android:action="android.intent.action.MAIN"
            android:targetPackage="{{package|com.example.app}}"
            android:targetClass="app.twa.LauncherActivity"
            android:data="{{nextAddress}}?open=play" />
        <categories android:name="android.intent.category.LAUNCHER" />
    </shortcut>
    <shortcut
        android:shortcutId="shortcut1"
        android:enabled="true"
        android:icon="@drawable/shortcut_1"
        android:shortcutShortLabel="@string/shortcut_short_name_1"
        android:shortcutLongLabel="@string/shortcut_name_1">
        <intent
            android:action="android.intent.action.MAIN"
            android:targetPackage="{{package|com.example.app}}"
            android:targetClass="app.twa.LauncherActivity"
            android:data="{{nextAddress}}?open=puzzles" />
        <categories android:name="android.intent.category.LAUNCHER" />
    </shortcut>
    <shortcut
        android:shortcutId="shortcut2"
        android:enabled="true"
        android:icon="@drawable/shortcut_2"
        android:shortcutShortLabel="@string/shortcut_short_name_2"
        android:shortcutLongLabel="@string/shortcut_name_2">
        <intent
            android:action="android.intent.action.MAIN"
            android:targetPackage="{{package|com.example.app}}"
            android:targetClass="app.twa.LauncherActivity"
            android:data="{{nextAddress}}?open=review" />
        <categories android:name="android.intent.category.LAUNCHER" />
    </shortcut>
    <shortcut
        android:shortcutId="shortcut3"
        android:enabled="true"
        android:icon="@drawable/shortcut_3"
        android:shortcutShortLabel="@string/shortcut_short_name_3"
        android:shortcutLongLabel="@string/shortcut_name_3">
        <intent
            android:action="android.intent.action.MAIN"
            android:targetPackage="{{package|com.example.app}}"
            android:targetClass="app.twa.LauncherActivity"
            android:data="{{nextAddress}}?open=discover" />
        <categories android:name="android.intent.category.LAUNCHER" />
    </shortcut>
</shortcuts>
