// Old ezrashivelystjarna.github.io addresses. Each site is added here on the day it goes live at its new address.
// The path after the site's name, the ?query and the #part are kept. Anything unknown goes to the main site.
var MOVED = {
  "gittrim": "https://gittrim.tools.ezrashively.com/",
  "valentines-day-fun": "https://valentine.ezrashively.com/",
  "travel_trip": "https://recon.ezrashively.com/"
};
// Pages whose file name changed in the move.
var RENAMED = { "travel_trip/index.html": "", "travel_trip/editor.html": "edit" };
function forward(path, search, hash) {
  var parts = path.match(/^\/([^\/]+)(?:\/+(.*))?$/);
  var name = parts ? parts[1].toLowerCase() : "";
  if (!Object.prototype.hasOwnProperty.call(MOVED, name)) return "https://ezrashively.com/";
  var page = parts[2] || "", key = name + "/" + page;
  if (Object.prototype.hasOwnProperty.call(RENAMED, key)) page = RENAMED[key];
  return MOVED[name] + page + search + hash;
}
if (typeof module !== "undefined") module.exports = { forward: forward, MOVED: MOVED };
