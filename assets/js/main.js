/* ==========================================================================
   Main JS — Vanilla ES6+ replacement for jQuery + plugins
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     Greedy Navigation (Priority+ pattern — legacy non-research pages)
     ------------------------------------------------------------------ */
  function initGreedyNav() {
    var nav = document.querySelector('.greedy-nav');
    if (!nav) return;

    var btn = nav.querySelector('.greedy-nav__toggle');
    var visibleList = nav.querySelector('.visible-links');
    var hiddenList = nav.querySelector('.hidden-links');
    var langMenu = nav.querySelector('.masthead__lang-menu');
    if (!btn || !visibleList || !hiddenList) return;
    var breaks = [];

    function width(el) {
      return Math.ceil(el.getBoundingClientRect().width);
    }

    function normalizePath(pathname) {
      return pathname.replace(/index\.html$/, '').replace(/\/+$/, '') || '/';
    }

    function initSamePageAnchorNav() {
      var currentPath = normalizePath(window.location.pathname);
      var links = nav.querySelectorAll('a[href*="#"]');

      links.forEach(function (link) {
        var href = link.getAttribute('href');
        if (!href) return;

        var url;
        try {
          url = new URL(href, window.location.href);
        } catch (e) {
          return;
        }

        if (!url.hash) return;
        if (url.origin !== window.location.origin) return;
        if (normalizePath(url.pathname) !== currentPath) return;

        var targetId = decodeURIComponent(url.hash.slice(1));
        var target = document.getElementById(targetId);
        if (!target) return;

        link.setAttribute('target', '_self');
        link.addEventListener('click', function (e) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          window.history.replaceState(null, '', '#' + targetId);
          hiddenList.classList.add('hidden');
          btn.classList.remove('close');
        });
      });
    }

    function updateNav() {
      var langToggle = langMenu ? langMenu.querySelector('.lang-menu__trigger') : null;
      var langMenuWidth = langMenu
        ? Math.max(width(langMenu), langToggle ? width(langToggle) : 0) + 18
        : 0;
      var availableSpace = btn.classList.contains('hidden')
        ? width(nav) - langMenuWidth
        : width(nav) - width(btn) - langMenuWidth - 30;

      if (width(visibleList) > availableSpace) {
        var lastVisibleItem = visibleList.lastElementChild;
        if (!lastVisibleItem) return;
        breaks.push(width(visibleList));
        hiddenList.prepend(lastVisibleItem);
        if (btn.classList.contains('hidden')) {
          btn.classList.remove('hidden');
        }
      } else {
        while (breaks.length > 0 && availableSpace > breaks[breaks.length - 1]) {
          var firstHiddenItem = hiddenList.firstElementChild;
          if (!firstHiddenItem) break;
          visibleList.append(firstHiddenItem);
          breaks.pop();
        }
        if (breaks.length < 1) {
          btn.classList.add('hidden');
          hiddenList.classList.add('hidden');
        }
      }

      btn.setAttribute('count', breaks.length);

      if (width(visibleList) > availableSpace && visibleList.children.length > 0) {
        updateNav();
      }
    }

    btn.classList.add('hidden');
    window.addEventListener('resize', updateNav);

    btn.addEventListener('click', function () {
      hiddenList.classList.toggle('hidden');
      btn.classList.toggle('close');
    });

    hiddenList.addEventListener('click', function (e) {
      if (e.target && e.target.closest('a')) {
        hiddenList.classList.add('hidden');
        btn.classList.remove('close');
      }
    });

    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target)) {
        hiddenList.classList.add('hidden');
        btn.classList.remove('close');
      }
    });

    initSamePageAnchorNav();
    updateNav();
  }

  /* ------------------------------------------------------------------
     Research Directory Header, ScrollSpy & Smart Sticky Sidebar
     ------------------------------------------------------------------ */
  function initResearchNav() {
    var head = document.querySelector('.research-header');
    if (!head) return;

    var root = document.documentElement;
    var isHome = document.body.matches('.profile-page') && !!document.getElementById('about-me');
    var nav = head.querySelector('nav');
    var targets = isHome && nav
      ? Array.prototype.slice.call(nav.querySelectorAll('a[data-section]')).map(function (a) {
          var id = a.getAttribute('data-section');
          return { a: a, id: id, el: document.getElementById(id) };
        }).filter(function (t) { return !!t.el; })
      : [];
    var otherLang = head.querySelector('.lang-menu__option[href]');
    var altBase = otherLang ? otherLang.getAttribute('href').split('#')[0] : null;
    var side = isHome ? document.querySelector('#main > .sidebar') : null;
    var resources = isHome ? document.getElementById('resources') : null;

    var headerHeight = 0;
    var frame = 0;
    var previousId = null;
    var userScrolled = false;

    window.addEventListener('wheel', function () { userScrolled = true; }, { passive: true, once: true });
    window.addEventListener('touchmove', function () { userScrolled = true; }, { passive: true, once: true });

    function sync() {
      frame = 0;
      if (!targets.length) return;

      var rows = targets.map(function (t) {
        return { a: t.a, id: t.id, el: t.el, top: t.el.getBoundingClientRect().top };
      });
      var line = headerHeight + 20;
      var passed = rows.filter(function (t) { return t.top <= line; });
      var chosen = passed.length ? passed[passed.length - 1] : rows[0];
      var atBottom = window.scrollY + window.innerHeight >= root.scrollHeight - 2;
      var atResources = resources && resources.getBoundingClientRect().top <= line;

      if (atBottom) {
        var pinned = rows.find(function (t) {
          return '#' + t.id === window.location.hash && t.top >= headerHeight - 1 && t.top < window.innerHeight;
        });
        chosen = pinned || rows[rows.length - 1];
      }

      var activeId = (atResources || (atBottom && resources && window.location.hash === '#resources'))
        ? 'resources'
        : chosen.id;

      if (activeId === previousId) return;
      previousId = activeId;

      targets.forEach(function (t) {
        if (t.id === activeId) {
          t.a.setAttribute('aria-current', 'location');
        } else {
          t.a.removeAttribute('aria-current');
        }
      });

      if (otherLang && altBase) {
        otherLang.setAttribute('href', altBase + (activeId === 'about-me' ? '' : '#' + activeId));
      }
    }

    function queue() {
      if (!frame) {
        frame = window.requestAnimationFrame(sync);
      }
    }

    function measure() {
      var rectH = Math.ceil(head.getBoundingClientRect().height);
      head.classList.toggle('too-tall', rectH > window.innerHeight / 3);
      headerHeight = window.getComputedStyle(head).position === 'sticky' ? rectH : 0;
      root.style.setProperty('--rh-height', headerHeight + 'px');

      if (side) {
        var fitsDesktop = window.matchMedia('(min-width: 925px)').matches &&
          side.getBoundingClientRect().height + headerHeight + 40 <= window.innerHeight;
        side.classList.toggle('fits', fitsDesktop);
      }
      queue();
    }

    if ('ResizeObserver' in window) {
      var ro = new ResizeObserver(measure);
      [head, side, document.querySelector('#main')].forEach(function (node) {
        if (node) ro.observe(node);
      });
    }

    window.addEventListener('resize', measure);
    window.addEventListener('pageshow', measure);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        measure();
        if (!userScrolled && window.location.hash) {
          var hashId = decodeURIComponent(window.location.hash.slice(1));
          var targetEl = hashId ? document.getElementById(hashId) : null;
          if (targetEl && headerHeight > 0 && targetEl.getBoundingClientRect().top < headerHeight) {
            targetEl.scrollIntoView({ block: 'start', behavior: 'instant' });
          }
        }
      });
    }

    if (targets.length) {
      window.addEventListener('scroll', queue, { passive: true });
      window.addEventListener('hashchange', queue);
      window.addEventListener('popstate', queue);
      document.addEventListener('toggle', measure, true);
    }

    measure();
  }

  /* ------------------------------------------------------------------
     Language dropdown
     ------------------------------------------------------------------ */
  function initLanguageMenu() {
    var menu = document.querySelector('[data-lang-menu]');
    if (!menu) return;

    var trigger = menu.querySelector('.lang-menu__trigger');
    var panel = menu.querySelector('.lang-menu__panel');
    if (!trigger || !panel) return;

    var closeTimer = null;

    function getItems() {
      return Array.prototype.slice.call(panel.querySelectorAll('.lang-menu__option[href]'));
    }

    function isOpen() {
      return menu.classList.contains('is-open');
    }

    function focusItem(position) {
      var items = getItems();
      if (!items.length) return;

      if (position === 'last') {
        items[items.length - 1].focus();
        return;
      }

      items[0].focus();
    }

    function openMenu(focusTarget) {
      if (closeTimer) {
        window.clearTimeout(closeTimer);
        closeTimer = null;
      }

      panel.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');

      window.requestAnimationFrame(function () {
        menu.classList.add('is-open');
        if (focusTarget) {
          focusItem(focusTarget);
        }
      });
    }

    function closeMenu(returnFocus) {
      if (!isOpen() && panel.hidden) return;

      menu.classList.remove('is-open');
      trigger.setAttribute('aria-expanded', 'false');

      if (closeTimer) {
        window.clearTimeout(closeTimer);
      }

      closeTimer = window.setTimeout(function () {
        if (!menu.classList.contains('is-open')) {
          panel.hidden = true;
        }
        closeTimer = null;
      }, 220);

      if (returnFocus) {
        trigger.focus();
      }
    }

    function moveFocus(step) {
      var items = getItems();
      if (!items.length) return;

      if (!isOpen()) {
        openMenu(step > 0 ? 'first' : 'last');
        return;
      }

      var currentIndex = items.indexOf(document.activeElement);
      var nextIndex = currentIndex === -1
        ? (step > 0 ? 0 : items.length - 1)
        : (currentIndex + step + items.length) % items.length;

      items[nextIndex].focus();
    }

    trigger.addEventListener('click', function () {
      if (isOpen()) {
        closeMenu(false);
      } else {
        openMenu();
      }
    });

    trigger.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        moveFocus(1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        moveFocus(-1);
      } else if (e.key === 'Escape') {
        closeMenu(false);
      }
    });

    panel.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        moveFocus(1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        moveFocus(-1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        focusItem('first');
      } else if (e.key === 'End') {
        e.preventDefault();
        focusItem('last');
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu(true);
      }
    });

    panel.addEventListener('click', function (e) {
      if (e.target && e.target.closest('a')) {
        closeMenu(false);
      }
    });

    document.addEventListener('click', function (e) {
      if (!menu.contains(e.target)) {
        closeMenu(false);
      }
    });

    window.addEventListener('resize', function () {
      closeMenu(false);
    });
  }

  /* ------------------------------------------------------------------
     Author URLs dropdown (legacy mobile fallback)
     ------------------------------------------------------------------ */
  function initAuthorDropdown() {
    var btn = document.querySelector('.author__urls-wrapper button');
    if (!btn) return;

    btn.addEventListener('click', function () {
      var urls = document.querySelector('.author__urls');
      if (!urls) return;
      var isHidden = urls.hidden || urls.style.display === 'none' || !urls.style.display;
      urls.hidden = !isHidden;
      urls.setAttribute('aria-hidden', String(!isHidden));
      urls.style.display = isHidden ? 'block' : 'none';
      urls.style.visibility = isHidden ? 'visible' : 'hidden';
      urls.style.opacity = isHidden ? '1' : '0';
      urls.style.pointerEvents = isHidden ? '' : 'none';
      btn.classList.toggle('open');
    });
  }

  /* ------------------------------------------------------------------
     Sticky sidebar visibility (legacy responsive fallback)
     ------------------------------------------------------------------ */
  function initStickySidebar() {
    var urls = document.querySelector('.author__urls');
    if (!urls) return;
    var mediaQuery = window.matchMedia('(min-width: 925px)');

    function update() {
      var isDesktop = mediaQuery.matches;
      if (isDesktop) {
        urls.hidden = false;
        urls.setAttribute('aria-hidden', 'false');
        urls.style.display = 'block';
        urls.style.visibility = 'visible';
        urls.style.opacity = '1';
        urls.style.pointerEvents = '';
        urls.style.maxHeight = '';
        urls.style.overflow = '';
      } else {
        urls.hidden = true;
        urls.setAttribute('aria-hidden', 'true');
        urls.style.display = 'none';
        urls.style.visibility = 'hidden';
        urls.style.opacity = '0';
        urls.style.pointerEvents = 'none';
        urls.style.maxHeight = '0';
        urls.style.overflow = 'hidden';
      }
    }

    window.addEventListener('resize', update);
    window.addEventListener('pageshow', update);
    window.addEventListener('orientationchange', update);
    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', update);
    } else if (typeof mediaQuery.addListener === 'function') {
      mediaQuery.addListener(update);
    }
    update();
  }

  /* ------------------------------------------------------------------
     Lightbox using <dialog> (accessible keyboard + focus restore)
     ------------------------------------------------------------------ */
  function initLightbox() {
    var imageLinks = document.querySelectorAll(
      'a[href$=".jpg"], a[href$=".jpeg"], a[href$=".JPG"], a[href$=".png"], a[href$=".gif"], a[href$=".webp"]'
    );
    var figureButtons = document.querySelectorAll('.paper-figure-btn');
    var barePaperImages = document.querySelectorAll('.paper-box-image img:not(.paper-figure-btn img)');
    if (!imageLinks.length && !figureButtons.length && !barePaperImages.length) return;

    var isZh = (document.documentElement.lang || '').toLowerCase().indexOf('zh') === 0;
    var closeLabel = isZh ? '关闭放大图' : 'Close';

    var dialog = document.createElement('dialog');
    dialog.className = 'lightbox-dialog';
    dialog.innerHTML =
      '<div class="lightbox-backdrop"></div>' +
      '<img class="lightbox-img" src="" alt="">' +
      '<button class="lightbox-close" type="button" aria-label="' + closeLabel + '">&times;</button>';
    document.body.appendChild(dialog);

    var img = dialog.querySelector('.lightbox-img');
    var closeBtn = dialog.querySelector('.lightbox-close');
    var backdrop = dialog.querySelector('.lightbox-backdrop');
    var closingTimer = null;
    var isClosing = false;
    var lastTrigger = null;

    function openLightbox(src, alt, triggerEl) {
      if (closingTimer) {
        clearTimeout(closingTimer);
        closingTimer = null;
      }
      isClosing = false;
      lastTrigger = triggerEl || document.activeElement;
      dialog.classList.remove('is-closing');
      img.src = src;
      img.alt = alt || '';
      dialog.showModal();
      closeBtn.focus();
    }

    function closeLightbox() {
      if (!dialog.open || isClosing) return;
      isClosing = true;
      dialog.classList.add('is-closing');
      closingTimer = window.setTimeout(function () {
        dialog.close();
        dialog.classList.remove('is-closing');
        isClosing = false;
        closingTimer = null;
        if (lastTrigger && typeof lastTrigger.focus === 'function') {
          lastTrigger.focus();
        }
      }, 220);
    }

    imageLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        openLightbox(link.href, link.title, link);
      });
    });

    figureButtons.forEach(function (button) {
      var paperImg = button.querySelector('img');
      if (!paperImg) return;
      button.addEventListener('click', function (e) {
        e.stopPropagation();
        openLightbox(paperImg.currentSrc || paperImg.src, paperImg.alt, button);
      });
    });

    barePaperImages.forEach(function (paperImg) {
      paperImg.style.cursor = 'zoom-in';
      paperImg.addEventListener('click', function (e) {
        e.stopPropagation();
        openLightbox(paperImg.currentSrc || paperImg.src, paperImg.alt, paperImg);
      });
    });

    closeBtn.addEventListener('click', closeLightbox);
    backdrop.addEventListener('click', closeLightbox);
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) closeLightbox();
    });
    dialog.addEventListener('cancel', function (e) {
      e.preventDefault();
      closeLightbox();
    });
    dialog.addEventListener('close', function () {
      img.src = '';
      img.alt = '';
    });
  }

  function initPage() {
    initGreedyNav();
    initResearchNav();
    initLanguageMenu();
    initAuthorDropdown();
    initStickySidebar();
    initLightbox();
  }

  /* ------------------------------------------------------------------
     Init when DOM is ready
     ------------------------------------------------------------------ */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPage, { once: true });
  } else {
    initPage();
  }
})();
