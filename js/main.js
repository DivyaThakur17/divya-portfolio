(function () {
  "use strict";

  var data = window.PORTFOLIO_DATA || {};
  var toastTimer = null;
  var lastFocusedEl = null;

  /* ------------------------------------------------------------------------
     Toast Notification Helper
     ------------------------------------------------------------------------ */
  function showToast(message) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     Theme Toggle (Warm Paper Light / Charcoal Slate Dark)
     ------------------------------------------------------------------------ */
  var themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme") || "light";
      var next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("dt-theme", next);
      } catch (e) {}
      showToast(next === "dark" ? "Slate theme enabled" : "Paper theme enabled");
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  var mobileMenuBtn = document.getElementById("mobileMenuBtn");
  var mobileDrawer = document.getElementById("mobileDrawer");

  function setDrawerState(open) {
    if (!mobileMenuBtn || !mobileDrawer) return;
    mobileDrawer.classList.toggle("is-open", open);
    mobileMenuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", function () {
      var isOpen = mobileDrawer.classList.contains("is-open");
      setDrawerState(!isOpen);
    });

    mobileDrawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setDrawerState(false);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Active Navigation Section Tracking
     ------------------------------------------------------------------------ */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-desktop .nav-link"));
  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute("href");
      return id && id.charAt(0) === "#" ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var activeId = "#" + entry.target.id;
            navLinks.forEach(function (link) {
              link.classList.toggle("is-active", link.getAttribute("href") === activeId);
            });
          }
        });
      },
      { rootMargin: "-30% 0px -58% 0px", threshold: 0 }
    );
    sections.forEach(function (sec) {
      observer.observe(sec);
    });
  }

  /* ------------------------------------------------------------------------
     Copy-to-Clipboard (Email & Phone)
     ------------------------------------------------------------------------ */
  function copyText(value) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(
        function () {
          showToast("Copied: " + value);
        },
        function () {
          fallbackCopy(value);
        }
      );
    } else {
      fallbackCopy(value);
    }
  }

  function fallbackCopy(value) {
    var area = document.createElement("textarea");
    area.value = value;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      showToast("Copied: " + value);
    } catch (e) {
      showToast("Copy unavailable — please copy manually");
    }
    document.body.removeChild(area);
  }

  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var value = btn.getAttribute("data-copy");
      if (value) copyText(value);
    });
  });

  /* ------------------------------------------------------------------------
     Configurable Profile & Repository Links
     ------------------------------------------------------------------------ */
  var LINK_LABELS = {
    github: "GitHub profile",
    linkedin: "LinkedIn profile",
    nexusRepo: "Nexus Finance repository",
    kumbhRepo: "Kumbh Medical System repository"
  };

  function wireProfileLinks(root) {
    var links = data.links || {};
    (root || document).querySelectorAll("[data-profile-link]").forEach(function (anchor) {
      var key = anchor.getAttribute("data-profile-link");
      var url = links[key];
      if (url && typeof url === "string" && url.trim() !== "") {
        anchor.setAttribute("href", url.trim());
        anchor.setAttribute("target", "_blank");
        anchor.setAttribute("rel", "noopener noreferrer");
      } else {
        anchor.addEventListener("click", function (e) {
          e.preventDefault();
          var label = LINK_LABELS[key] || "External";
          showToast("Configure your " + label + " URL inside js/data.js");
        });
      }
    });
  }
  wireProfileLinks(document);

  /* ------------------------------------------------------------------------
     Project Technical Dossier Modal
     ------------------------------------------------------------------------ */
  var modal = document.getElementById("dossierModal");
  var modalKicker = document.getElementById("dossierKicker");
  var modalBody = document.getElementById("dossierBody");
  var modalClose = document.getElementById("dossierClose");

  function createEl(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === "string") el.textContent = text;
    return el;
  }

  function openDossier(projectId) {
    var project = data.projects && data.projects[projectId];
    if (!project || !modal || !modalBody) return;

    lastFocusedEl = document.activeElement;
    modalKicker.textContent = project.kicker;
    modalBody.innerHTML = "";

    var title = createEl("h3", "modal-title", project.title);
    title.id = "dossierTitle";
    modalBody.appendChild(title);

    modalBody.appendChild(createEl("p", "modal-summary", project.summary));

    // Spec Key-Value Grid
    var grid = createEl("div", "modal-grid");
    project.specs.forEach(function (item) {
      var box = createEl("div", "modal-kv");
      box.appendChild(createEl("span", "modal-kv-key", item.key));
      box.appendChild(createEl("span", "modal-kv-val", item.value));
      grid.appendChild(box);
    });
    modalBody.appendChild(grid);

    // Implemented Modules
    modalBody.appendChild(createEl("p", "modal-section-label", "Implemented Components"));
    var list = createEl("ul", "project-bullets");
    project.modules.forEach(function (bullet) {
      list.appendChild(createEl("li", "", bullet));
    });
    modalBody.appendChild(list);

    // Tech Stack
    modalBody.appendChild(createEl("p", "modal-section-label", "Technologies"));
    var tagsWrap = createEl("div", "tech-tags");
    project.stack.forEach(function (tech) {
      tagsWrap.appendChild(createEl("span", "tech-tag", tech));
    });
    modalBody.appendChild(tagsWrap);

    // Repository Action
    var actions = createEl("div", "project-actions");
    actions.style.marginTop = "22px";
    var repoBtn = createEl("a", "btn btn-secondary btn-sm", "GitHub Repository \u2197");
    repoBtn.setAttribute("href", "#contact");
    repoBtn.setAttribute("data-profile-link", project.repoKey);
    actions.appendChild(repoBtn);
    modalBody.appendChild(actions);

    wireProfileLinks(modalBody);

    modal.hidden = false;
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeDossier() {
    if (!modal || modal.hidden) return;
    modal.classList.remove("is-open");
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll("[data-open-dossier]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openDossier(btn.getAttribute("data-open-dossier"));
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeDossier);
  }
  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeDossier();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeDossier();
  });

  /* ------------------------------------------------------------------------
     Mailto Composer Form
     ------------------------------------------------------------------------ */
  var mailtoForm = document.getElementById("mailtoForm");
  if (mailtoForm) {
    mailtoForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("senderName").value.trim();
      var subject = document.getElementById("emailSubject").value.trim();
      var message = document.getElementById("emailMessage").value.trim();
      var targetEmail = data.email || "divyathakur69361@gmail.com";

      var body = "From: " + name + "\n\n" + message;
      var mailtoUrl =
        "mailto:" +
        encodeURIComponent(targetEmail) +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);

      showToast("Opening email client...");
      window.location.href = mailtoUrl;
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Progress Hairline & Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  var scrollProgress = document.getElementById("scrollProgress");
  var scrollTicking = false;

  function updateScrollProgress() {
    scrollTicking = false;
    if (!scrollProgress) return;
    var docEl = document.documentElement;
    var maxScroll = docEl.scrollHeight - window.innerHeight;
    var ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    scrollProgress.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
  }

  if (scrollProgress) {
    window.addEventListener(
      "scroll",
      function () {
        if (!scrollTicking) {
          scrollTicking = true;
          window.requestAnimationFrame(updateScrollProgress);
        }
      },
      { passive: true }
    );
    window.addEventListener("resize", updateScrollProgress, { passive: true });
    updateScrollProgress();
  }

  var revealGroups = [
    document.querySelectorAll(".section-header"),
    document.querySelectorAll(".project-panel"),
    document.querySelectorAll(".timeline-item"),
    document.querySelectorAll(".skill-row"),
    document.querySelectorAll(".credential-box"),
    document.querySelectorAll(".contact-grid > *")
  ];

  var revealTargets = [];
  revealGroups.forEach(function (group) {
    Array.prototype.forEach.call(group, function (el, idx) {
      var baseDir = idx % 2 === 0 ? "left" : "right";
      el.setAttribute("data-base-dir", baseDir);
      el.setAttribute("data-reveal", baseDir);
      el.style.setProperty("--reveal-delay", (idx % 2) * 80 + "ms");
      revealTargets.push(el);
    });
  });

  if (revealTargets.length) {
    document.documentElement.classList.add("reveal-ready");

    var revealTicking = false;
    function updateReveals() {
      revealTicking = false;
      var vh = window.innerHeight || document.documentElement.clientHeight || 800;
      var enterBottom = vh * 0.92;
      var enterTop = vh * 0.08;
      var exitBottom = vh * 0.99;
      var exitTop = vh * 0.01;

      revealTargets.forEach(function (target) {
        var rect = target.getBoundingClientRect();
        var baseDir = target.getAttribute("data-base-dir") || "left";
        var reverseDir = baseDir === "left" ? "right" : "left";

        if (rect.top < enterBottom && rect.bottom > enterTop) {
          target.classList.add("is-revealed");
        } else if (rect.top >= exitBottom) {
          target.classList.remove("is-revealed");
          target.setAttribute("data-reveal", baseDir);
        } else if (rect.bottom <= exitTop) {
          target.classList.remove("is-revealed");
          target.setAttribute("data-reveal", reverseDir);
        }
      });
    }

    function scheduleRevealCheck() {
      if (!revealTicking) {
        revealTicking = true;
        window.requestAnimationFrame(updateReveals);
      }
    }

    window.addEventListener("scroll", scheduleRevealCheck, { passive: true });
    window.addEventListener("resize", scheduleRevealCheck, { passive: true });

    // Run after initial paint so visible elements glide in smoothly rather than snapping
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(updateReveals);
    });
  }
})();
