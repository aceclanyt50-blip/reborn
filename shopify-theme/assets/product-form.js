/*
  REBORN. product page — real Shopify variant picking.

  Add to Cart adds the matched Shopify variant via /cart/add.js.
  Buy Now is Shopify's own native accelerated/dynamic checkout button
  ({{ form | payment_button }}, rendered server-side in main-product.liquid
  inside a real {% form 'product' %}) — this script only keeps that form's
  hidden `id` field in sync with the selected variant and shows/hides the
  button based on whether a valid, available variant is selected. It never
  builds its own checkout request or redirect.

  Unavailable size/colour combinations are disabled and cannot be added.
  Colour changes re-fetch the product page's own section (Section
  Rendering API: ?section_id=main) so the gallery/price shown always
  match Shopify's real variant data — no fabricated state.
*/
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var root = document.querySelector("[data-product-root]");
    if (!root) return;

    // Queried from `document`, not `root`: this script tag is a sibling of
    // [data-product-root] in main-product.liquid (same reason the sticky
    // add-to-cart lookup below is document-scoped too), not a descendant.
    var productScript = document.querySelector("[data-product-json]");
    if (!productScript) return;
    var product = JSON.parse(productScript.textContent);
    var colorIndex = parseInt(root.getAttribute("data-color-option-index"), 10) || null;
    var sizeIndex = parseInt(root.getAttribute("data-size-option-index"), 10) || null;
    var productUrl = product.url;

    var state = {
      color: root.querySelector("[data-color-swatches] .is-active")
        ? root.querySelector("[data-color-swatches] .is-active").getAttribute("data-color-value")
        : null,
      size: null,
    };

    var sizeError = root.querySelector("[data-size-error]");
    // Queried from `document`, not `root`: the sticky mobile add-to-cart bar
    // is a sibling of [data-product-root], not a descendant of it.
    var addButtons = document.querySelectorAll("[data-add-to-cart]");
    var formIdInput = root.querySelector("[data-product-form-id-input]");
    var buyNowWrap = root.querySelector("[data-buy-now-wrap]");
    var buyNowMessage = root.querySelector("[data-buy-now-message]");

    function optionValue(variant, index) {
      if (index === 1) return variant.option1;
      if (index === 2) return variant.option2;
      if (index === 3) return variant.option3;
      return null;
    }

    function findVariant(color, size) {
      return product.variants.filter(function (v) {
        var colorMatch = !colorIndex || optionValue(v, colorIndex) === color;
        var sizeMatch = !sizeIndex || optionValue(v, sizeIndex) === size;
        return colorMatch && sizeMatch;
      })[0];
    }

    function sizeAvailableForColor(size, color) {
      var v = findVariant(color, size);
      return !!(v && v.available);
    }

    function refreshSizeButtons() {
      root.querySelectorAll("[data-size-buttons] [data-size-value]").forEach(function (btn) {
        var val = btn.getAttribute("data-size-value");
        var available = sizeAvailableForColor(val, state.color);
        btn.disabled = !available;
        btn.classList.toggle("is-active", state.size === val);
      });
    }

    function updatePrice(variant) {
      var priceEls = [document.querySelector("[data-product-price]"), document.querySelector("[data-product-price-mobile]")];
      priceEls.forEach(function (el) {
        if (!el || !variant) return;
        if (variant.compare_at_price && variant.compare_at_price > variant.price) {
          el.innerHTML = "<s>" + formatMoney(variant.compare_at_price) + "</s><span class=\"on-sale\">" + formatMoney(variant.price) + "</span>";
        } else {
          el.textContent = formatMoney(variant.price);
        }
      });
    }

    function formatMoney(cents) {
      // Uses the shop's active currency formatting already present in the DOM
      // as a fallback template; Shopify's Ajax responses return pre-formatted
      // strings, but for locally computed variant swaps we do a simple format.
      return (window.Shopify && window.Shopify.formatMoney)
        ? window.Shopify.formatMoney(cents, window.Shopify.money_format)
        : "£" + (cents / 100).toFixed(2);
    }

    function setSelectedVariantId(id) {
      root.setAttribute("data-selected-variant-id", id);
      // This hidden input is what Shopify's own dynamic checkout button
      // (rendered via {{ form | payment_button }}) reads at click time —
      // keeping it in sync is the whole mechanism, no custom redirect needed.
      if (formIdInput) formIdInput.value = id;
    }

    // Shows Shopify's native Buy Now button only once a real, available
    // variant is fully selected; otherwise hides it and explains why,
    // exactly mirroring the Add to Cart validation instead of letting the
    // customer land on checkout for the wrong (or no) variant.
    function updateBuyNowVisibility(variant) {
      if (!buyNowWrap) return;
      var optionsComplete = (!colorIndex || state.color) && (!sizeIndex || state.size);
      var ready = !!(variant && variant.available && optionsComplete);

      buyNowWrap.hidden = !ready;

      if (buyNowMessage) {
        if (ready) {
          buyNowMessage.hidden = true;
        } else if (variant && !variant.available) {
          buyNowMessage.textContent = window.themeStrings.soldOut || "This variant is sold out.";
          buyNowMessage.hidden = false;
        } else if (!optionsComplete) {
          buyNowMessage.textContent = window.themeStrings.selectSize || "Please select a size.";
          buyNowMessage.hidden = false;
        } else {
          buyNowMessage.hidden = true;
        }
      }
    }

    function updateButtons() {
      var variant = findVariant(state.color, state.size);
      addButtons.forEach(function (b) { b.disabled = !variant || !variant.available; });
      if (variant) setSelectedVariantId(variant.id);
      updateBuyNowVisibility(variant);
    }

    function fetchColorSection(color) {
      var variant = findVariant(color, state.size) || findVariant(color, null);
      if (!variant) return;
      var url = productUrl + "?variant=" + variant.id + "&section_id=main";
      fetch(url)
        .then(function (r) { return r.text(); })
        .then(function (html) {
          var doc = new DOMParser().parseFromString(html, "text/html");
          var newDesktop = doc.querySelector("[data-gallery-desktop]");
          var newMobile = doc.querySelector("[data-gallery-mobile]");
          var curDesktop = root.querySelector("[data-gallery-desktop]");
          var curMobile = root.querySelector("[data-gallery-mobile]");
          if (newDesktop && curDesktop) curDesktop.innerHTML = newDesktop.innerHTML;
          if (newMobile && curMobile) curMobile.innerHTML = newMobile.innerHTML;
          initGallerySwipe();
          history.replaceState(null, "", url.replace("&section_id=main", ""));
        })
        .catch(function () {
          /* non-fatal: gallery just won't refresh for this colour */
        });
      updatePrice(variant);
      setSelectedVariantId(variant.id);
    }

    // colour swatches
    root.querySelectorAll("[data-color-swatches] [data-color-value]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.color = btn.getAttribute("data-color-value");
        root.querySelectorAll("[data-color-swatches] [data-color-value]").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        var label = root.querySelector("[data-selected-color]");
        if (label) label.textContent = state.color;
        refreshSizeButtons();
        updateButtons();
        fetchColorSection(state.color);
      });
    });

    // size buttons
    root.querySelectorAll("[data-size-buttons] [data-size-value]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.disabled) return;
        state.size = btn.getAttribute("data-size-value");
        root.querySelectorAll("[data-size-buttons] [data-size-value]").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        if (sizeError) sizeError.hidden = true;
        updateButtons();
      });
    });

    function requireSize() {
      if (sizeIndex && !state.size) {
        if (sizeError) sizeError.hidden = false;
        return false;
      }
      return true;
    }

    function currentVariantId() {
      return root.getAttribute("data-selected-variant-id");
    }

    addButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (!requireSize()) return;
        var id = currentVariantId();
        if (!id) return;
        btn.disabled = true;
        var original = btn.textContent;
        btn.textContent = window.themeStrings.adding || "Adding…";
        window.Cart.add(id, 1)
          .then(function () {
            btn.textContent = window.themeStrings.added || "Added to bag";
            window.Cart.open();
            setTimeout(function () {
              btn.textContent = original;
              btn.disabled = false;
            }, 1400);
          })
          .catch(function () {
            btn.textContent = original;
            btn.disabled = false;
          });
      });
    });

    // Buy Now is Shopify's own native dynamic checkout button — rendered
    // by {{ form | payment_button }} in main-product.liquid and shown/hidden
    // by updateBuyNowVisibility() above. There is nothing to wire up here:
    // Shopify's checkout SDK reads the form's `id` field directly at click
    // time and takes the customer straight to real Shopify checkout.

    // mobile gallery dots
    function initGallerySwipe() {
      var track = root.querySelector("[data-gallery-track]");
      var dots = root.querySelectorAll("[data-gallery-dots] button");
      if (!track || !dots.length) return;
      track.addEventListener("scroll", function () {
        var index = Math.round(track.scrollLeft / track.clientWidth);
        dots.forEach(function (d, i) { d.classList.toggle("is-active", i === index); });
      });
      dots.forEach(function (dot, i) {
        dot.addEventListener("click", function () {
          track.scrollTo({ left: i * track.clientWidth, behavior: "smooth" });
        });
      });
    }

    refreshSizeButtons();
    updateButtons();
    initGallerySwipe();
  });
})();
