(function () {
  "use strict";

  var button = document.querySelector(".name-pronunciation");
  var audio = document.getElementById("name-audio");
  var status = document.getElementById("pronunciation-status");

  if (button && audio) {
    function resetButton() {
      button.classList.remove("is-playing");
      button.setAttribute("aria-label", "Hear Gaoxuan pronounced in Mandarin");
    }

    button.addEventListener("click", function () {
      audio.pause();
      audio.currentTime = 0;
      button.classList.add("is-playing");
      button.setAttribute("aria-label", "Playing Gaoxuan in Mandarin");
      status.textContent = "";
      var playback = audio.play();
      if (playback && playback.catch) {
        playback.catch(function () {
          resetButton();
          status.textContent = "Audio could not play. Pronunciation: Gāoxuān (高轩).";
        });
      }
    });
    audio.addEventListener("ended", resetButton);
    audio.addEventListener("error", resetButton);
  }

  // Open external resources separately while preserving in-page navigation.
  document.querySelectorAll('a[href^="https://"]').forEach(function (link) {
    if (link.origin !== window.location.origin) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  });
  document.querySelectorAll('a[href$=".pdf"]').forEach(function (link) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });

  var menuButton = document.querySelector(".greedy-nav > button");
  var overflowMenu = document.getElementById("site-nav-overflow");
  if (menuButton && overflowMenu) {
    function updateMenuState() {
      menuButton.setAttribute("aria-expanded", String(!overflowMenu.classList.contains("hidden")));
    }
    function closeMenu() {
      overflowMenu.classList.add("hidden");
      menuButton.classList.remove("close");
      updateMenuState();
    }
    new MutationObserver(updateMenuState).observe(overflowMenu, { attributes: true, attributeFilter: ["class"] });
    overflowMenu.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !overflowMenu.classList.contains("hidden")) {
        closeMenu();
        menuButton.focus();
      }
    });
  }

  if (window.jQuery && window.jQuery.fn.magnificPopup) {
    window.jQuery(function ($) {
      $(".publication-figure-link").off("click.magnificPopup").magnificPopup({
        type: "image",
        image: { titleSrc: "title" },
        closeOnContentClick: false,
        autoFocusLast: true
      });
      $(".journal-photo-link").off("click.magnificPopup");
      $(".journal-grid").each(function () {
        $(this).magnificPopup({
          delegate: ".journal-photo-link",
          type: "image",
          gallery: { enabled: true, navigateByImgClick: true, preload: [0, 1] },
          image: { titleSrc: "title" },
          mainClass: "journal-lightbox",
          closeOnContentClick: false,
          autoFocusLast: true
        });
      });
    });
  }
}());
