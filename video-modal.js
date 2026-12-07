(function () {
    "use strict";

    const triggers = document.querySelectorAll("[data-video-open]");
    const modal = document.getElementById("video-modal");
    if (!triggers.length || !modal) return;

    const player = document.getElementById("video-modal-player");
    const closeBtn = modal.querySelector(".video-modal__close");
    let lastFocused = null;

    /* Language-aware intro video: the Arabic UI plays the Arabic montage
       (web-optimised 720p + Arabic WebVTT captions); the English UI keeps
       the original English intro. Switched via the portfolio:langchange
       event dispatched by i18n.js, and re-checked on open. */
    const VIDEO_SOURCES = {
        en: { src: "video/islam-intro-en.mp4", poster: "video/islam-intro-en-poster.jpg" },
        ar: { src: "video/islam-intro-ar.mp4", poster: "video/islam-intro-ar-poster.jpg" },
    };
    let videoLang = null;

    function setArabicTrack(enabled) {
        let track = player.querySelector('track[data-ar-captions]');
        if (enabled && !track) {
            track = document.createElement("track");
            track.kind = "subtitles";
            track.srclang = "ar";
            track.label = "العربية";
            track.src = "video/islam-intro-ar.vtt";
            track.setAttribute("data-ar-captions", "");
            player.appendChild(track);
        } else if (!enabled && track) {
            track.remove();
        }
    }

    function applyVideoLanguage(lang) {
        const next = lang === "ar" ? "ar" : "en";
        if (next === videoLang) return;
        videoLang = next;

        const wasPlaying = !player.paused && !player.ended;
        const wasTime = player.currentTime || 0;

        setArabicTrack(next === "ar");
        player.setAttribute("src", VIDEO_SOURCES[next].src);
        player.poster = VIDEO_SOURCES[next].poster;
        player.load();

        if (wasPlaying) {
            const restore = function () {
                player.removeEventListener("loadedmetadata", restore);
                try {
                    player.currentTime = Math.min(wasTime, player.duration || wasTime);
                } catch (e) { /* metadata not ready — stay at 0 */ }
                const p = player.play();
                if (p && typeof p.catch === "function") p.catch(function () {});
            };
            player.addEventListener("loadedmetadata", restore);
        }
    }

    function currentUiLang() {
        if (window.portfolioI18n && window.portfolioI18n.lang) return window.portfolioI18n.lang;
        return document.documentElement.lang || "en";
    }

    document.addEventListener("portfolio:langchange", function (e) {
        applyVideoLanguage(e.detail && e.detail.lang);
    });
    applyVideoLanguage(currentUiLang());

    function openModal() {
        applyVideoLanguage(currentUiLang());
        lastFocused = document.activeElement;
        modal.hidden = false;
        document.body.style.overflow = "hidden";
        const p = player.play();
        if (p && typeof p.catch === "function") p.catch(function () {});
        if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
        if (modal.hidden) return;
        player.pause();
        modal.hidden = true;
        document.body.style.overflow = "";
        if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    }

    triggers.forEach(function (trigger) {
        trigger.addEventListener("click", openModal);
    });
    modal.querySelectorAll("[data-video-close]").forEach(function (el) {
        el.addEventListener("click", closeModal);
    });
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeModal();
    });
})();
