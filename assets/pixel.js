// PBM - Facebook Pixel 4-Stage Funnel & Anti-Duplicate Purchase Tracking (V2.9.3)
(function () {
  window.PBM_Pixel = {
    initialized: false,
    checkoutFired: false,
    lastViewedSlug: "",

    init: function (pixelId) {
      if (!pixelId || pixelId === "YOUR_FACEBOOK_PIXEL_ID" || this.initialized) return;
      !(function (f, b, e, v, n, t, s) {
        if (f.fbq) return;
        n = f.fbq = function () {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
        t = b.createElement(e); t.async = !0; t.src = v;
        s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
      })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");

      window.fbq("init", pixelId);
      window.fbq("track", "PageView");
      this.initialized = true;
    },

    trackSelectZodiac: function (zodiac, source) {
      if (!window.fbq || !zodiac) return;
      window.fbq("trackCustom", "SelectZodiac", {
        zodiac: zodiac.name,
        slug: zodiac.slug,
        buddha: zodiac.buddha,
        source_page: source || "gate_popup"
      });
    },

    trackViewContent: function (zodiac) {
      if (!window.fbq || !zodiac) return;
      if (this.lastViewedSlug === zodiac.slug) return;
      this.lastViewedSlug = zodiac.slug;
      window.fbq("track", "ViewContent", {
        content_name: "PBM - Tuoi " + zodiac.name + " (" + zodiac.buddha + ")",
        content_ids: ["pbm-" + zodiac.slug],
        content_type: "product",
        value: PBM_CONFIG.PRICE,
        currency: "VND"
      });
    },

    trackInitiateCheckout: function (zodiac, orderValue, numItems) {
      if (!window.fbq || this.checkoutFired) return;
      this.checkoutFired = true;
      var val = Number(orderValue) || PBM_CONFIG.PRICE;
      var qty = Number(numItems) || 1;
      window.fbq("track", "InitiateCheckout", {
        content_name: "PBM - Tuoi " + (zodiac ? zodiac.name : ""),
        content_ids: ["pbm-" + (zodiac ? zodiac.slug : "all")],
        content_type: "product",
        value: val,
        currency: "VND",
        num_items: qty
      });
    },

    trackPurchaseOnce: function (phone, zodiac, orderValue, numItems) {
      if (!window.fbq) return false;
      var cleanPhone = (phone || "").replace(/\D/g, "");
      var slugPart = zodiac && zodiac.slug ? "_" + zodiac.slug : "";
      var dedupKey = "pbm_purchased_" + cleanPhone + slugPart;
      if (sessionStorage.getItem(dedupKey)) return false;

      var val = Number(orderValue) || PBM_CONFIG.PRICE;
      var qty = Number(numItems) || 1;
      var eventId = "PBM_" + Date.now() + "_" + cleanPhone.slice(-4);
      window.fbq(
        "track",
        "Purchase",
        {
          content_name: "Mat Phat Ban Menh Gau Dong - Tuoi " + (zodiac ? zodiac.name : ""),
          content_ids: ["pbm-" + (zodiac ? zodiac.slug : "all")],
          content_type: "product",
          value: val,
          currency: "VND",
          num_items: qty
        },
        { eventID: eventId }
      );
      sessionStorage.setItem(dedupKey, eventId);
      return true;
    }
  };
})();
