// The app's own name and number in the project. Written from app-settings.json: node gates/app-settings.js write
PRODUCT_BUNDLE_IDENTIFIER = {{package|com.example.app}}
APP_DISPLAY_NAME = {{shortName}}
MARKETING_VERSION = 1.0
CURRENT_PROJECT_VERSION = 1
// ios/build-web.js writes the website's build number here, so the app and the website carry the same number
#include? "Version.xcconfig"
