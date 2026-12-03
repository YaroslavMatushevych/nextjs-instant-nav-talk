// Injected into every document in the recording (main frame + both iframes)
// via page.addInitScript. Draws a mouse-follower dot + click ripple, since
// Playwright's recorded video has no OS cursor otherwise.
//
// Deliberately does NOT render a live network/timing readout: an earlier
// version tried this two ways (a raw fetch list, then a single "time to
// real content" clock) and both were dropped. The fetch list was
// misleading (instant fires a second, non-blocking personalization
// request after its shell already painted, which made instant look
// "slower" at a glance). The single-clock version was numerically correct
// (verified live via DOM query) but Chromium's paint-holding during the
// classic pane's slow, throttled navigation froze that pane's overlay in
// the actual recorded video - reproducibly - even though the live DOM was
// right. Rather than ship a number that's provably correct live but wrong
// on tape, the video relies on the real visual signal alone: the grid
// staying on screen vs. the detail page already rendered.
(function () {
  var isClassic = location.pathname.indexOf("/classic/") !== -1;
  var accent = isClassic ? "#64748b" : "#d97757";

  function mount() {
    var dot = document.createElement("div");
    dot.id = "__cursor_dot__";
    dot.style.cssText =
      "position:fixed;top:0;left:0;width:16px;height:16px;border-radius:50%;background:" +
      accent +
      ";border:2px solid white;box-shadow:0 1px 4px rgba(0,0,0,0.4);pointer-events:none;z-index:9999999;" +
      "transform:translate(-50%,-50%);transition:transform 60ms linear;display:none;";
    document.documentElement.appendChild(dot);

    window.addEventListener("mousemove", function (e) {
      dot.style.display = "block";
      dot.style.left = e.clientX + "px";
      dot.style.top = e.clientY + "px";
    });
    window.addEventListener("mousedown", function (e) {
      var ripple = document.createElement("div");
      ripple.style.cssText =
        "position:fixed;left:" + e.clientX + "px;top:" + e.clientY + "px;width:8px;height:8px;" +
        "border-radius:50%;border:2px solid " + accent + ";transform:translate(-50%,-50%);" +
        "pointer-events:none;z-index:9999998;animation:__ripple__ 500ms ease-out forwards;";
      document.documentElement.appendChild(ripple);
      setTimeout(function () { ripple.remove(); }, 550);
    });
    var style = document.createElement("style");
    style.textContent = "@keyframes __ripple__{to{width:56px;height:56px;opacity:0;border-width:1px;}}";
    document.documentElement.appendChild(style);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
