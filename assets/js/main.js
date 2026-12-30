(function () {
  // Light / Dark theme toggle
  var toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      var root = document.documentElement;
      root.classList.add('theme-transition');
      var isDark = root.getAttribute('data-theme') === 'dark';
      if (isDark) {
        root.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
      } else {
        root.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
      }
      window.setTimeout(function () {
        root.classList.remove('theme-transition');
      }, 320);
    });
  }

  // Mobile menu toggle
  var navToggler = document.getElementById('nav-toggler');
  var navMenu = document.getElementById('navbar-right');
  if (navToggler && navMenu) {
    navToggler.addEventListener('click', function () {
      var isOpen = navMenu.classList.toggle('open');
      navToggler.classList.toggle('open', isOpen);
      navToggler.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('open');
        navToggler.classList.remove('open');
        navToggler.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Reading progress bar
  var progress = document.getElementById('progress');
  if (progress) {
    function updateProgress() {
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var scrolled = window.scrollY || document.documentElement.scrollTop;
      progress.max = docHeight > 0 ? docHeight : 1;
      progress.value = docHeight > 0 ? Math.min(scrolled, docHeight) : 0;
    }
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    updateProgress();
  }

  // BibTeX drawers
  document.querySelectorAll('.bibtex-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (!panel) return;
      var isOpen = panel.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });

  // Copy BibTeX to clipboard
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var codeEl = document.getElementById(btn.getAttribute('data-copy-target'));
      if (!codeEl) return;
      var text = codeEl.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          btn.textContent = 'Copied!';
          window.setTimeout(function () { btn.textContent = 'Copy'; }, 1600);
        });
      }
    });
  });
})();
