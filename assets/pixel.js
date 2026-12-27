// PBM - Facebook Pixel 4-Stage Funnel & Anti-Duplicate Purchase Tracking
(function () {
  window.PBM_Pixel = {
    initialized: false,
    checkoutFired: false,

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

    trackViewContent: function (zodiac) {
      if (!window.fbq || !zodiac) return;
      window.fbq("track", "ViewContent", {
        content_name: "PBM - Tuoi " + zodiac.name + " (" + zodiac.buddha + ")",
        content_ids: ["pbm-" + zodiac.slug],
        content_type: "product",
        value: PBM_CONFIG.PRICE,
        currency: "VND"
      });
    },

    trackInitiateCheckout: function (zodiac) {
      if (!window.fbq || this.checkoutFired) return;
      this.checkoutFired = true;
      window.fbq("track", "InitiateCheckout", {
        content_name: "PBM - Tuoi " + (zodiac ? zodiac.name : ""),
        value: PBM_CONFIG.PRICE,
        currency: "VND",
        num_items: 1
      });
    },

    trackPurchaseOnce: function (phone, zodiac) {
      if (!window.fbq) return false;
      var cleanPhone = (phone || "").replace(/\D/g, "");
      var dedupKey = "pbm_purchased_" + cleanPhone;
      // Chống đếm trùng Purchase nếu khách bấm gửi lại cùng SĐT trong phiên
      if (sessionStorage.getItem(dedupKey)) {
        return false;
      }
      var eventId = "PBM_" + Date.now() + "_" + cleanPhone.slice(-4);
      window.fbq(
        "track",
        "Purchase",
        {
          content_name: "Mat Phat Ban Menh Gau Dong - Tuoi " + (zodiac ? zodiac.name : ""),
          content_ids: ["pbm-" + (zodiac ? zodiac.slug : "all")],
          content_type: "product",
          value: PBM_CONFIG.PRICE,
          currency: "VND",
          num_items: 1
        },
        { eventID: eventId }
      );
      sessionStorage.setItem(dedupKey, eventId);
      return true;
    }
  };
})();
