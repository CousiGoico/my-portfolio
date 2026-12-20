(function () {
  var hostname = window.location.hostname;

  if (hostname !== "localhost" && hostname !== "127.0.0.1") {
    return;
  }

  function fixLanguageLinks() {
    document.querySelectorAll(".md-select__link").forEach(function (link) {
      var url = new URL(link.href, window.location.href);

      if (url.pathname === "/my-portfolio") {
        url.pathname = "/";
      } else if (url.pathname.startsWith("/my-portfolio/")) {
        url.pathname = url.pathname.slice("/my-portfolio".length);
      }

      link.href = url.pathname + url.search + url.hash;
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", fixLanguageLinks);
  } else {
    fixLanguageLinks();
  }
})();
