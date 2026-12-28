// Old ezrashivelystjarna.github.io addresses. Each site is added here on the day it goes live at its new address.
// The path after the site's name, the ?query and the #part are kept. Anything unknown goes to the main site.
var MOVED = {
  "gittrim": "https://gittrim.tools.ezrashively.com/",
  "valentines-day-fun": "https://valentine.ezrashively.com/"
};
function forward(path, search, hash) {
  var parts = path.match(/^\/([^\/]+)(?:\/+(.*))?$/);
  var name = parts ? parts[1].toLowerCase() : "";
  if (!Object.prototype.hasOwnProperty.call(MOVED, name)) return "https://ezrashively.com/";
  return MOVED[name] + (parts[2] || "") + search + hash;
}
if (typeof module !== "undefined") module.exports = { forward: forward, MOVED: MOVED };
