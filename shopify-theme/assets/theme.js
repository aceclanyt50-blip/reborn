/*
  REBORN. theme — global behaviour.
  Vanilla JS only, no framework, no animation library. Talks to Shopify's
  real Ajax Cart API (/cart/add.js, /cart/change.js) and the Section
  Rendering API (?sections=...) so the cart drawer always reflects
  Shopify's actual cart. No local storage cart, no custom checkout.
*/
(function () {
  "use strict";

  /* ---------------------------------------------------------------------
     Scroll-reveal — IntersectionObserver, respects prefers-reduced-motion.
     No-JS users already see full-opacity content (see theme.css .no-js).
  --------------------------------------------------------------------- */
  function initReveal() {
    var els = document.querySelectorAll("[data-reveal]");
    if (!els.length) return;

    els.forEach(function (el) {
      el.classList.add("reveal");
      if (el.hasAttribute("data-reveal-image")) el.classList.add("img-reveal");
      var delay = el.getAttribute("data-reveal-delay");
      if (delay) el.style.transitionDelay = delay + "ms";
    });

    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach(function (el) { observer.observe(el); });
  }

  /* ---------------------------------------------------------------------
     Mobile menu
  --------------------------------------------------------------------- */
  function initMobileMenu() {
    var menu = document.querySelector("[data-mobile-menu]");
    var scrim = document.querySelector("[data-mobile-menu-scrim]");
    if (!menu) return;
    var openers = document.querySelectorAll("[data-mobile-menu-open]");
    var closers = document.querySelectorAll("[data-mobile-menu-close]");

    function open() {
      menu.classList.add("is-open");
      menu.setAttribute("aria-hidden", "false");
      if (scrim) scrim.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }
    function close() {
      menu.classList.remove("is-open");
      menu.setAttribute("aria-hidden", "true");
      if (scrim) scrim.classList.remove("is-open");
      document.body.style.overflow = "";
    }

    openers.forEach(function (b) { b.addEventListener("click", open); });
    closers.forEach(function (b) { b.addEventListener("click", close); });
    if (scrim) scrim.addEventListener("click", close);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }

  /* ---------------------------------------------------------------------
     Search overlay — Shopify Predictive Search API (/search/suggest.json)
  --------------------------------------------------------------------- */
  function initSearch() {
    var overlay = document.querySelector("[data-search-overlay]");
    if (!overlay) return;
    var input = overlay.querySelector("[data-search-input]");
    var list = overlay.querySelector("[data-search-results-list]");
    var empty = overlay.querySelector("[data-search-empty]");
    var openers = document.querySelectorAll("[data-search-open]");
    var closers = overlay.querySelectorAll("[data-search-close]");
    var debounceTimer;

    function open() {
      overlay.classList.add("is-open");
      overlay.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      setTimeout(function () { input.focus(); }, 50);
    }
    function close() {
      overlay.classList.remove("is-open");
      overlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    function renderResults(products) {
      list.innerHTML = "";
      if (!products.length) {
        if (input.value.trim()) {
          empty.hidden = false;
          empty.textContent = window.themeStrings.searchNoResults.replace("%TERMS%", input.value.trim());
        } else {
          empty.hidden = true;
        }
        return;
      }
      empty.hidden = true;
      products.forEach(function (p) {
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = p.url;
        a.innerHTML =
          '<div><p style="font-size:11px;letter-spacing:.12em;text-transform:uppercase;">' +
          p.title +
          '</p></div><span style="font-size:11px;color:var(--muted);">' +
          (p.price || "") +
          "</span>";
        li.appendChild(a);
        list.appendChild(li);
      });
    }

    input.addEventListener("input", function () {
      clearTimeout(debounceTimer);
      var q = input.value.trim();
      if (!q) {
        renderResults([]);
        return;
      }
      debounceTimer = setTimeout(function () {
        fetch("/search/suggest.json?q=" + encodeURIComponent(q) + "&resources[type]=product&resources[limit]=10&resources[options][unavailable_products]=last")
          .then(function (r) { return r.json(); })
          .then(function (data) {
            var products = (data.resources && data.resources.results && data.resources.results.products) || [];
            renderResults(products);
          })
          .catch(function () { renderResults([]); });
      }, 250);
    });

    openers.forEach(function (b) { b.addEventListener("click", open); });
    closers.forEach(function (b) { b.addEventListener("click", close); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && overlay.classList.contains("is-open")) close();
    });
  }

  /* ---------------------------------------------------------------------
     Cart — real Shopify Ajax Cart API + Section Rendering API
  --------------------------------------------------------------------- */
  var Cart = (function () {
    var drawer = document.getElementById("CartDrawer");
    var scrim = document.querySelector("[data-cart-scrim]");

    function sectionsToFetch() {
      var sections = ["cart-drawer"];
      if (document.querySelector("[data-cart-page]")) sections.push("main-cart");
      return sections.join(",");
    }

    function open() {
      if (!drawer) return;
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      if (scrim) scrim.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }
    function close() {
      if (!drawer) return;
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      if (scrim) scrim.classList.remove("is-open");
      document.body.style.overflow = "";
    }

    function updateDom(sections) {
      if (sections["cart-drawer"]) {
        var temp = document.createElement("div");
        temp.innerHTML = sections["cart-drawer"];
        var newDrawer = temp.querySelector("#CartDrawer");
        var newScrim = temp.querySelector("[data-cart-scrim]");
        if (newDrawer && drawer) {
          var wasOpen = drawer.classList.contains("is-open");
          drawer.replaceWith(newDrawer);
          drawer = newDrawer;
          if (wasOpen) drawer.classList.add("is-open");
          drawer.setAttribute("aria-hidden", wasOpen ? "false" : "true");
        }
        if (newScrim && scrim) scrim.replaceWith(newScrim), (scrim = newScrim);
        bindDrawerEvents();
      }
      if (sections["main-cart"]) {
        var cartPage = document.getElementById("MainCart");
        if (cartPage) {
          var t2 = document.createElement("div");
          t2.innerHTML = sections["main-cart"];
          var newCartPage = t2.querySelector("#MainCart");
          if (newCartPage) cartPage.replaceWith(newCartPage);
        }
      }
      updateCartCount();
      document.dispatchEvent(new CustomEvent("cart:updated"));
    }

    function updateCartCount() {
      fetch("/cart.js")
        .then(function (r) { return r.json(); })
        .then(function (cart) {
          document.querySelectorAll("[data-cart-count]").forEach(function (el) {
            if (cart.item_count > 0) {
              el.textContent = cart.item_count > 9 ? "9+" : cart.item_count;
              el.hidden = false;
            } else {
              el.remove();
            }
          });
        });
    }

    function request(url, body) {
      return fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(body),
      })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (data.sections) updateDom(data.sections);
          return data;
        });
    }

    function add(variantId, quantity) {
      return request("/cart/add.js", {
        items: [{ id: variantId, quantity: quantity || 1 }],
        sections: sectionsToFetch(),
      });
    }

    function changeLine(line, quantity) {
      return request("/cart/change.js", { line: line, quantity: quantity, sections: sectionsToFetch() });
    }

    function bindDrawerEvents() {
      if (!drawer) return;
      drawer.querySelectorAll("[data-cart-close]").forEach(function (b) {
        b.addEventListener("click", close);
      });
      drawer.querySelectorAll("[data-cart-line]").forEach(bindLineEvents);
    }

    function bindLineEvents(lineEl) {
      var line = parseInt(lineEl.getAttribute("data-line"), 10);
      var qtyValue = lineEl.querySelector("[data-qty-value]");
      var decrease = lineEl.querySelector("[data-qty-decrease]");
      var increase = lineEl.querySelector("[data-qty-increase]");
      var remove = lineEl.querySelector("[data-cart-remove]");

      if (decrease) {
        decrease.addEventListener("click", function () {
          var qty = parseInt(qtyValue.textContent, 10) - 1;
          changeLine(line, Math.max(0, qty));
        });
      }
      if (increase) {
        increase.addEventListener("click", function () {
          var qty = parseInt(qtyValue.textContent, 10) + 1;
          changeLine(line, qty);
        });
      }
      if (remove) {
        remove.addEventListener("click", function () { changeLine(line, 0); });
      }
    }

    function init() {
      var openers = document.querySelectorAll("[data-cart-open]");
      openers.forEach(function (b) { b.addEventListener("click", open); });
      if (scrim) scrim.addEventListener("click", close);
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && drawer && drawer.classList.contains("is-open")) close();
      });
      bindDrawerEvents();

      // full cart page quantity/remove controls (server-rendered, same data attributes)
      document.querySelectorAll("#MainCart [data-cart-line]").forEach(bindLineEvents);
      document.addEventListener("cart:updated", function () {
        document.querySelectorAll("#MainCart [data-cart-line]").forEach(bindLineEvents);
      });
    }

    return { init: init, open: open, close: close, add: add, changeLine: changeLine };
  })();

  /* ---------------------------------------------------------------------
     Quick add — product cards (grid + collection). Uses embedded variant
     JSON rendered by snippets/product-card.liquid.
  --------------------------------------------------------------------- */
  function initQuickAdd() {
    document.querySelectorAll("[data-product-card]").forEach(function (card) {
      var quickadd = card.querySelector("[data-quickadd]");
      var swatches = card.querySelectorAll("[data-card-swatch]");
      var variantsScript = card.querySelector("[data-card-variants]");
      var imagesScript = card.querySelector("[data-card-images]");
      var variants = variantsScript ? JSON.parse(variantsScript.textContent) : [];
      var imageMap = imagesScript ? JSON.parse(imagesScript.textContent).byVariantId : {};
      var frontImg = card.querySelector("[data-card-image-front]");
      var swatchColors = Array.prototype.map.call(swatches, function (s) {
        return s.getAttribute("data-color-value") || s.getAttribute("aria-label");
      });
      var activeColor = swatchColors[0] || null;

      function variantsForColor(color) {
        if (!color) return variants;
        return variants.filter(function (v) {
          return [v.option1, v.option2, v.option3].indexOf(color) !== -1;
        });
      }

      function renderSizes() {
        if (!quickadd) return;
        var sizesEl = quickadd.querySelector("[data-quickadd-sizes]");
        if (!sizesEl) return;
        sizesEl.innerHTML = "";
        variantsForColor(activeColor).forEach(function (v) {
          var sizeLabel = [v.option1, v.option2, v.option3].filter(function (o) {
            return o && o !== activeColor;
          })[0] || v.title;
          var btn = document.createElement("button");
          btn.type = "button";
          btn.textContent = sizeLabel;
          if (!v.available) btn.disabled = true;
          btn.addEventListener("click", function () {
            if (!v.available) return;
            Cart.add(v.id, 1).then(function () {
              quickadd.classList.remove("is-open");
              var added = card.querySelector("[data-quickadd-added]");
              if (added) {
                added.hidden = false;
                setTimeout(function () { added.hidden = true; }, 1600);
              }
            });
          });
          sizesEl.appendChild(btn);
        });
      }

      if (quickadd) {
        var openBtn = quickadd.querySelector("[data-quickadd-open]");
        if (openBtn) {
          openBtn.addEventListener("click", function () {
            renderSizes();
            quickadd.classList.add("is-open");
          });
        }
      }

      swatches.forEach(function (swatch, i) {
        swatch.addEventListener("click", function (e) {
          e.preventDefault();
          activeColor = swatchColors[i];

          swatches.forEach(function (s) {
            var isThis = s === swatch;
            s.classList.toggle("is-active", isThis);
            s.setAttribute("aria-pressed", isThis ? "true" : "false");
          });

          // Prefer this colourway's real variant image; if none is set for
          // any matching variant, leave the current image exactly as-is
          // rather than inventing or blanking it.
          var candidates = variantsForColor(activeColor);
          var withImage = candidates.filter(function (v) { return imageMap[v.id]; })[0];
          if (withImage && frontImg && "src" in frontImg) {
            // Clear srcset/sizes first — browsers prioritise srcset over src
            // for responsive selection, so a stale srcset would silently
            // keep showing the old colourway's image.
            frontImg.removeAttribute("srcset");
            frontImg.removeAttribute("sizes");
            frontImg.src = imageMap[withImage.id];
          }

          if (quickadd && quickadd.classList.contains("is-open")) renderSizes();
        });
      });
    });
  }

  /* ---------------------------------------------------------------------
     Size guide modal (global — triggered from product page)
  --------------------------------------------------------------------- */
  function initSizeGuide() {
    var modal = document.querySelector("[data-size-guide-modal]");
    var scrim = document.querySelector("[data-size-guide-scrim]");
    if (!modal) return;
    var openers = document.querySelectorAll("[data-size-guide-open]");
    var closers = modal.querySelectorAll("[data-size-guide-close]");

    function open() {
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      if (scrim) scrim.classList.add("is-open");
    }
    function close() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      if (scrim) scrim.classList.remove("is-open");
    }
    openers.forEach(function (b) { b.addEventListener("click", open); });
    closers.forEach(function (b) { b.addEventListener("click", close); });
    if (scrim) scrim.addEventListener("click", close);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }

  /* ---------------------------------------------------------------------
     Accordions (product page)
  --------------------------------------------------------------------- */
  function initAccordions() {
    document.querySelectorAll("[data-accordion]").forEach(function (item) {
      var trigger = item.querySelector("[data-accordion-trigger]");
      if (!trigger) return;
      trigger.addEventListener("click", function () {
        item.classList.toggle("is-open");
      });
    });
  }

  window.Cart = Cart;
  window.themeStrings = window.themeStrings || { searchNoResults: 'No pieces match "%TERMS%".' };

  document.addEventListener("DOMContentLoaded", function () {
    initReveal();
    initMobileMenu();
    initSearch();
    Cart.init();
    initQuickAdd();
    initSizeGuide();
    initAccordions();
  });
})();
