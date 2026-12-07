/**
 * ads.js — Featured Ads / الإعلانات المميزة
 *
 * لتعديل الإعلانات: عدّل المصفوفة ADS بالأسفل فقط.
 * To edit the ads: modify the ADS array below only.
 *
 * كل إعلان يحتاج: category (واحد من: ai | software | apps | games)،
 * و title/description بلغتين (en/ar)، ورابط url، ونص أيقونة مختصر icon.
 * Each ad needs: category (ai | software | apps | games),
 * title/description in both languages (en/ar), a url, and a short icon text.
 */
(function () {
    "use strict";

    const ADS = [
        {
            category: "ai",
            icon: "AI",
            url: "https://huggingface.co/ISLAM-PO/MasryGPT-Chat-1.5B",
            title: { en: "MasryGPT-Chat-1.5B", ar: "MasryGPT-Chat-1.5B" },
            description: {
                en: "Egyptian-Arabic chat model (1.5B) trained for dialect understanding.",
                ar: "نموذج محادثة مصري عربي (1.5B) مدرّب على فهم اللهجات والبيانات العربية."
            }
        },
        {
            category: "ai",
            icon: "B3",
            url: "https://github.com/aslamalkarywk7/blender-mcp",
            title: { en: "Blender MCP", ar: "Blender MCP" },
            description: {
                en: "Control Blender with AI agents through MCP for 3D character design.",
                ar: "تحكم في Blender بواسطة وكلاء ذكاء اصطناعي عبر MCP لتصميم شخصيات ثلاثية الأبعاد."
            }
        },
        {
            category: "software",
            icon: "TQ",
            url: "https://github.com/aslamalkarywk7/TurboQuant",
            title: { en: "TurboQuant", ar: "TurboQuant" },
            description: {
                en: "Lossless compression for every file type, with a verified round-trip web console.",
                ar: "ضغط ملفات بدون فقدان لأي نوع ملف، مع وحدة تحكم ويب تتحقق من سلامة الفك والضغط."
            }
        },
        {
            category: "software",
            icon: "OD",
            url: "https://github.com/aslamalkarywk7/opsdesk",
            title: { en: "OpsDesk", ar: "OpsDesk" },
            description: {
                en: "Business-management SaaS: Next.js 14, Prisma, role-based access and audit logs.",
                ar: "منصة إدارة أعمال SaaS بـ Next.js 14 وPrisma، بصلاحيات حسب الدور وسجل تدقيق."
            }
        },
        {
            category: "software",
            icon: "YQ",
            url: "https://github.com/aslamalkarywk7/yaqout-langar",
            title: { en: "Yakout", ar: "Yakout" },
            description: {
                en: "A fully Arabized Lua interpreter with Arabic keywords and variable names.",
                ar: "مفسّر Lua معرّب بالكامل بكلمات مفتاحية ومتغيرات عربية ومكتبة قياسية معرّبة."
            }
        },
        {
            category: "apps",
            icon: "S",
            url: "https://github.com/aslamalkarywk7/souqna",
            title: { en: "Souqna", ar: "سوقنا" },
            description: {
                en: "Bilingual e-commerce app (AR/EN): cart, coupons, checkout, orders and admin dashboard.",
                ar: "تطبيق تجارة إلكترونية ثنائي اللغة: سلة وكوبونات ودفع وطلبات ولوحة إدارة."
            }
        },
        {
            category: "apps",
            icon: "M",
            url: "https://github.com/aslamalkarywk7/maktabi-store",
            title: { en: "Maktabi Store", ar: "مكتبتي" },
            description: {
                en: "Bilingual bookstore app with a live Open Library catalog and PayPal checkout.",
                ar: "تطبيق متجر كتب ثنائي اللغة بكتالوج حي من Open Library ودفع عبر PayPal."
            }
        },
        {
            category: "games",
            icon: "W",
            url: "https://github.com/aslamalkarywk7/Wardian-Conservatory-3D-Glass-Terrarium",
            title: { en: "Wardian Conservatory", ar: "Wardian Conservatory" },
            description: {
                en: "An interactive 3D glass terrarium experience in the browser.",
                ar: "تجربة تفاعلية ثلاثية الأبعاد لحاوية زجاجية داخل المتصفح."
            }
        }
    ];

    const grid = document.getElementById("ads-grid");
    if (!grid) return;

    let activeFilter = "all";

    function currentLang() {
        if (window.portfolioI18n && window.portfolioI18n.lang) return window.portfolioI18n.lang;
        return document.documentElement.lang === "ar" ? "ar" : "en";
    }

    function t(key, fallback) {
        if (window.portfolioI18n && typeof window.portfolioI18n.t === "function") {
            const v = window.portfolioI18n.t(key);
            if (v) return v;
        }
        return fallback;
    }

    function escapeHtml(s) {
        return String(s)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function pick(obj, lang) {
        if (!obj) return "";
        return obj[lang] || obj.en || obj.ar || "";
    }

    function render() {
        const lang = currentLang();
        const badge = t("ads.badge", lang === "ar" ? "إعلان" : "Ad");
        const cta = t("ads.cta", lang === "ar" ? "زيارة" : "Visit");
        const catNames = {
            ai: t("ads.ai", "AI Tools"),
            software: t("ads.software", "Software"),
            apps: t("ads.apps", "Apps"),
            games: t("ads.games", "Games")
        };

        const visible = ADS.filter(function (ad) {
            return activeFilter === "all" || ad.category === activeFilter;
        });

        grid.innerHTML = visible.map(function (ad) {
            const title = escapeHtml(pick(ad.title, lang));
            const desc = escapeHtml(pick(ad.description, lang));
            const icon = escapeHtml(ad.icon || "•");
            const url = escapeHtml(ad.url || "#");
            const catLabel = escapeHtml(catNames[ad.category] || ad.category);
            return (
                '<article class="ad-card ad-card--' + escapeHtml(ad.category) + '">' +
                    '<div class="ad-card__top">' +
                        '<span class="ad-card__icon" aria-hidden="true">' + icon + "</span>" +
                        '<span class="ad-card__badge">' + escapeHtml(badge) + "</span>" +
                    "</div>" +
                    '<h3 class="ad-card__title">' + title + "</h3>" +
                    '<p class="ad-card__desc">' + desc + "</p>" +
                    '<div class="ad-card__footer">' +
                        '<span class="ad-card__cat"><span class="project-card__lang-dot" aria-hidden="true"></span>' + catLabel + "</span>" +
                        '<a class="ad-card__link" href="' + url + '" target="_blank" rel="noopener noreferrer sponsored">' + escapeHtml(cta) + "</a>" +
                    "</div>" +
                "</article>"
            );
        }).join("");
    }

    document.querySelectorAll("[data-ad-filter]").forEach(function (btn) {
        btn.addEventListener("click", function () {
            activeFilter = btn.getAttribute("data-ad-filter") || "all";
            document.querySelectorAll("[data-ad-filter]").forEach(function (b) {
                b.setAttribute("aria-pressed", b === btn ? "true" : "false");
            });
            render();
        });
    });

    document.addEventListener("portfolio:langchange", render);
    render();
})();
