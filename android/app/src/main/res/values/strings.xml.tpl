<?xml version="1.0" encoding="utf-8"?>
<resources>
    <!-- the app's half of the promise that the app and the website belong together; the website's half is assetlinks.json -->
    <string name="assetStatements" translatable="false">
    [{
        \"relation\": [\"delegate_permission/common.handle_all_urls\"],
        \"target\": {
            \"namespace\": \"web\",
            \"site\": \"https://{{nextDomain}}\"
        }
    }]
    </string>
</resources>
