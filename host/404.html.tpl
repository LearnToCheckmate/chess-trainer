<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'">
<title>Page not found · {{name}}</title>
<!-- What an address shows that is not there [WB15, batch 18 #557, B29]. It has to be in the folder: without it Cloudflare hands out the app itself for every address, a missing file's too,
     as if it were what was asked for. It can be shown at any address, so it loads nothing and its way back is a whole path, which host/build.js writes for the place it goes to.
     The look is the one of the page "No connection" in sw.js. -->
<style>
body{margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;box-sizing:border-box;padding:24px 20px;background:#0f1217;color:#e7ecf3;text-align:center;font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif;-webkit-text-size-adjust:100%}
h1{margin:0 0 6px;font-size:22px;color:#fff}p{margin:0 0 20px}a{display:flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:220px;min-height:48px;padding:0 18px;border-radius:12px;font-weight:700;text-decoration:none;color:#fff;background:#2b65a8}
</style>
</head>
<body><h1>This page is not here</h1><p>Check the address, or open the app.</p><a href="/" data-way-back>Open the app</a></body>
</html>
