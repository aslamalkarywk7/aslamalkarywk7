/**
 * ad-platform.js — Advertising platform integration (Google AdSense)
 *
 * لتفعيل الإعلانات الحقيقية (Google AdSense):
 * 1) أنشئ حسابًا في https://adsense.google.com واربط موقعك وانتظر القبول.
 * 2) الصق معرّف الناشر هنا بدل القيمة الفارغة: "ca-pub-XXXXXXXXXXXXXXXX"
 * 3) (اختياري) أنشئ وحدات إعلانية من لوحة AdSense والصق أرقامها هنا:
 *    leaderboard / inArticle — واتركها فارغة لاستخدام الإعلانات التلقائية (Auto Ads).
 * 4) أضف ملف ads.txt في جذر الريبو بسطر:
 *    google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f94581378813f072
 *    (استبدل X بـ رقم الناشر نفسه من غير ca-)
 *
 * To enable real ads (Google AdSense):
 * 1) Create an account at https://adsense.google.com, link your site, and wait for approval.
 * 2) Paste your publisher ID here instead of the empty value: "ca-pub-XXXXXXXXXXXXXXXX"
 * 3) (Optional) Create ad units in the AdSense dashboard and paste their slot IDs
 *    for leaderboard / inArticle — leave empty to rely on Auto Ads only.
 * 4) Add an ads.txt file at the repo root with the line:
 *    google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f94581378813f072
 *    (replace X with the same publisher number, without ca-)
 *
 * إذا كان المعرّف فارغًا، لا يتم تحميل أي سكربت إعلاني والخانات تبقى مخفية تمامًا.
 * If the publisher ID is empty, no ad script is loaded and all slots stay hidden.
 */
(function () {
    "use strict";

    const AD_CONFIG = {
        adsenseClient: "",
        adsenseSlots: {
            leaderboard: "",
            inArticle: "",
        },
    };

    function isValidClient(id) {
        return /^ca-pub-\d{10,}$/.test(id || "");
    }

    function loadAdSense(client) {
        if (document.querySelector("script[data-adsense-loader]")) return;
        const script = document.createElement("script");
        script.async = true;
        script.crossOrigin = "anonymous";
        script.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + encodeURIComponent(client);
        script.setAttribute("data-adsense-loader", "");
        document.head.appendChild(script);
    }

    function activateSlots() {
        const client = AD_CONFIG.adsenseClient;
        if (!isValidClient(client)) return;

        loadAdSense(client);

        document.querySelectorAll(".ad-slot[data-ad-slot-key]").forEach(function (slotEl) {
            const key = slotEl.getAttribute("data-ad-slot-key");
            const slotId = (AD_CONFIG.adsenseSlots && AD_CONFIG.adsenseSlots[key]) || "";
            if (!slotId) return;

            slotEl.classList.add("is-enabled");
            const unit = slotEl.querySelector(".ad-slot__unit");
            if (!unit || unit.querySelector("ins.adsbygoogle")) return;

            const ins = document.createElement("ins");
            ins.className = "adsbygoogle";
            ins.style.display = "block";
            ins.setAttribute("data-ad-client", client);
            ins.setAttribute("data-ad-slot", slotId);
            ins.setAttribute("data-ad-format", "auto");
            ins.setAttribute("data-full-width-responsive", "true");
            unit.appendChild(ins);

            try {
                (window.adsbygoogle = window.adsbygoogle || []).push({});
            } catch (e) { /* AdSense loads async; the push queue above is the standard pattern. */ }
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", activateSlots);
    } else {
        activateSlots();
    }
})();
