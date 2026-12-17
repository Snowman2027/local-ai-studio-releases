(function () {
  "use strict";

  var downloadUrl = window.LOCAL_AI_STUDIO_DOWNLOAD_URL;
  var downloadLinks = document.querySelectorAll("[data-download-link]");
  var hasDownload = typeof downloadUrl === "string" && /^https?:\/\//.test(downloadUrl.trim());
  downloadLinks.forEach(function (link) {
    if (hasDownload) {
      link.setAttribute("href", downloadUrl.trim());
    } else {
      // No installer yet: show "Coming soon" instead of a link that goes nowhere.
      link.textContent = "Download coming soon";
      link.setAttribute("aria-disabled", "true");
      link.classList.add("is-disabled");
      link.removeAttribute("href");
    }
  });

  var tour = document.querySelector("[data-tour]");
  if (!tour) {
    return;
  }

  var tabs = Array.prototype.slice.call(tour.querySelectorAll('[role="tab"]'));
  var panels = Array.prototype.slice.call(tour.querySelectorAll('[role="tabpanel"]'));

  function activateTab(nextTab, moveFocus) {
    var targetId = nextTab.getAttribute("aria-controls");
    tour.classList.add("has-switched");

    tabs.forEach(function (tab) {
      var selected = tab === nextTab;
      tab.setAttribute("aria-selected", selected ? "true" : "false");
      tab.setAttribute("tabindex", selected ? "0" : "-1");
    });

    panels.forEach(function (panel) {
      var isTarget = panel.id === targetId;
      panel.hidden = !isTarget;
      panel.classList.toggle("is-active", isTarget);
    });

    if (moveFocus) {
      nextTab.focus();
    }
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      activateTab(tab, false);
    });

    tab.addEventListener("keydown", function (event) {
      var nextIndex = null;

      if (event.key === "ArrowRight") {
        nextIndex = (index + 1) % tabs.length;
      } else if (event.key === "ArrowLeft") {
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = tabs.length - 1;
      }

      if (nextIndex !== null) {
        event.preventDefault();
        activateTab(tabs[nextIndex], true);
      }
    });
  });
})();
