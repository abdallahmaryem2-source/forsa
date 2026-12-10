// Choose the native ES-module app on HTTP(S) and a classic-script fallback on file://.
// Chromium blocks ES-module imports from file URLs, even for a backend-free static site.
const appScript = document.createElement("script");
if (window.location.protocol === "file:") {
  appScript.src = "assets/js/file-app.js";
} else {
  appScript.type = "module";
  appScript.src = "assets/js/main.js";
}
document.head.append(appScript);
