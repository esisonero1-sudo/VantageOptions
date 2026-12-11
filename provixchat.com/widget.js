(function() {
    "use strict";

    var script = document.currentScript || Array.from(document.getElementsByTagName("script")).reverse().find(function(item) {
        return /\/widget\.js(?:\?|$)/.test(item.src || "");
    });
    if (!script) return;

    var widgetId = script.getAttribute("data-widget-id") || script.getAttribute("data");
    if (!widgetId || !/^[A-Z0-9]{10,16}$/i.test(widgetId)) return;

    window.__provixchatWidgetInstances = window.__provixchatWidgetInstances || Object.create(null);
    if (window.__provixchatWidgetInstances[widgetId]) return;
    window.__provixchatWidgetInstances[widgetId] = true;

    var widgetVersion = "2026.07.25";
    var baseUrl = new URL(script.src).origin;
    var apiUrl = baseUrl + "/widget-api/" + encodeURIComponent(widgetId);
    var visitorKey = "provia-visitor-" + widgetId;
    var conversationKey = "provia-conversation-" + widgetId;
    var profileKey = "provia-profile-" + widgetId;
    var landingKey = "provia-landing-" + widgetId;
    var previousPageKey = "provia-previous-page-" + widgetId;
    var lastPageKey = "provia-last-page-" + widgetId;
    var proactiveCooldownKey = "provia-proactive-cooldown-" + widgetId;
    var visitSeenKey = "provia-visit-seen-" + widgetId;
    var soundKey = "provia-sound-enabled-" + widgetId;
    var notificationsKey = "provia-notifications-enabled-" + widgetId;
    var defaultAccentColor = "#2f80ff";
    var pageStartedAt = Date.now();
    var bootstrapAttempts = 0;
    var bootstrapTimer = null;
    var isReturningVisitor = Boolean(readStorage(visitSeenKey));
    writeStorage(visitSeenKey, "1");

    function readStorage(key) {
        try {
            return localStorage.getItem(key);
        } catch (error) {
            return null;
        }
    }

    function writeStorage(key, value) {
        try {
            localStorage.setItem(key, value);
        } catch (error) {}
    }

    function readProfile() {
        try {
            var value = JSON.parse(readStorage(profileKey) || "{}");
            return {
                name: typeof value.name === "string" ? value.name : "",
                email: typeof value.email === "string" ? value.email : "",
                phone: typeof value.phone === "string" ? value.phone : "",
            };
        } catch (error) {
            return {
                name: "",
                email: "",
                phone: ""
            };
        }
    }

    function writeProfile(profile) {
        writeStorage(profileKey, JSON.stringify({
            name: profile.name || "",
            email: profile.email || "",
            phone: profile.phone || "",
        }));
    }

    function currentUrl() {
        return window.location.href;
    }

    if (!readStorage(landingKey)) writeStorage(landingKey, currentUrl());
    if (!readStorage(lastPageKey)) writeStorage(lastPageKey, currentUrl());

    function syncPageChange() {
        var lastPage = readStorage(lastPageKey);
        var nowPage = currentUrl();
        if (lastPage && lastPage !== nowPage) writeStorage(previousPageKey, lastPage);
        writeStorage(lastPageKey, nowPage);
    }

    function utmPayload() {
        var params = new URLSearchParams(window.location.search);
        var keys = ["source", "medium", "campaign", "term", "content"];
        return keys.reduce(function(carry, key) {
            var value = params.get("utm_" + key);
            if (value) carry[key] = value;
            return carry;
        }, {});
    }

    function trackingPayload() {
        syncPageChange();
        return {
            page_url: currentUrl(),
            page_title: document.title || "",
            referrer: document.referrer || "",
            landing_page: readStorage(landingKey) || currentUrl(),
            previous_page_url: readStorage(previousPageKey) || document.referrer || "",
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "",
            language: navigator.language || "",
            session_duration: Math.max(0, Math.round((Date.now() - pageStartedAt) / 1000)),
            returning_visitor: isReturningVisitor ? "1" : "0",
            utm: utmPayload(),
        };
    }

    function uuid() {
        if (globalThis.crypto ? .randomUUID) return globalThis.crypto.randomUUID();
        var bytes = new Uint8Array(16);
        if (globalThis.crypto ? .getRandomValues) globalThis.crypto.getRandomValues(bytes);
        else
            for (var i = 0; i < 16; i++) bytes[i] = Math.floor(Math.random() * 256);
        bytes[6] = (bytes[6] & 15) | 64;
        bytes[8] = (bytes[8] & 63) | 128;
        var hex = Array.from(bytes, function(byte) {
            return byte.toString(16).padStart(2, "0");
        }).join("");
        return [hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20)].join("-");
    }

    var sessionId = readStorage(visitorKey) || uuid();
    writeStorage(visitorKey, sessionId);
    var nudgeStorageKey = "provia-welcome-nudge-" + widgetId + "-" + sessionId;
    var nudgeCookieKey = "provia_nudge_" + widgetId.toLowerCase();
    var replyPreviewStorageKey = "provia-reply-preview-" + widgetId + "-" + sessionId;

    var state = {
        view: "home",
        conversationId: Number(readStorage(conversationKey)) || null,
        lastMessageId: 0,
        polling: null,
        pollInFlight: false,
        emptyPolls: 0,
        readSyncPending: false,
        unreadCount: 0,
        latestUnreadAgentMessage: null,
        typingTimer: null,
        config: null,
        detailsComplete: false,
        profile: readProfile(),
        attachment: null,
        pendingMessages: {},
        activeSends: 0,
        pingToken: "",
        visitorPingTimer: null,
        visitorPingInFlight: false,
        proactiveOpened: [],
        realtime: null,
        realtimeSocket: null,
        realtimeChannel: "",
        realtimeSubscribed: false,
        replyTo: null,
        conversationStatus: null,
        csatRating: 0,
        typingActive: false,
        lastTypingSentAt: 0,
        lastSoundAt: 0,
        soundContext: null,
        soundEnabled: readStorage(soundKey) !== "0",
        notificationsEnabled: readStorage(notificationsKey) === "1",
        aiAutoReply: false,
        bootstrapDegraded: false,
    };

    // Keep diagnostics local and privacy-safe. These are intentionally bounded
    // and contain no visitor content, URLs, identifiers, or API payloads.
    function recordDiagnostic(event, detail) {
        try {
            var diagnostics = window.__provixchatWidgetDiagnostics = window.__provixchatWidgetDiagnostics || [];
            diagnostics.push({
                event: event,
                detail: detail || {},
                at: Date.now()
            });
            if (diagnostics.length > 20) diagnostics.splice(0, diagnostics.length - 20);
        } catch (error) {}
    }

    var host = document.createElement("div");
    host.id = "provia-widget";
    document.body.appendChild(host);
    var root = host.attachShadow({
        mode: "open"
    });

    root.innerHTML = [
        "<style>",
        ":host{all:initial;font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif;color:#172033;visibility:hidden}:host(.ready){visibility:visible}",
        ":host{color-scheme:light}*{box-sizing:border-box}.launcher{position:fixed;z-index:2147483000;bottom:calc(34px + env(safe-area-inset-bottom,0px));width:58px;height:58px;display:grid;place-items:center;border:0;border-radius:50%;background:var(--provia-accent,#2f80ff);color:#fff;cursor:pointer;box-shadow:0 14px 38px rgba(15,23,42,.3)}.launcher svg{width:27px;height:27px}",
        ".welcome-nudge{position:fixed;z-index:2147482998;bottom:calc(34px + env(safe-area-inset-bottom,0px));display:none;width:max-content;max-width:min(280px,calc(100vw - 112px));min-height:58px;padding:12px 38px 12px 16px;border:1px solid #e2e8f0;border-top:3px solid var(--provia-accent,#2f80ff);border-radius:12px;background:#fff;color:#172033;box-shadow:0 16px 42px rgba(15,23,42,.18);font-size:13px;line-height:1.35}.welcome-nudge.show{display:block}.welcome-nudge.right{right:98px}.welcome-nudge.left{left:98px}.welcome-nudge:after{content:'';position:absolute;bottom:19px;width:14px;height:14px;background:#fff;transform:rotate(45deg)}.welcome-nudge.right:after{right:-8px;border-top:1px solid #e2e8f0;border-right:1px solid #e2e8f0}.welcome-nudge.left:after{left:-8px;border-bottom:1px solid #e2e8f0;border-left:1px solid #e2e8f0}.welcome-nudge strong{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:15px;font-weight:800}.welcome-nudge span{display:block;margin-top:3px;color:#64748b}.welcome-nudge-close{position:absolute;top:7px;right:7px;z-index:2;display:grid;width:22px;height:22px;place-items:center;border:0;border-radius:50%;background:#111827;color:#fff;font:700 14px/1 system-ui;cursor:pointer}",
        ".launcher-unread{position:absolute;right:-5px;top:-5px;display:none;min-width:22px;height:22px;align-items:center;justify-content:center;padding:0 6px;border:2px solid #fff;border-radius:999px;background:#ef4444;color:#fff;font-size:11px;font-weight:900;line-height:1;box-shadow:0 5px 14px rgba(15,23,42,.2)}.launcher-unread.show{display:flex}.reply-nudge{position:fixed;z-index:2147482998;bottom:calc(34px + env(safe-area-inset-bottom,0px));display:none;width:260px;max-width:calc(100vw - 112px);min-height:58px;padding:12px 15px;border:1px solid #dbe3ee;border-radius:12px;background:#fff;color:#172033;box-shadow:0 16px 42px rgba(15,23,42,.2);font:inherit;text-align:left;cursor:pointer}.reply-nudge.show{display:block}.reply-nudge.right{right:98px}.reply-nudge.left{left:98px}.reply-nudge:after{content:'';position:absolute;bottom:19px;width:14px;height:14px;background:#fff;transform:rotate(45deg)}.reply-nudge.right:after{right:-8px;border-top:1px solid #dbe3ee;border-right:1px solid #dbe3ee}.reply-nudge.left:after{left:-8px;border-bottom:1px solid #dbe3ee;border-left:1px solid #dbe3ee}.reply-nudge strong{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px;font-weight:850}.reply-nudge span{display:-webkit-box;overflow:hidden;margin-top:4px;color:#64748b;font-size:12px;line-height:1.4;-webkit-box-orient:vertical;-webkit-line-clamp:2}",
        ".right{right:28px}.left{left:28px}.panel{position:fixed;z-index:2147482999;bottom:calc(108px + env(safe-area-inset-bottom,0px));width:376px;max-width:calc(100vw - 32px);height:590px;max-height:calc(100dvh - 142px);display:none;flex-direction:column;overflow:hidden;border:1px solid #e5eaf1;border-radius:22px;background:#fff;box-shadow:0 28px 80px rgba(15,23,42,.28)}.panel.open{display:flex}.launcher-icon{grid-area:1/1;transition:opacity .18s ease,transform .22s ease}.launcher-close{opacity:0;transform:rotate(-90deg) scale(.65)}.launcher.open .launcher-chat{opacity:0;transform:rotate(90deg) scale(.65)}.launcher.open .launcher-close{opacity:1;transform:rotate(0) scale(1)}",
        ".widget-view{display:none;min-height:0;flex:1}.widget-view.active{display:flex}.widget-chat-view{position:relative;flex-direction:column}.widget-home-view,.widget-channels-view{flex-direction:column;overflow-y:auto;background:#f4f7fb}.home-hero{position:relative;padding:22px 20px 20px;background:var(--provia-accent,#2f80ff);color:#fff}.home-brand-row{display:flex;align-items:center;justify-content:space-between;gap:12px}.home-brand{display:flex;min-width:0;align-items:center;gap:11px}.home-avatar{display:grid;width:42px;height:42px;flex:0 0 42px;place-items:center;overflow:hidden;border:1px solid rgba(255,255,255,.68);border-radius:50%;background:#fff;color:var(--provia-accent,#2f80ff);font-size:13px;font-weight:900}.home-avatar img{width:100%;height:100%;padding:3px;object-fit:contain}.home-brand strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:15px}.home-hero h2{margin:25px 0 0;font-size:23px;line-height:1.15}.home-hero p{margin:8px 0 0;font-size:14px;line-height:1.5;opacity:.92}.home-content{display:grid;gap:10px;padding:14px}.home-card,.channel-card{display:flex;align-items:center;justify-content:space-between;gap:12px;border:1px solid #e5eaf1;border-radius:14px;background:#fff;padding:15px 16px;color:#172033;text-decoration:none;box-shadow:0 8px 22px rgba(15,23,42,.05)}.home-card strong,.channel-card strong{display:block;font-size:14px}.home-card span,.channel-card span{display:block;margin-top:4px;color:#68778c;font-size:12px;line-height:1.4}.home-card svg,.channel-card svg{width:21px;flex:none;color:var(--provia-accent,#2f80ff)}.widget-nav{display:grid;grid-template-columns:repeat(var(--widget-nav-count,2),1fr);flex:none;border-top:1px solid #e5eaf1;background:#fff}.widget-nav button{display:grid;place-items:center;gap:3px;border:0;background:#fff;padding:10px 6px;color:#68778c;font:inherit;font-size:10px;font-weight:800;cursor:pointer}.widget-nav button.active{color:var(--provia-accent,#2f80ff)}.widget-nav svg{width:20px;height:20px}.widget-nav button[hidden]{display:none}",
        ".header{position:relative;display:flex;align-items:center;justify-content:space-between;gap:14px;padding:18px 20px;color:#fff}.support-brand{display:flex;min-width:0;align-items:center;gap:11px}.support-avatar{display:grid;width:38px;height:38px;flex:0 0 auto;overflow:hidden;place-items:center;border-radius:50%;background:rgba(255,255,255,.18);color:#fff;font-size:13px;font-weight:900;box-shadow:inset 0 0 0 1px rgba(255,255,255,.18)}.support-avatar.has-logo{border:1px solid rgba(255,255,255,.72);background:#fff;padding:3px;box-shadow:0 4px 12px rgba(15,23,42,.14)}.support-avatar img{display:block;width:100%;height:100%;max-width:100%;max-height:100%;border-radius:50%;background:#fff;object-fit:contain;object-position:center}.support-copy{min-width:0}.title-row{display:flex;min-width:0;align-items:center;gap:6px}.title{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:16px;font-weight:800}.verified{display:inline-flex;width:18px;height:18px;flex:0 0 18px;align-items:center;justify-content:center;border:1px solid rgba(255,255,255,.9);border-radius:50%;background:#fff;color:var(--provia-accent,#2f80ff);box-shadow:0 2px 7px rgba(15,23,42,.18);overflow:visible}.verified svg{display:block;width:12px;height:12px;overflow:visible}.status{margin-top:3px;font-size:12px;opacity:.88}.options{display:grid;place-items:center;width:38px;height:38px;border:0;border-radius:50%;background:rgba(255,255,255,.14);color:#fff;cursor:pointer}.options svg{width:20px}.options-menu{position:absolute;right:14px;top:62px;z-index:6;display:none;width:230px;overflow:hidden;border:1px solid rgba(226,232,240,.9);border-radius:14px;background:#fff;color:#172033;box-shadow:0 18px 42px rgba(15,23,42,.22)}.options-menu.open{display:block}.option-row{display:flex;width:100%;align-items:center;justify-content:space-between;gap:12px;border:0;background:#fff;padding:13px 14px;color:#172033;font:inherit;font-size:13px;font-weight:800;text-align:left;cursor:pointer}.option-row:hover{background:#f8fafc}.option-row small{display:block;margin-top:2px;color:#64748b;font-size:11px;font-weight:600}.option-state{flex:none;color:var(--provia-accent,#2f80ff);font-size:12px;font-weight:900}",
        ".messages{min-height:0;flex:1;overflow-y:auto;padding:18px;background:#f4f7fb;scroll-behavior:smooth}.messages,.details{scrollbar-width:thin;scrollbar-color:var(--provia-accent,#2f80ff) rgba(148,163,184,.12)}.messages::-webkit-scrollbar,.details::-webkit-scrollbar{width:5px;height:5px}.messages::-webkit-scrollbar-track,.details::-webkit-scrollbar-track{background:rgba(148,163,184,.1);border-radius:999px}.messages::-webkit-scrollbar-thumb,.details::-webkit-scrollbar-thumb{background:var(--provia-accent,#2f80ff);border-radius:999px}.messages::-webkit-scrollbar-thumb:hover,.details::-webkit-scrollbar-thumb:hover{filter:brightness(.9)}.scroll-latest{position:absolute;right:18px;bottom:104px;z-index:4;display:grid;width:36px;height:36px;place-items:center;border:1px solid #dbe3ee;border-radius:999px;background:#fff;color:#64748b;box-shadow:0 12px 26px rgba(15,23,42,.16);cursor:pointer;opacity:0;pointer-events:none;transform:translateY(8px);transition:opacity .18s ease,transform .18s ease,color .15s ease,background .15s ease}.scroll-latest.show{opacity:1;pointer-events:auto;transform:translateY(0)}.scroll-latest:hover{background:#f8fafc;color:var(--provia-accent,#2f80ff)}.scroll-latest svg{width:22px;height:22px}.welcome{margin-bottom:16px;padding:13px 15px;border:1px solid #e5eaf1;border-radius:16px;background:#fff;color:#506077;font-size:13px;line-height:1.5}.message{display:flex;align-items:flex-end;gap:6px;margin:10px 0}.message.agent{justify-content:flex-start}.message.visitor{justify-content:flex-end}.message-wrap{max-width:80%}.bubble{padding:11px 14px;border-radius:18px;font-size:14px;line-height:1.45;white-space:pre-wrap;word-break:break-word}.bubble a{color:inherit;font-weight:700;text-decoration:underline;text-underline-offset:2px}.knowledge-media{display:block;overflow:hidden;margin-top:8px;border:1px solid #dbe3ee;border-radius:12px;background:#fff;text-decoration:none!important}.knowledge-media img{display:block;width:100%;max-height:180px;object-fit:cover}.knowledge-media span{display:block;padding:8px 10px;color:#475569;font-size:11px}.agent .bubble{border-bottom-left-radius:6px;background:#fff;color:#253149;box-shadow:0 2px 10px rgba(15,23,42,.06)}.visitor .bubble{border-bottom-right-radius:6px;color:#fff}.time{display:block;margin-top:5px;color:#8793a5;font-size:10px}.visitor .time{text-align:right}.message-retry{border:0;background:transparent;padding:0;color:#dc2626;font:inherit;font-weight:800;cursor:pointer}.message-retry:hover{text-decoration:underline}.attachment{display:flex;align-items:center;gap:7px;margin-top:8px;color:inherit;font-size:12px;font-weight:700;text-decoration:underline}.attachment svg{width:17px;height:17px;flex:none}.reply-action{display:grid;width:26px;height:26px;place-items:center;border:1px solid #dbe3ee;border-radius:999px;background:#fff;color:#64748b;cursor:pointer;opacity:0;transition:opacity .15s ease,color .15s ease,background .15s ease}.message:hover .reply-action,.reply-action:focus{opacity:1}.reply-action:hover{color:var(--provia-accent,#2f80ff);background:#f8fafc}.reply-action svg{width:15px;height:15px}.reply-quote{margin-bottom:7px;padding:7px 9px;border-left:2px solid currentColor;border-radius:10px;background:rgba(255,255,255,.16);font-size:11px;line-height:1.35;opacity:.9}.agent .reply-quote{background:#eef5ff;color:#385982}.reply-quote strong{display:block;margin-bottom:2px;font-size:10px}",
        ".reply-action{transform:translateY(-6px)}.agent .reply-quote{border-color:#cbd5e1;background:#f1f5f9;color:#475569}.visitor .reply-quote{border-color:rgba(255,255,255,.72);background:rgba(255,255,255,.16);color:rgba(255,255,255,.92)}",
        ".details{margin:8px 0 18px;padding:18px;border:1px solid #dfe6ef;border-top:3px solid var(--provia-accent,#2f80ff);border-radius:16px;background:#fff;box-shadow:0 8px 24px rgba(15,23,42,.08)}.details h3{margin:0 0 6px;font-size:15px}.details p{margin:0 0 14px;color:#68778c;font-size:12px;line-height:1.5}.field{width:100%;margin-top:10px;padding:12px 2px;border:0;border-bottom:1px solid #cbd4df;background:transparent;color:#172033;font:inherit;outline:none}.field:focus{border-color:var(--provia-accent,#2f80ff)}.details-submit{width:100%;margin-top:16px;padding:11px;border:0;border-radius:11px;color:#fff;font-weight:800;cursor:pointer}.details-error{min-height:16px;margin-top:8px;color:#dc2626;font-size:11px}",
        ".typing{height:22px;padding:3px 18px;background:#f4f7fb;color:#76859a;font-size:11px}.composer{position:relative;border-top:1px solid #e5eaf1;background:#fff}.reply-preview{display:none;margin:10px 14px 0;align-items:flex-start;justify-content:space-between;gap:10px;border-left:2px solid var(--provia-accent,#2f80ff);border-radius:10px;background:#f8fafc;padding:8px 10px;color:#334155}.reply-preview.show{display:flex}.reply-preview strong{display:block;font-size:11px}.reply-preview span{display:block;margin-top:2px;max-width:250px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11px;color:#64748b}.reply-preview button{border:0;background:transparent;color:#64748b;cursor:pointer;font-size:18px;line-height:1}.selected-file{display:none;margin:10px 14px 0;padding:8px 10px;border-radius:10px;background:#eef5ff;color:#31527c;font-size:11px}.selected-file.show{display:flex;align-items:center;justify-content:space-between}.remove-file{border:0;background:transparent;color:#dc2626;cursor:pointer}.csat{display:none;margin:10px 14px 0;border:1px solid #dbe3ee;border-radius:13px;background:#f8fafc;padding:10px}.csat.show{display:block}.csat p{margin:0 0 7px;color:#334155;font-size:12px;font-weight:800}.csat-stars{display:flex;gap:4px}.csat-star{border:0;background:transparent;color:#cbd5e1;cursor:pointer;font-size:24px;line-height:1}.csat-star.active{color:#f59e0b}.csat-feedback{margin-top:8px;width:100%;resize:vertical;border:1px solid #dbe3ee;border-radius:9px;padding:8px;color:#172033;font:inherit;font-size:12px}.csat-submit{margin-top:8px;border:0;border-radius:9px;background:var(--provia-accent,#2f80ff);color:#fff;padding:8px 10px;font-size:12px;font-weight:800;cursor:pointer}.form{display:flex;align-items:flex-end;gap:8px;padding:12px}.input{min-height:42px;max-height:110px;flex:1;resize:none;border:0;padding:11px 4px;color:#172033;font:inherit;outline:none}.input:focus,.input:focus-visible{border:0;outline:0!important;box-shadow:none}.tool,.send{display:grid;flex:0 0 auto;place-items:center;width:40px;height:40px;border:0;border-radius:50%;background:transparent;color:#76859a;cursor:pointer}.tool:hover{background:#f1f5f9}.tool svg,.send svg{width:21px;height:21px}.send{background:#dbe3ec;color:#9aa7b8;cursor:not-allowed;opacity:.8;transition:background .16s ease,color .16s ease,opacity .16s ease,transform .16s ease}.send.ready{background:var(--provia-accent,#2f80ff);color:#fff;cursor:pointer;opacity:1}.send.ready:hover{transform:translateY(-1px)}.emoji-menu,.attach-menu{position:absolute;bottom:62px;display:none;padding:10px;border:1px solid #e5eaf1;border-radius:13px;background:#fff;box-shadow:0 12px 30px rgba(15,23,42,.18)}.emoji-menu.open,.attach-menu.open{display:block}.emoji-menu{left:12px;width:190px}.emoji-menu button{margin:3px;border:0;background:transparent;font-size:21px;cursor:pointer}.attach-menu{left:58px}.attach-label{display:flex;align-items:center;gap:8px;white-space:nowrap;color:#34445d;font-size:12px;font-weight:700;cursor:pointer}.attach-label svg{width:18px}.locked{padding:0 16px 14px;color:#8a96a8;font-size:11px}.locked button{margin-left:6px;border:0;border-radius:999px;background:var(--provia-accent,#2f80ff);color:#fff;padding:6px 9px;font-size:11px;font-weight:800;cursor:pointer}.branding{display:flex;min-height:30px;flex:none;align-items:center;justify-content:center;gap:5px;border-top:1px solid rgba(148,163,184,.18);background:#fff;padding:7px 12px;color:#94a0b2;font-size:10px;letter-spacing:.01em}.branding svg{width:13px;height:13px;color:#2563eb;opacity:.9}.branding a{color:#738096;font-weight:700;text-decoration:none;transition:color .15s ease,opacity .15s ease}.branding a:hover{color:var(--provia-accent,#2f80ff);opacity:1}",
        "@media(max-width:640px){.panel.open{top:var(--provia-vvt,0px);right:0;bottom:auto;left:0;width:100vw;height:var(--provia-vvh,100dvh);max-width:100vw;max-height:var(--provia-vvh,100dvh);margin:0;border:0;border-radius:0;box-shadow:none;overflow-x:hidden}.panel.open.right,.panel.open.left{right:0;left:0}.panel.open .header{position:sticky;top:0;z-index:2;flex:0 0 auto;padding:calc(16px + env(safe-area-inset-top,0px)) calc(18px + env(safe-area-inset-right,0px)) 16px calc(18px + env(safe-area-inset-left,0px))}.panel.open .close{width:44px;height:44px}.panel.open .messages{flex:1 1 auto;min-height:0;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:18px calc(16px + env(safe-area-inset-right,0px)) 18px calc(16px + env(safe-area-inset-left,0px))}.panel.open .scroll-latest{right:calc(16px + env(safe-area-inset-right,0px));bottom:calc(96px + env(safe-area-inset-bottom,0px))}.panel.open .typing{flex:0 0 auto}.panel.open .branding{display:none}.panel.open .composer{position:sticky;bottom:0;z-index:2;flex:0 0 auto;padding-bottom:env(safe-area-inset-bottom,0px)}.panel.open .form{padding:12px calc(12px + env(safe-area-inset-right,0px)) 12px calc(12px + env(safe-area-inset-left,0px))}.panel.open .input{font-size:16px}.panel.open .emoji-menu,.panel.open .attach-menu{bottom:calc(62px + env(safe-area-inset-bottom,0px))}.launcher.open{display:none}.right,.left{right:20px;left:auto}.launcher{bottom:calc(28px + env(safe-area-inset-bottom,0px))}.welcome-nudge.right,.welcome-nudge.left,.reply-nudge.right,.reply-nudge.left{right:88px;left:auto;bottom:calc(28px + env(safe-area-inset-bottom,0px));max-width:calc(100vw - 108px)}}@media(max-width:380px){.panel.open .header{padding:calc(12px + env(safe-area-inset-top,0px)) calc(12px + env(safe-area-inset-right,0px)) 12px calc(12px + env(safe-area-inset-left,0px));gap:10px}.panel.open .title{font-size:15px}.panel.open .form{padding:10px calc(10px + env(safe-area-inset-right,0px));gap:6px}.panel.open .tool,.panel.open .send{width:36px;height:36px}.welcome-nudge.right,.welcome-nudge.left,.reply-nudge.right,.reply-nudge.left{right:80px;max-width:calc(100vw - 96px)}}",
        "</style>",
        '<aside class="welcome-nudge" role="status" aria-live="polite"><button class="welcome-nudge-close" type="button" aria-label="Dismiss greeting">×</button><strong></strong><span></span></aside>',
        '<button class="reply-nudge" type="button" aria-label="Open new support reply"><strong>New support reply</strong><span></span></button>',
        '<button class="launcher" aria-label="Open chat">' + solarChatRoundDotsSvg("launcher-icon launcher-chat", "provia-solar-launcher-mask") + '<svg class="launcher-icon launcher-close" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m7.4 6 4.6 4.6L16.6 6 18 7.4 13.4 12l4.6 4.6-1.4 1.4-4.6-4.6L7.4 18 6 16.6l4.6-4.6L6 7.4 7.4 6Z"/></svg><span class="launcher-unread" aria-label="Unread messages"></span></button>',
        '<section class="panel" aria-label="Live chat">',
        '<div class="widget-view widget-home-view active"><div class="home-hero"><div class="home-brand-row"><div class="home-brand"><span class="home-avatar">SC</span><strong class="home-company-name">Support Chat</strong></div><button class="options widget-home-options" type="button" aria-label="Widget options" aria-expanded="false"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm0 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"/></svg></button><div class="options-menu"><button class="option-row option-sound" type="button"><span><strong>Sound</strong><small>Message alert tones</small></span><span class="option-state sound-state">On</span></button><button class="option-row option-notifications" type="button"><span><strong>Notifications</strong><small>Browser alerts when supported</small></span><span class="option-state notifications-state">Off</span></button><div class="channel-options"></div><button class="option-row option-close" type="button"><span><strong>Close widget</strong><small>Hide the support panel</small></span><span class="option-state">Close</span></button></div></div><h2>Hi there! 👋</h2><p class="home-message">How can we help you today?</p></div><div class="home-content"></div></div>',
        '<div class="widget-view widget-chat-view">',
        '<header class="header"><div class="support-brand"><div class="support-avatar">SC</div><div class="support-copy"><div class="title-row"><div class="title">Support Chat</div><span class="verified" role="img" aria-label="Verified support"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5.8 12.2 4.05 4.05 8.35-8.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div><div class="status">Connecting…</div></div></div><button class="options" type="button" aria-label="Chat options" aria-expanded="false"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm0 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"/></svg></button><div class="options-menu"><button class="option-row option-sound" type="button"><span><strong>Sound</strong><small>Message alert tones</small></span><span class="option-state sound-state">On</span></button><button class="option-row option-notifications" type="button"><span><strong>Notifications</strong><small>Browser alerts when supported</small></span><span class="option-state notifications-state">Off</span></button><div class="channel-options"></div><button class="option-row option-close" type="button"><span><strong>Close chat</strong><small>Hide the conversation panel</small></span><span class="option-state">Close</span></button></div></header>',
        '<div class="messages"></div><button class="scroll-latest" type="button" aria-label="Jump to latest message"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7.4 8.6 12 13.2l4.6-4.6L18 10l-6 6-6-6 1.4-1.4Z"/></svg></button><div class="typing"></div>',
        '<div class="composer"><div class="reply-preview"><div><strong></strong><span></span></div><button type="button" aria-label="Cancel reply">×</button></div><div class="selected-file"><span></span><button class="remove-file" type="button">Remove</button></div>',
        '<div class="csat"><p>How was this conversation?</p><div class="csat-stars"></div><textarea class="csat-feedback" rows="2" placeholder="Optional feedback"></textarea><button class="csat-submit" type="button">Send feedback</button></div>',
        '<div class="emoji-menu"></div><div class="attach-menu"><label class="attach-label"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M16.5 6.5v9a4.5 4.5 0 0 1-9 0v-10a3 3 0 0 1 6 0v9a1.5 1.5 0 0 1-3 0V7H12v7.5h0V5.5a1.5 1.5 0 0 0-3 0v10a3 3 0 0 0 6 0v-9h1.5Z"/></svg>Add attachment<input class="file" type="file" hidden accept=".jpg,.jpeg,.png,.gif,.webp,.pdf,.txt,.doc,.docx,.xls,.xlsx,.zip"></label></div>',
        '<form class="form"><button class="tool emoji" type="button" aria-label="Choose emoji"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm0 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16ZM8.5 8A1.5 1.5 0 1 1 7 9.5 1.5 1.5 0 0 1 8.5 8Zm7 0A1.5 1.5 0 1 1 14 9.5 1.5 1.5 0 0 1 15.5 8Zm-7.9 5h8.8a4.5 4.5 0 0 1-8.8 0Z"/></svg></button><button class="tool more" type="button" aria-label="Attach file"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M16.5 6.5v9a4.5 4.5 0 0 1-9 0v-10a3 3 0 0 1 6 0v9a1.5 1.5 0 0 1-3 0V7H12v7.5h0V5.5a1.5 1.5 0 0 0-3 0v10a3 3 0 0 0 6 0v-9h1.5Z"/></svg></button><textarea class="input" rows="1" placeholder="Type your message…"></textarea><button class="send" type="submit" aria-label="Send message"><svg viewBox="0 0 24 24"><path fill="currentColor" d="m2 21 21-9L2 3v7l15 2-15 2v7Z"/></svg></button></form><div class="locked">Complete your contact details to start chatting.</div></div>',
        '</div><div class="widget-view widget-channels-view"><div class="home-hero"><div class="home-brand"><span class="channel-home-avatar home-avatar">SC</span><strong class="channel-company-name">Support Chat</strong></div><h2>Reach us</h2><p>Choose an available support channel.</p></div><div class="home-content channel-content"></div></div>',
        '<nav class="widget-nav" aria-label="Widget navigation"><button type="button" data-widget-view="home" class="active"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M3 10.5 12 3l9 7.5v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1v-10Z"/></svg><span>Home</span></button><button type="button" data-widget-view="chat"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/></svg><span>Chat</span></button><button type="button" data-widget-view="channels" class="channels-nav" hidden><svg viewBox="0 0 24 24"><path fill="currentColor" d="M7 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8Zm10 10a4 4 0 1 1 0 8 4 4 0 0 1 0-8ZM8.5 9.5l7 5-1 1.4-7-5 1-1.4Z"/></svg><span>Channels</span></button></nav>',
        '<footer class="branding">' + solarChatRoundDotsSvg("branding-icon", "provia-solar-branding-mask") + '<span>Powered by</span><a class="branding-link" target="_blank" rel="noopener noreferrer"></a></footer>',
        "</section>",
    ].join("");

    var $ = function(selector) {
        return root.querySelector(selector);
    };
    var launcher = $(".launcher"),
        panel = $(".panel"),
        optionsButtons = root.querySelectorAll(".options"),
        optionsMenus = root.querySelectorAll(".options-menu");
    var header = $(".header"),
        title = $(".title"),
        status = $(".status");
    var supportAvatar = $(".support-avatar"),
        soundStates = root.querySelectorAll(".sound-state"),
        notificationsStates = root.querySelectorAll(".notifications-state"),
        channelOptions = root.querySelectorAll(".channel-options");
    var messages = $(".messages"),
        scrollLatest = $(".scroll-latest"),
        typing = $(".typing"),
        form = $(".form"),
        input = $(".input");
    var send = $(".send"),
        emojiButton = $(".emoji"),
        moreButton = $(".more");
    var emojiMenu = $(".emoji-menu"),
        attachMenu = $(".attach-menu"),
        fileInput = $(".file");
    var selectedFile = $(".selected-file"),
        selectedFileName = selectedFile.querySelector("span");
    var replyPreview = $(".reply-preview"),
        replyPreviewLabel = replyPreview.querySelector("strong"),
        replyPreviewText = replyPreview.querySelector("span");
    var csat = $(".csat"),
        csatStars = $(".csat-stars"),
        csatFeedback = $(".csat-feedback"),
        csatSubmit = $(".csat-submit");
    var locked = $(".locked");
    var brandingLink = $(".branding-link");
    var brandingFooter = $(".branding");
    var homeContent = $(".home-content"),
        channelContent = $(".channel-content"),
        channelsNav = $(".channels-nav");
    var welcomeNudge = $(".welcome-nudge"),
        welcomeNudgeTitle = welcomeNudge.querySelector("strong"),
        welcomeNudgeText = welcomeNudge.querySelector("span");
    var welcomeNudgeTimer = null,
        welcomeNudgeAutoHideTimer = null;
    var replyNudge = $(".reply-nudge"),
        replyNudgeText = replyNudge.querySelector("span"),
        launcherUnread = $(".launcher-unread");
    var replyNudgeTimer = null;

    function appendRichText(container, value, allowImages) {
        var text = String(value || "");
        var expression = /!\[([^\]\r\n]{1,160})\]\((https?:\/\/[^\s<>()]+)\)|\[([^\]\r\n]{1,120})\]\((https?:\/\/[^\s<>()]+)\)|(https?:\/\/[^\s<]+)|([a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+)/gi;
        var cursor = 0;
        var match;
        while ((match = expression.exec(text)) !== null) {
            container.appendChild(document.createTextNode(text.slice(cursor, match.index)));
            var isImage = Boolean(match[2]);
            var email = match[6];
            var url = match[2] || match[4] || match[5] || "mailto:" + email;
            if (isImage && !allowImages) {
                container.appendChild(document.createTextNode(match[0]));
                cursor = expression.lastIndex;
                continue;
            }
            var trailing = "";
            if (!isImage && !match[4]) {
                trailing = (url.match(/[.,;:!?\])]+$/) || [""])[0];
                url = url.slice(0, url.length - trailing.length);
            }
            try {
                var parsed = new URL(url);
                if (parsed.protocol !== "http:" && parsed.protocol !== "https:" && parsed.protocol !== "mailto:") throw new Error("Unsupported URL");
                var anchor = document.createElement("a");
                anchor.href = parsed.href;
                if (parsed.protocol !== "mailto:") {
                    anchor.target = "_blank";
                    anchor.rel = "noopener noreferrer";
                }
                if (isImage) {
                    anchor.className = "knowledge-media";
                    var image = document.createElement("img");
                    image.src = parsed.href;
                    image.alt = match[1];
                    image.loading = "lazy";
                    image.referrerPolicy = "no-referrer";
                    var caption = document.createElement("span");
                    caption.textContent = match[1];
                    anchor.appendChild(image);
                    anchor.appendChild(caption);
                } else {
                    anchor.textContent = match[3] || email || url;
                }
                container.appendChild(anchor);
                if (trailing) container.appendChild(document.createTextNode(trailing));
            } catch (error) {
                container.appendChild(document.createTextNode(match[0]));
            }
            cursor = expression.lastIndex;
        }
        container.appendChild(document.createTextNode(text.slice(cursor)));
    }

    function renderTyping(actors) {
        actors = actors || [];
        var serverAi = actors.includes("ai");
        typing.textContent = serverAi ?
            "AI is typing…" :
            (actors.includes("agent") ? "Support is typing…" : "");
    }
    var scrollLock = {
        active: false,
        top: 0,
        bodyStyle: "",
        htmlStyle: ""
    };

    function isMobileWidgetViewport() {
        return window.matchMedia && window.matchMedia("(max-width: 640px)").matches;
    }

    function lockPageScroll() {
        if (scrollLock.active || !isMobileWidgetViewport()) return;
        scrollLock.active = true;
        scrollLock.top = window.scrollY || document.documentElement.scrollTop || 0;
        scrollLock.bodyStyle = document.body.getAttribute("style") || "";
        scrollLock.htmlStyle = document.documentElement.getAttribute("style") || "";
        document.documentElement.style.overflow = "hidden";
        document.documentElement.style.overscrollBehavior = "none";
        document.body.style.position = "fixed";
        document.body.style.top = "-" + scrollLock.top + "px";
        document.body.style.left = "0";
        document.body.style.right = "0";
        document.body.style.width = "100%";
        document.body.style.overflow = "hidden";
        document.body.style.touchAction = "none";
    }

    function unlockPageScroll() {
        if (!scrollLock.active) return;
        document.body.setAttribute("style", scrollLock.bodyStyle);
        document.documentElement.setAttribute("style", scrollLock.htmlStyle);
        window.scrollTo(0, scrollLock.top);
        scrollLock.active = false;
    }

    function setWidgetOpen(open) {
        if (open) hideWelcomeNudge();
        if (open) hideReplyNudge();
        panel.classList.toggle("open", open);
        launcher.classList.toggle("open", open);
        launcher.setAttribute("aria-label", open ? "Close chat" : "Open chat");
        if (open) {
            lockPageScroll();
            if (state.view === "chat") markConversationViewed();
            scrollMessagesToLatest("auto");
            state.emptyPolls = 0;
            if (state.conversationId) schedulePoll(0);
            if (state.detailsComplete) input.focus({
                preventScroll: true
            });
        } else {
            emojiMenu.classList.remove("open");
            attachMenu.classList.remove("open");
            closeOptionMenus();
            unlockPageScroll();
            schedulePoll();
        }
    }

    function conversationIsVisible() {
        return document.visibilityState === "visible" &&
            panel.classList.contains("open") &&
            state.view === "chat";
    }

    function renderUnreadState() {
        if (!launcherUnread) return;
        launcherUnread.textContent = state.unreadCount > 99 ? "99+" : String(state.unreadCount || "");
        launcherUnread.classList.toggle("show", state.unreadCount > 0);
        launcher.setAttribute(
            "aria-label",
            state.unreadCount > 0 ?
            "Open chat, " + state.unreadCount + " unread message" + (state.unreadCount === 1 ? "" : "s") :
            (panel.classList.contains("open") ? "Close chat" : "Open chat")
        );
    }

    function hideReplyNudge() {
        window.clearTimeout(replyNudgeTimer);
        replyNudge.classList.remove("show");
    }

    function showReplyNudge(message) {
        if (!message ||
            document.visibilityState !== "visible" ||
            panel.classList.contains("open") ||
            host.hidden
        ) return;

        var messageId = String(message.id || "");
        if (!messageId || readStorage(replyPreviewStorageKey) === messageId) return;

        replyNudge.querySelector("strong").textContent = "New reply from " + (state.config ? .name || "Support");
        replyNudgeText.textContent = String(message.body || message.attachment ? .name || "You have a new support message.").slice(0, 150);
        writeStorage(replyPreviewStorageKey, messageId);
        hideWelcomeNudge();
        replyNudge.classList.add("show");
        window.clearTimeout(replyNudgeTimer);
        replyNudgeTimer = window.setTimeout(hideReplyNudge, 10000);
    }

    function markConversationViewed() {
        if (!state.conversationId) return;
        state.unreadCount = 0;
        state.latestUnreadAgentMessage = null;
        state.readSyncPending = true;
        hideReplyNudge();
        renderUnreadState();
    }

    function registerUnreadAgentMessages(items) {
        if (!items.length) return;

        if (conversationIsVisible()) {
            markConversationViewed();
            return;
        }

        state.unreadCount += items.length;
        state.latestUnreadAgentMessage = items[items.length - 1];
        renderUnreadState();
        showReplyNudge(state.latestUnreadAgentMessage);
    }

    function closeOptionMenus(exceptMenu) {
        optionsMenus.forEach(function(menu) {
            if (menu !== exceptMenu) menu.classList.remove("open");
        });
        optionsButtons.forEach(function(button) {
            if (!exceptMenu || button.nextElementSibling !== exceptMenu) {
                button.setAttribute("aria-expanded", "false");
            }
        });
    }

    function nudgeDismissedAt(frequency) {
        if (frequency === "session") {
            try {
                return Number(window.sessionStorage.getItem(nudgeStorageKey) || 0);
            } catch (error) {
                return 0;
            }
        }
        var stored = Number(readStorage(nudgeStorageKey) || 0);
        if (stored) return stored;
        try {
            var prefix = nudgeCookieKey + "=";
            var cookie = document.cookie.split(";").map(function(item) {
                return item.trim();
            }).find(function(item) {
                return item.indexOf(prefix) === 0;
            });
            if (!cookie) return 0;
            var parts = decodeURIComponent(cookie.slice(prefix.length)).split("|");
            return parts[0] === sessionId ? Number(parts[1] || 0) : 0;
        } catch (error) {
            return 0;
        }
    }

    function recordNudgeShown(frequency) {
        var timestamp = Date.now();
        if (frequency === "session") {
            try {
                window.sessionStorage.setItem(nudgeStorageKey, String(timestamp));
            } catch (error) {}
            return;
        }
        writeStorage(nudgeStorageKey, String(timestamp));
        try {
            document.cookie = nudgeCookieKey + "=" + encodeURIComponent(sessionId + "|" + timestamp) + "; Max-Age=31536000; Path=/; SameSite=Lax";
        } catch (error) {}
    }

    function hideWelcomeNudge() {
        window.clearTimeout(welcomeNudgeTimer);
        window.clearTimeout(welcomeNudgeAutoHideTimer);
        welcomeNudge.classList.remove("show");
    }

    function scheduleWelcomeNudge(config) {
        if (!config || !config.enabled || !config.eligible) return;
        var mobile = window.matchMedia && window.matchMedia("(max-width: 640px)").matches;
        if ((mobile && !config.mobile_enabled) || (!mobile && !config.desktop_enabled)) return;
        var previous = nudgeDismissedAt(config.frequency);
        var cooldown = config.frequency === "daily" ? 86400000 : config.frequency === "custom" ? Math.max(1, Number(config.cooldown_days || 1)) * 86400000 : Infinity;
        if (previous && (config.frequency === "session" || Date.now() - previous < cooldown)) return;

        welcomeNudgeTimer = window.setTimeout(function() {
            if (document.visibilityState !== "visible") {
                document.addEventListener("visibilitychange", function retryVisibleNudge() {
                    if (document.visibilityState === "visible") scheduleWelcomeNudge(Object.assign({}, config, {
                        delay_seconds: 0
                    }));
                }, {
                    once: true
                });
                return;
            }
            if (panel.classList.contains("open") || host.hidden || state.unreadCount > 0) return;
            var firstName = String(state.profile.name || "").trim().split(/\s+/)[0];
            var titleText = String(config.title || "Hello there👋!");
            welcomeNudgeTitle.textContent = titleText.replace("{name}", firstName || "there");
            welcomeNudgeText.textContent = config.text || "How can we help you?";
            recordNudgeShown(config.frequency);
            welcomeNudge.classList.add("show");
            welcomeNudgeAutoHideTimer = window.setTimeout(hideWelcomeNudge, Math.max(3, Number(config.auto_hide_seconds || 12)) * 1000);
        }, Math.max(0, Number(config.delay_seconds || 0)) * 1000);
    }

    function hideWidget() {
        setWidgetOpen(false);
        host.classList.remove("ready");
        host.hidden = true;
        host.style.setProperty("display", "none", "important");
        launcher.disabled = true;
    }

    function syncMobileVisualViewport() {
        if (!isMobileWidgetViewport()) {
            panel.style.removeProperty("--provia-vvh");
            panel.style.removeProperty("--provia-vvt");
            return;
        }
        var vv = window.visualViewport;
        if (vv && vv.height > 0) {
            panel.style.setProperty("--provia-vvh", Math.round(vv.height) + "px");
            panel.style.setProperty("--provia-vvt", Math.max(0, Math.round(vv.offsetTop || 0)) + "px");
        }
    }

    if (window.visualViewport) {
        window.visualViewport.addEventListener("resize", syncMobileVisualViewport);
        window.visualViewport.addEventListener("scroll", syncMobileVisualViewport);
    }

    window.addEventListener("resize", function() {
        syncMobileVisualViewport();
        if (panel.classList.contains("open") && isMobileWidgetViewport()) lockPageScroll();
        else unlockPageScroll();
    });
    document.addEventListener("visibilitychange", function() {
        if (document.visibilityState === "visible") {
            state.emptyPolls = 0;
            if (conversationIsVisible()) markConversationViewed();
            else if (state.latestUnreadAgentMessage) showReplyNudge(state.latestUnreadAgentMessage);
            if (state.conversationId) schedulePoll(0);
            scheduleVisitorPing(0);
        } else {
            schedulePoll();
            scheduleVisitorPing();
        }
    });

    ["😀", "😊", "👍", "🙏", "🎉", "❤️", "👋", "✅", "😄", "🤝"].forEach(function(emoji) {
        var button = document.createElement("button");
        button.type = "button";
        button.textContent = emoji;
        button.addEventListener("click", function() {
            input.value += emoji;
            emojiMenu.classList.remove("open");
            updateComposer();
            input.focus();
        });
        emojiMenu.appendChild(button);
    });

    if (csatStars) {
        [1, 2, 3, 4, 5].forEach(function(rating) {
            var button = document.createElement("button");
            button.type = "button";
            button.className = "csat-star";
            button.dataset.rating = String(rating);
            button.setAttribute("aria-label", rating + " star rating");
            button.textContent = "★";
            button.addEventListener("click", function() {
                state.csatRating = rating;
                paintCsatStars();
            });
            csatStars.appendChild(button);
        });
    }

    function appendPayload(payload, key, value) {
        if (value === undefined || value === null) {
            payload.append(key, "");
            return;
        }

        if (Array.isArray(value)) {
            value.forEach(function(item) {
                appendPayload(payload, key + "[]", item);
            });
            return;
        }

        if (typeof value === "object" && !(value instanceof File)) {
            Object.keys(value).forEach(function(nestedKey) {
                appendPayload(payload, key + "[" + nestedKey + "]", value[nestedKey]);
            });
            return;
        }

        payload.append(key, value);
    }

    function request(path, body, options) {
        options = options || {};
        var includeTracking = options.tracking !== false;
        var includeProactive = options.proactive !== false;
        var isForm = body instanceof FormData;
        var tracking = includeTracking ? trackingPayload() : {};
        if (isForm) {
            if (!body.has("session_id")) body.append("session_id", sessionId);
            if (!body.has("widget_version")) body.append("widget_version", widgetVersion);
            if (state.pingToken && !body.has("ping_token")) body.append("ping_token", state.pingToken);
            if (includeProactive) {
                state.proactiveOpened.forEach(function(id) {
                    body.append("proactive_opened[]", id);
                });
                state.proactiveOpened = [];
            }
            Object.keys(tracking).forEach(function(key) {
                if (key === "utm") {
                    Object.keys(tracking.utm).forEach(function(utmKey) {
                        body.append("utm[" + utmKey + "]", tracking.utm[utmKey]);
                    });
                    return;
                }
                if (!body.has(key)) body.append(key, tracking[key] || "");
            });
        }
        var payload = isForm ? body : new URLSearchParams();
        var payloadData = Object.assign({
            session_id: sessionId,
            widget_version: widgetVersion,
            ping_token: state.pingToken || "",
            proactive_opened: includeProactive ? state.proactiveOpened.splice(0) : [],
        }, tracking, body || {});
        if (!isForm) {
            Object.keys(payloadData).forEach(function(key) {
                appendPayload(payload, key, payloadData[key]);
            });
        }
        var controller = options.timeoutMs && window.AbortController ? new AbortController() : null;
        var timeoutId = controller ? window.setTimeout(function() {
            controller.abort();
        }, options.timeoutMs) : null;
        return fetch(apiUrl + path, {
            method: "POST",
            mode: "cors",
            credentials: "omit",
            headers: {
                Accept: "application/json"
            },
            body: payload,
            signal: controller ? controller.signal : undefined,
            cache: "no-store",
        }).then(function(response) {
            return response.json().catch(function() {
                return {};
            }).then(function(data) {
                if (!response.ok) {
                    // Hide immediately on entitlement, disabled, missing, or authorization failures
                    // so expired/suspended widgets never flash or stay interactive in open tabs.
                    if (response.status === 402 || response.status === 403 || response.status === 404 || response.status === 423) {
                        hideWidget();
                    }
                    recordDiagnostic("request_failed", {
                        status: response.status,
                        path: path.split("?")[0]
                    });
                    var failure = new Error(data.message || "Widget request failed");
                    failure.status = response.status;
                    throw failure;
                }
                return data;
            });
        }).catch(function(failure) {
            if (failure && failure.name === "AbortError") {
                var timeoutFailure = new Error("Delivery confirmation timed out.");
                timeoutFailure.ambiguous = true;
                throw timeoutFailure;
            }
            throw failure;
        }).finally(function() {
            if (timeoutId) window.clearTimeout(timeoutId);
        });
    }

    function formatTime(value) {
        var date = value ? new Date(value) : new Date();
        return date.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });
    }

    function initialsFromName(value) {
        return String(value || "Support Chat").trim().split(/\s+/).filter(Boolean).slice(0, 2).map(function(part) {
            return part.charAt(0).toUpperCase();
        }).join("") || "SC";
    }

    function solarChatRoundDotsSvg(className, maskId) {
        return '<svg class="' + className + '" viewBox="0 0 24 24" aria-hidden="true"><defs><mask id="' + maskId + '"><g fill="none"><path fill="#fff" d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2S2 6.477 2 12c0 1.6.376 3.112 1.043 4.453c.178.356.237.763.134 1.148l-.595 2.226a1.3 1.3 0 0 0 1.591 1.592l2.226-.596a1.63 1.63 0 0 1 1.149.133A9.96 9.96 0 0 0 12 22"/><path fill="#000" d="M15 12a1 1 0 1 0 2 0a1 1 0 0 0-2 0m-4 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0m-4 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0"/></g></mask></defs><path fill="currentColor" d="M0 0h24v24H0z" mask="url(#' + maskId + ')"/></svg>';
    }

    function safeColor(value) {
        var color = String(value || "").trim();
        if (!/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(color)) return defaultAccentColor;

        var hex = color.slice(1);
        if (hex.length === 3) hex = hex.split("").map(function(part) {
            return part + part;
        }).join("");

        var red = parseInt(hex.slice(0, 2), 16);
        var green = parseInt(hex.slice(2, 4), 16);
        var blue = parseInt(hex.slice(4, 6), 16);
        var brightness = (red * 299 + green * 587 + blue * 114) / 1000;

        return brightness > 238 ? defaultAccentColor : color;
    }

    function renderOptionStates() {
        soundStates.forEach(function(item) {
            item.textContent = state.soundEnabled ? "On" : "Off";
        });
        notificationsStates.forEach(function(item) {
            item.textContent = state.notificationsEnabled ? "On" : "Off";
        });
    }

    function renderChannelOptions() {
        var channels = Array.isArray(state.config ? .channels) ? state.config.channels : [];
        var markup = channels.map(function(channel) {
            return '<a class="option-row" href="' + htmlEscape(channel.url || "#") + '" target="_blank" rel="noopener noreferrer"><span><strong>' + htmlEscape(channel.label || "Channel") + '</strong><small>Open external support channel</small></span><span class="option-state">Open</span></a>';
        }).join("");
        channelOptions.forEach(function(container) {
            container.innerHTML = markup;
        });
    }

    function renderWidgetHome() {
        if (!state.config) return;
        var links = Array.isArray(state.config.home_links) ? state.config.home_links.slice(0, 3) : [];
        var defaultCards = [{
            label: "Start a conversation",
            description: "Chat with our support team.",
            view: "chat"
        }];
        homeContent.innerHTML = links.concat(defaultCards).map(function(link) {
            var attributes = link.view ?
                'href="#" data-home-view="' + link.view + '"' :
                'href="' + htmlEscape(link.url || "#") + '" target="_blank" rel="noopener noreferrer"';
            return '<a class="home-card" ' + attributes + '><span><strong>' + htmlEscape(link.label) + '</strong><span>' + htmlEscape(link.description || "Open this page") + '</span></span><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m9 18 6-6-6-6 1.4-1.4L17.8 12l-7.4 7.4L9 18Z"/></svg></a>';
        }).join("");
        homeContent.querySelectorAll("[data-home-view]").forEach(function(link) {
            link.addEventListener("click", function(event) {
                event.preventDefault();
                setWidgetView(link.dataset.homeView);
            });
        });

        var channels = Array.isArray(state.config.channels) ? state.config.channels : [];
        channelContent.innerHTML = channels.map(function(channel) {
            return '<a class="channel-card" href="' + htmlEscape(channel.url) + '" target="_blank" rel="noopener noreferrer"><span><strong>' + htmlEscape(channel.label) + '</strong><span>Open ' + htmlEscape(channel.label) + ' in a new tab</span></span><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m9 18 6-6-6-6 1.4-1.4L17.8 12l-7.4 7.4L9 18Z"/></svg></a>';
        }).join("");
        channelsNav.hidden = channels.length === 0;
        panel.style.setProperty("--widget-nav-count", channels.length ? "3" : "2");
        if (!channels.length && state.view === "channels") state.view = "home";
        setWidgetView(state.view);
    }

    function setWidgetView(view) {
        if (!["home", "chat", "channels"].includes(view)) view = "home";
        if (view === "channels" && channelsNav.hidden) view = "home";
        closeOptionMenus();
        state.view = view;
        root.querySelectorAll(".widget-view").forEach(function(section) {
            section.classList.toggle("active", section.classList.contains("widget-" + view + "-view"));
        });
        root.querySelectorAll("[data-widget-view]").forEach(function(button) {
            button.classList.toggle("active", button.dataset.widgetView === view);
        });
        if (view === "chat") {
            if (panel.classList.contains("open")) markConversationViewed();
            state.emptyPolls = 0;
            if (state.conversationId) schedulePoll(0);
        } else {
            schedulePoll();
        }
        if (view === "chat") {
            scrollMessagesToLatest("auto");
            if (state.detailsComplete) input.focus({
                preventScroll: true
            });
        }
    }

    function htmlEscape(value) {
        return String(value == null ? "" : value).replace(/[&<>"']/g, function(char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[char];
        });
    }

    function maybeNotify(titleText, bodyText) {
        if (!state.notificationsEnabled || !("Notification" in window) || Notification.permission !== "granted") return;
        try {
            new Notification(titleText || state.config ? .name || "Support Chat", {
                body: bodyText || "New message",
                tag: "provia-widget-" + widgetId,
            });
        } catch (error) {}
    }

    function applyConfig(config) {
        state.config = config;
        host.classList.add("theme-light");
        host.hidden = false;
        // The shadow tree isolates internal CSS, but the host remains in the
        // customer's document. Restore the host against global resets that
        // accidentally apply display/visibility rules to widget containers.
        host.style.setProperty("display", "block", "important");
        host.style.setProperty("visibility", "visible", "important");
        var accentColor = safeColor(config.color);
        title.textContent = config.name;
        root.querySelectorAll(".home-company-name,.channel-company-name").forEach(function(name) {
            name.textContent = config.name;
        });
        var homeMessage = $(".home-message");
        if (homeMessage) homeMessage.textContent = config.welcome_message || "How can we help you today?";
        if (supportAvatar) {
            var avatarInitials = initialsFromName(config.name);
            supportAvatar.classList.remove("has-logo");
            supportAvatar.textContent = avatarInitials;

            if (config.logo_url) {
                var logoImage = document.createElement("img");
                logoImage.src = String(config.logo_url);
                logoImage.alt = String(config.name || "Company") + " logo";
                logoImage.width = 64;
                logoImage.height = 64;
                logoImage.decoding = "async";
                logoImage.addEventListener("error", function() {
                    supportAvatar.classList.remove("has-logo");
                    supportAvatar.textContent = avatarInitials;
                }, {
                    once: true
                });
                supportAvatar.classList.add("has-logo");
                supportAvatar.replaceChildren(logoImage);
            }
        }
        root.querySelectorAll(".home-avatar").forEach(function(avatar) {
            var avatarInitials = initialsFromName(config.name);
            avatar.textContent = avatarInitials;
            if (!config.logo_url) return;
            var logo = document.createElement("img");
            logo.src = String(config.logo_url);
            logo.alt = String(config.name || "Company") + " logo";
            logo.width = 64;
            logo.height = 64;
            logo.decoding = "async";
            logo.addEventListener("error", function() {
                avatar.textContent = avatarInitials;
            }, {
                once: true
            });
            avatar.replaceChildren(logo);
        });
        launcher.style.background = accentColor;
        header.style.background = accentColor;
        host.style.setProperty("--provia-accent", accentColor);
        brandingLink.href = config.branding_url || baseUrl;
        brandingLink.textContent = config.branding_name || "Live chat";
        if (brandingFooter) brandingFooter.style.display = config.show_branding === false ? "none" : "";
        panel.classList.remove("left", "right");
        launcher.classList.remove("left", "right");
        welcomeNudge.classList.remove("left", "right");
        replyNudge.classList.remove("left", "right");
        panel.classList.add(config.position === "bottom-left" ? "left" : "right");
        launcher.classList.add(config.position === "bottom-left" ? "left" : "right");
        welcomeNudge.classList.add(config.position === "bottom-left" ? "left" : "right");
        replyNudge.classList.add(config.position === "bottom-left" ? "left" : "right");
        host.classList.add("ready");
        renderOptionStates();
        renderChannelOptions();
        renderWidgetHome();
    }

    function isMessagesNearBottom() {
        if (!messages) return true;
        return messages.scrollHeight - messages.scrollTop - messages.clientHeight <= 64;
    }

    function updateScrollLatestButton() {
        if (!scrollLatest || !messages) return;
        scrollLatest.classList.toggle("show", !isMessagesNearBottom());
    }

    function scrollMessagesToLatest(behavior) {
        if (!messages) return;
        messages.scrollTo({
            top: messages.scrollHeight,
            behavior: behavior || "smooth"
        });
        window.requestAnimationFrame(updateScrollLatestButton);
    }

    function appendMessage(message) {
        var shouldAutoScroll = isMessagesNearBottom() || message.pending;
        if (!message.pending) {
            var pendingId = reconcilePendingMessage(message);
            if (pendingId) return false;
        }
        if (root.querySelector('[data-message-id="' + message.id + '"]')) return false;
        var row = document.createElement("div");
        row.className = "message " + message.sender;
        row.dataset.messageId = message.id;
        if (message.client_id) row.dataset.clientId = message.client_id;
        if (message.sender === "visitor") {
            var visitorReply = replyButton(message);
            row.appendChild(visitorReply);
        }
        var wrap = document.createElement("div");
        wrap.className = "message-wrap";
        var bubble = document.createElement("div");
        bubble.className = "bubble";
        if (message.reply_to) {
            var quote = document.createElement("div");
            quote.className = "reply-quote";
            var quoteLabel = document.createElement("strong");
            quoteLabel.textContent = message.reply_to.sender === "visitor" ? "You" : "Support";
            var quoteText = document.createElement("span");
            quoteText.textContent = message.reply_to.body || (message.reply_to.attachment_name ? "Attachment: " + message.reply_to.attachment_name : "Message");
            quote.appendChild(quoteLabel);
            quote.appendChild(quoteText);
            bubble.appendChild(quote);
        }
        if (message.body) appendRichText(bubble, message.body, Boolean(message.is_ai));
        if (message.attachment) {
            var link = document.createElement("a");
            link.className = "attachment";
            link.href = message.attachment.url;
            link.target = "_blank";
            link.rel = "noopener";
            link.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.5 6.5v9a4.5 4.5 0 0 1-9 0v-10a3 3 0 0 1 6 0v9a1.5 1.5 0 0 1-3 0V7H12v7.5h0V5.5a1.5 1.5 0 0 0-3 0v10a3 3 0 0 0 6 0v-9h1.5Z"/></svg>';
            link.appendChild(document.createTextNode(message.attachment.name));
            bubble.appendChild(link);
        }
        if (message.pending) {
            bubble.style.opacity = ".72";
        }
        if (message.sender === "visitor") bubble.style.background = state.config.color;
        var time = document.createElement("span");
        time.className = "time";
        time.textContent = message.pending ?
            formatTime(message.sent_at) + " · Sending…" :
            formatTime(message.sent_at) + (message.read_at && message.sender === "visitor" ? " · ✓✓ Read" : (message.sender === "visitor" ? " · ✓ Delivered" : ""));
        wrap.appendChild(bubble);
        wrap.appendChild(time);
        row.appendChild(wrap);
        if (message.sender === "agent") {
            row.appendChild(replyButton(message));
        }
        messages.appendChild(row);
        if (message.sender === "agent" && !message.pending) renderTyping([]);
        if (!message.pending && Number.isFinite(Number(message.id))) state.lastMessageId = Math.max(state.lastMessageId, Number(message.id));
        if (shouldAutoScroll) {
            scrollMessagesToLatest("smooth");
        } else {
            updateScrollLatestButton();
        }
        return true;
    }

    function replyButton(message) {
        var button = document.createElement("button");
        button.type = "button";
        button.className = "reply-action";
        button.setAttribute("aria-label", "Reply to message");
        button.title = "Reply";
        button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M10 9V5l-7 7 7 7v-4.1c5 0 8.5 1.6 11 5.1-.9-5-3.8-10-11-11Z"/></svg>';
        button.addEventListener("click", function() {
            setReplyTarget(message);
        });
        return button;
    }

    function setReplyTarget(message) {
        state.replyTo = {
            id: Number(message.id),
            label: message.sender === "visitor" ? "your message" : "Support",
            preview: message.body || (message.attachment ? .name ? "Attachment: " + message.attachment.name : "Message"),
        };
        renderReplyPreview();
        input.focus();
    }

    function clearReplyTarget() {
        state.replyTo = null;
        renderReplyPreview();
    }

    function renderReplyPreview() {
        var active = Boolean(state.replyTo);
        replyPreview.classList.toggle("show", active);
        if (!active) return;
        replyPreviewLabel.textContent = "Replying to " + state.replyTo.label;
        replyPreviewText.textContent = state.replyTo.preview;
    }

    function playNotificationSound() {
        if (!state.soundEnabled) return;
        var now = Date.now();
        if (now - state.lastSoundAt < 1200) return;
        state.lastSoundAt = now;
        try {
            var AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;
            var context = state.soundContext || new AudioContext();
            state.soundContext = context;
            if (context.state === "suspended") context.resume().catch(function() {});
            [{
                    frequency: 720,
                    start: 0,
                    duration: 0.08
                },
                {
                    frequency: 900,
                    start: 0.07,
                    duration: 0.1
                },
            ].forEach(function(tone) {
                var oscillator = context.createOscillator();
                var gain = context.createGain();
                var start = context.currentTime + tone.start;
                var end = start + tone.duration;
                oscillator.type = "sine";
                oscillator.frequency.value = tone.frequency;
                gain.gain.setValueAtTime(0.0001, start);
                gain.gain.exponentialRampToValueAtTime(0.055, start + 0.015);
                gain.gain.exponentialRampToValueAtTime(0.0001, end);
                oscillator.connect(gain);
                gain.connect(context.destination);
                oscillator.start(start);
                oscillator.stop(end + 0.02);
            });
        } catch (error) {}
    }

    function canAutoOpenProactive() {
        var last = Number(readStorage(proactiveCooldownKey) || 0);
        return Date.now() - last > 120000;
    }

    function handleProactiveMessages(items) {
        (items || []).forEach(function(item) {
            appendMessage({
                id: "proactive-" + item.id,
                sender: "agent",
                body: item.body,
                sent_at: item.sent_at,
            });
            state.proactiveOpened.push(item.id);
            playNotificationSound();
            maybeNotify(state.config ? .name || "Support Chat", item.body);
            if (canAutoOpenProactive()) {
                setWidgetOpen(true);
                writeStorage(proactiveCooldownKey, String(Date.now()));
            }
        });
    }

    function renderCsat(stateData) {
        if (!csat || !stateData) return;
        if (stateData.rated) {
            csat.classList.add("show");
            csat.innerHTML = "<p>Thanks for your feedback.</p>";
            return;
        }
        csat.classList.toggle("show", Boolean(stateData.show));
    }

    function paintCsatStars() {
        if (!csatStars) return;
        Array.from(csatStars.children).forEach(function(button) {
            button.classList.toggle("active", Number(button.dataset.rating) <= state.csatRating);
        });
    }

    function replacePendingMessage(clientId, message) {
        var row = root.querySelector('[data-client-id="' + clientId + '"]');
        if (!row) {
            if (state.pendingMessages[clientId] ? .confirmationTimer) {
                window.clearTimeout(state.pendingMessages[clientId].confirmationTimer);
            }
            delete state.pendingMessages[clientId];
            appendMessage(message);
            return;
        }
        row.dataset.messageId = message.id;
        row.classList.remove("pending");
        var bubble = row.querySelector(".bubble");
        if (bubble) bubble.style.opacity = "";
        var time = row.querySelector(".time");
        if (time) time.textContent = formatTime(message.sent_at) + " · ✓ Sent";
        if (state.pendingMessages[clientId] ? .confirmationTimer) {
            window.clearTimeout(state.pendingMessages[clientId].confirmationTimer);
        }
        delete state.pendingMessages[clientId];
        state.lastMessageId = Math.max(state.lastMessageId, Number(message.id));
        scrollMessagesToLatest("smooth");
    }

    function markPendingMessageSending(clientId) {
        var row = root.querySelector('[data-client-id="' + clientId + '"]');
        if (!row) return;
        row.classList.remove("failed");
        row.style.cursor = "";
        row.onclick = null;
        var bubble = row.querySelector(".bubble");
        if (bubble) bubble.style.opacity = ".72";
        var time = row.querySelector(".time");
        if (time) time.textContent = "Sending…";
    }

    function markPendingMessageFailed(clientId, message) {
        var row = root.querySelector('[data-client-id="' + clientId + '"]');
        var pending = state.pendingMessages[clientId];
        if (!row || !pending) return;
        row.classList.add("failed");
        row.style.cursor = "";
        row.title = message || "Message failed to send.";
        var bubble = row.querySelector(".bubble");
        if (bubble) bubble.style.opacity = ".9";
        var time = row.querySelector(".time");
        if (time) {
            time.replaceChildren();
            var retry = document.createElement("button");
            retry.type = "button";
            retry.className = "message-retry";
            retry.textContent = "Failed to send · Retry";
            retry.addEventListener("click", function() {
                markPendingMessageSending(clientId);
                transmitWidgetMessage(clientId, pending.body, pending.attachment, pending.replyTo);
            });
            time.appendChild(retry);
        }
    }

    function markPendingMessageConfirming(clientId) {
        var row = root.querySelector('[data-client-id="' + clientId + '"]');
        var pending = state.pendingMessages[clientId];
        if (!row || !pending) return;
        row.classList.remove("failed");
        row.title = "Confirming whether the server accepted this message.";
        var time = row.querySelector(".time");
        if (time) time.textContent = "Confirming delivery…";
        if (pending.confirmationTimer) window.clearTimeout(pending.confirmationTimer);
        pending.confirmationTimer = window.setTimeout(function() {
            if (!state.pendingMessages[clientId]) return;
            markPendingMessageFailed(clientId, "The server did not confirm this message.");
        }, pending.attachment ? 120000 : 30000);
        schedulePoll(0);
    }

    function isAmbiguousSendFailure(failure) {
        if (failure ? .ambiguous || !failure ? .status) return true;
        return failure.status === 408 || failure.status === 425 || failure.status === 429 || failure.status >= 500;
    }

    function reconcilePendingMessage(message) {
        if (message.sender !== "visitor") return null;
        if (message.client_id && state.pendingMessages[message.client_id]) {
            replacePendingMessage(message.client_id, message);
            return message.client_id;
        }
        var attachmentName = message.attachment ? .name || "";
        var body = message.body || "";
        var ids = Object.keys(state.pendingMessages);
        for (var i = 0; i < ids.length; i++) {
            var pending = state.pendingMessages[ids[i]];
            if (pending.body === body && pending.attachmentName === attachmentName) {
                replacePendingMessage(ids[i], message);
                return ids[i];
            }
        }
        return null;
    }

    function transmitWidgetMessage(clientId, body, attachment, replyTo) {
        var pending = state.pendingMessages[clientId];
        if (!pending || pending.transmitting) return;
        pending.transmitting = true;
        if (pending.confirmationTimer) window.clearTimeout(pending.confirmationTimer);
        state.activeSends += 1;
        var payload = new FormData();
        payload.append("body", body);
        payload.append("client_id", clientId);
        if (replyTo ? .id) payload.append("reply_to_message_id", replyTo.id);
        if (attachment) payload.append("attachment", attachment);

        request("/conversations/" + state.conversationId + "/messages", payload, {
                tracking: false,
                proactive: false,
                timeoutMs: attachment ? 180000 : 30000,
            })
            .then(function(data) {
                replacePendingMessage(clientId, data.message);
                state.conversationStatus = data.conversation_status || "open";
                state.emptyPolls = 0;
                applyConversationStatus();
                setTyping(false);
                schedulePoll(0);
            }).catch(function(failure) {
                if (isAmbiguousSendFailure(failure)) {
                    markPendingMessageConfirming(clientId);
                    return;
                }
                markPendingMessageFailed(clientId, failure.message || "Message could not be sent.");
                status.textContent = failure.message || "Message could not be sent.";
            }).finally(function() {
                if (state.pendingMessages[clientId]) state.pendingMessages[clientId].transmitting = false;
                state.activeSends = Math.max(0, state.activeSends - 1);
                updateComposer();
                schedulePoll(0);
            });
    }

    function renderDetails() {
        var card = document.createElement("form");
        card.className = "details";
        card.innerHTML = '<h3>Tell us how to reach you</h3><p>Please fill in your contact information before starting the conversation.</p><input class="field detail-name" placeholder="Your name*" required maxlength="120"><input class="field detail-email" type="email" placeholder="Your email*" required maxlength="255"><div class="details-error"></div><button class="details-submit" type="submit">Start conversation</button>';
        card.style.borderTopColor = state.config.color;
        card.querySelector(".details-submit").style.background = state.config.color;
        card.querySelector(".detail-name").value = state.profile.name || "";
        card.querySelector(".detail-email").value = state.profile.email || "";
        card.addEventListener("submit", function(event) {
            event.preventDefault();
            var button = card.querySelector(".details-submit");
            var error = card.querySelector(".details-error");
            state.profile = {
                name: card.querySelector(".detail-name").value.trim(),
                email: card.querySelector(".detail-email").value.trim(),
                phone: state.profile.phone || "",
            };
            if (!state.profile.name || !state.profile.email) {
                error.textContent = "Name and email are required.";
                return;
            }
            writeProfile(state.profile);
            button.disabled = true;
            error.textContent = "";
            createConversation().then(function() {
                state.detailsComplete = true;
                card.remove();
                unlockComposer();
                input.focus();
            }).catch(function(failure) {
                error.textContent = failure.message || "Could not save your details.";
            }).finally(function() {
                button.disabled = false;
            });
        });
        messages.appendChild(card);
    }

    function unlockComposer() {
        locked.textContent = "";
        input.disabled = false;
        emojiButton.disabled = false;
        moreButton.disabled = false;
        locked.style.display = "none";
        updateComposer();
    }

    function lockComposer() {
        input.disabled = true;
        emojiButton.disabled = true;
        moreButton.disabled = true;
        send.classList.remove("ready");
        send.disabled = true;
        locked.textContent = "Complete your contact details to start chatting.";
        locked.style.display = "block";
    }

    function lockClosedConversation() {
        input.disabled = true;
        emojiButton.disabled = true;
        moreButton.disabled = true;
        send.classList.remove("ready");
        send.disabled = true;
        locked.innerHTML = 'This conversation is closed. <button class="reopen-chat" type="button">Continue chat</button>';
        locked.style.display = "block";
        var reopen = locked.querySelector(".reopen-chat");
        if (reopen) reopen.addEventListener("click", reopenConversation);
    }

    function applyConversationStatus() {
        if (state.conversationStatus === "closed") {
            lockClosedConversation();
            return;
        }

        if (state.detailsComplete) {
            unlockComposer();
        }
    }

    function renderInitial(data) {
        applyConfig(data.widget);
        state.realtime = data.realtime || null;
        state.pingToken = data.ping_token || state.pingToken;
        var serverProfile = data.visitor || {};
        state.profile = {
            name: serverProfile.name || state.profile.name || "",
            email: serverProfile.email || state.profile.email || "",
            phone: serverProfile.phone || state.profile.phone || "",
        };
        state.detailsComplete = Boolean(state.profile.name && state.profile.email);
        state.conversationId = data.conversation_id || state.conversationId;
        state.conversationStatus = data.conversation_status || state.conversationStatus;
        state.aiAutoReply = Boolean(data.ai_auto_reply);
        messages.innerHTML = "";
        var welcome = document.createElement("div");
        welcome.className = "welcome";
        welcome.textContent = data.widget.welcome_message;
        messages.appendChild(welcome);
        var initialUnreadAgentMessages = [];
        (data.messages || []).forEach(function(message) {
            appendMessage(message);
            if (message.sender === "agent" && !message.read_at) initialUnreadAgentMessages.push(message);
        });
        registerUnreadAgentMessages(initialUnreadAgentMessages);
        if (state.conversationId) writeStorage(conversationKey, state.conversationId);
        handleProactiveMessages(data.proactive_messages);
        renderCsat(data.csat);
        status.textContent = data.online ? "Team is online" : "Typically replies soon";
        if (state.detailsComplete) {
            writeProfile(state.profile);
            applyConversationStatus();
            if (!state.conversationId) createConversation().catch(function() {
                state.detailsComplete = false;
                lockComposer();
                renderDetails();
            });
        } else {
            lockComposer();
            renderDetails();
        }
        startPolling();
        startVisitorPings();
        scheduleWelcomeNudge(data.widget.welcome_nudge);
    }

    function createConversation() {
        if (state.conversationId && state.detailsComplete) return Promise.resolve(state.conversationId);
        return request("/conversations", {
            name: state.profile.name,
            email: state.profile.email,
        }).then(function(data) {
            state.conversationId = data.conversation_id;
            state.conversationStatus = data.conversation_status || "open";
            writeStorage(conversationKey, state.conversationId);
            startPolling();
            return state.conversationId;
        });
    }

    function reopenConversation() {
        if (!state.conversationId) return;
        request("/conversations/" + state.conversationId + "/reopen", {}, {
            tracking: false,
            proactive: false
        }).then(function(data) {
            state.conversationStatus = data.conversation_status || "open";
            renderCsat(data.csat || {
                show: false,
                rated: false,
                rating: null
            });
            applyConversationStatus();
            schedulePoll(0);
            input.focus();
        }).catch(function(failure) {
            status.textContent = failure.message || "Could not reopen this conversation.";
        });
    }

    function startPolling() {
        clearTimeout(state.polling);
        state.polling = null;
        if (!state.conversationId) return;

        poll();

        if (state.realtime ? .enabled && window.WebSocket) {
            startRealtime();
        }
    }

    function pollingDelay() {
        if (state.conversationStatus === "closed") return 30000;
        if (document.visibilityState !== "visible") return 15000;
        if (!panel.classList.contains("open") || state.view !== "chat") return 10000;
        if (state.emptyPolls <= 6) return 650;
        if (state.emptyPolls <= 16) return 1500;
        return 3000;
    }

    function schedulePoll(delay) {
        clearTimeout(state.polling);
        state.polling = null;
        if (!state.conversationId) return;

        state.polling = setTimeout(function() {
            state.polling = null;
            poll();
        }, typeof delay === "number" ? delay : pollingDelay());
    }

    function startVisitorPings() {
        scheduleVisitorPing(0);
    }

    function visitorPingDelay() {
        return document.visibilityState === "visible" ? 30000 : 60000;
    }

    function scheduleVisitorPing(delay) {
        clearTimeout(state.visitorPingTimer);
        state.visitorPingTimer = setTimeout(ping, typeof delay === "number" ? delay : visitorPingDelay());
    }

    function ping() {
        if (state.activeSends > 0) return scheduleVisitorPing();
        if (state.visitorPingInFlight) return scheduleVisitorPing();
        state.visitorPingInFlight = true;
        request("/ping").then(function(data) {
            state.pingToken = data.ping_token || state.pingToken;
            handleProactiveMessages(data.proactive_messages);
            if (typeof data.online === "boolean") {
                status.textContent = data.online ? "Team is online" : "Typically replies soon";
            }
        }).catch(function() {}).finally(function() {
            state.visitorPingInFlight = false;
            scheduleVisitorPing();
        });
    }

    function poll() {
        if (!state.conversationId || state.pollInFlight) return;
        state.pollInFlight = true;
        request("/conversations/" + state.conversationId + "/poll?after_id=" + state.lastMessageId + "&mark_read=" + (state.readSyncPending ? "1" : "0"), {}, {
                tracking: false,
                proactive: false
            })
            .then(function(data) {
                state.readSyncPending = false;
                state.pingToken = data.ping_token || state.pingToken;
                var incomingMessages = data.messages || [];
                var unreadAgentMessages = [];
                state.emptyPolls = incomingMessages.length > 0 ? 0 : Math.min(100, state.emptyPolls + 1);
                incomingMessages.forEach(function(message) {
                    var appended = appendMessage(message);
                    if (appended && message.sender === "agent") {
                        unreadAgentMessages.push(message);
                        playNotificationSound();
                        maybeNotify(state.config ? .name || "Support Chat", message.body || "New support message");
                    }
                });
                registerUnreadAgentMessages(unreadAgentMessages);
                handleProactiveMessages(data.proactive_messages);
                renderCsat(data.csat);
                state.conversationStatus = data.conversation_status || state.conversationStatus;
                applyConversationStatus();
                renderTyping(data.typing);
                if (typeof data.online === "boolean") {
                    status.textContent = data.online ? "Team is online" : "Typically replies soon";
                }
            }).catch(function() {}).finally(function() {
                state.pollInFlight = false;
                schedulePoll();
            });
    }

    function realtimeUrl() {
        if (!state.realtime ? .enabled || !state.realtime.key) return "";
        var scheme = state.realtime.scheme === "https" ? "wss" : "ws";
        var host = state.realtime.host || window.location.hostname;
        var port = state.realtime.port ? ":" + state.realtime.port : "";
        return scheme + "://" + host + port + "/app/" + encodeURIComponent(state.realtime.key) + "?protocol=7&client=provia-widget&version=1.0&flash=false";
    }

    function realtimeChannel() {
        if (!state.conversationId || !sessionId) return "";
        return "widget-conversation." + state.conversationId + "." + sessionId;
    }

    function subscribeRealtimeChannel() {
        if (!state.realtimeSocket || state.realtimeSocket.readyState !== WebSocket.OPEN || !state.realtimeChannel) return;
        state.realtimeSocket.send(JSON.stringify({
            event: "pusher:subscribe",
            data: {
                channel: state.realtimeChannel
            }
        }));
        state.realtimeSubscribed = true;
    }

    function startRealtime() {
        var url = realtimeUrl();
        var channel = realtimeChannel();
        if (!url || !channel || !window.WebSocket) return;
        if (state.realtimeSocket && state.realtimeChannel === channel && state.realtimeSocket.readyState <= WebSocket.OPEN) return;

        stopRealtime();
        state.realtimeChannel = channel;

        try {
            state.realtimeSocket = new WebSocket(url);
            state.realtimeSocket.addEventListener("open", subscribeRealtimeChannel);
            state.realtimeSocket.addEventListener("message", function(event) {
                var packet;
                try {
                    packet = JSON.parse(event.data);
                } catch (error) {
                    return;
                }

                if (packet.event === "pusher:connection_established") {
                    subscribeRealtimeChannel();
                    return;
                }

                if (packet.channel !== state.realtimeChannel) return;

                if (packet.event === "message.created" || packet.event === "conversation.updated") {
                    poll();
                }
            });
            state.realtimeSocket.addEventListener("close", function() {
                state.realtimeSubscribed = false;
                if (state.conversationId && !state.polling && !state.pollInFlight) schedulePoll(0);
            });
        } catch (error) {
            stopRealtime();
        }
    }

    function stopRealtime() {
        if (state.realtimeSocket) {
            try {
                state.realtimeSocket.close();
            } catch (error) {}
        }
        state.realtimeSocket = null;
        state.realtimeSubscribed = false;
    }

    function setTyping(value) {
        if (!state.conversationId) return;
        var now = Date.now();
        if (value) {
            if (state.typingActive && now - state.lastTypingSentAt < 2500) return;
            state.typingActive = true;
            state.lastTypingSentAt = now;
        } else {
            if (!state.typingActive) return;
            state.typingActive = false;
        }
        request("/conversations/" + state.conversationId + "/typing", {
            typing: value
        }, {
            tracking: false,
            proactive: false
        }).catch(function() {});
    }

    function updateComposer() {
        var hasContent = input.value.trim().length > 0 || state.attachment;
        var ready = Boolean(state.detailsComplete && hasContent);
        send.classList.toggle("ready", ready);
        send.disabled = !ready;
    }

    function pastedFile(event) {
        var items = Array.prototype.slice.call(event.clipboardData ? .items || []);
        var item = items.find(function(clipboardItem) {
            return clipboardItem.kind === "file";
        });
        return item ? .getAsFile ? .() || null;
    }

    function attachComposerFile(file) {
        if (!file) return false;
        var extension = (file.name || "").split(".").pop() ? .toLowerCase();
        var fallbackName = file.type ? .indexOf("image/") === 0 ?
            "pasted-image-" + Date.now() + "." + (extension || "png") :
            "pasted-file-" + Date.now();
        state.attachment = file.name ? file : new File([file], fallbackName, {
            type: file.type || "application/octet-stream"
        });
        selectedFileName.textContent = state.attachment.name;
        selectedFile.classList.add("show");
        attachMenu.classList.remove("open");
        emojiMenu.classList.remove("open");
        updateComposer();
        return true;
    }

    function sendCurrentMessage() {
        var body = input.value.trim();
        if (!state.detailsComplete || (!body && !state.attachment)) return;

        var clientId = "pending-" + uuid();
        var attachment = state.attachment;
        var attachmentName = attachment ? attachment.name : "";
        var replyTo = state.replyTo;
        var optimisticMessage = {
            id: clientId,
            client_id: clientId,
            sender: "visitor",
            body: body,
            reply_to: replyTo ? {
                id: replyTo.id,
                sender: replyTo.label === "your message" ? "visitor" : "agent",
                body: replyTo.preview,
                attachment_name: null
            } : null,
            attachment: attachment ? {
                name: attachment.name,
                mime: attachment.type || "File attachment",
                url: "#"
            } : null,
            sent_at: new Date().toISOString(),
            pending: true,
        };

        state.pendingMessages[clientId] = {
            body: body,
            attachmentName: attachmentName,
            attachment: attachment,
            replyTo: replyTo,
            createdAt: Date.now(),
        };

        appendMessage(optimisticMessage);

        input.value = "";
        state.attachment = null;
        clearReplyTarget();
        fileInput.value = "";
        selectedFile.classList.remove("show");
        updateComposer();
        input.focus();

        transmitWidgetMessage(clientId, body, attachment, replyTo);
    }

    launcher.addEventListener("click", function() {
        var opening = !panel.classList.contains("open");
        setWidgetOpen(opening);
        if (opening && state.bootstrapDegraded) {
            state.bootstrapDegraded = false;
            bootstrapAttempts = 0;
            bootstrap();
        }
        if (opening && state.unreadCount > 0) setWidgetView("chat");
    });
    replyNudge.addEventListener("click", function() {
        setWidgetOpen(true);
        setWidgetView("chat");
    });
    root.querySelectorAll("[data-widget-view]").forEach(function(button) {
        button.addEventListener("click", function() {
            setWidgetView(button.dataset.widgetView);
        });
    });
    welcomeNudge.querySelector(".welcome-nudge-close").addEventListener("click", function(event) {
        event.stopPropagation();
        hideWelcomeNudge();
    });
    optionsButtons.forEach(function(button) {
        button.addEventListener("click", function() {
            var menu = button.nextElementSibling;
            if (!menu || !menu.classList.contains("options-menu")) return;
            var open = !menu.classList.contains("open");
            closeOptionMenus(open ? menu : null);
            menu.classList.toggle("open", open);
            button.setAttribute("aria-expanded", open ? "true" : "false");
        });
    });
    root.querySelectorAll(".option-sound").forEach(function(button) {
        button.addEventListener("click", function() {
            state.soundEnabled = !state.soundEnabled;
            writeStorage(soundKey, state.soundEnabled ? "1" : "0");
            renderOptionStates();
        });
    });
    root.querySelectorAll(".option-notifications").forEach(function(button) {
        button.addEventListener("click", function() {
            state.notificationsEnabled = !state.notificationsEnabled;
            writeStorage(notificationsKey, state.notificationsEnabled ? "1" : "0");
            renderOptionStates();
            if (state.notificationsEnabled && "Notification" in window && Notification.permission === "default") {
                Notification.requestPermission().then(function(permission) {
                    if (permission !== "granted") {
                        state.notificationsEnabled = false;
                        writeStorage(notificationsKey, "0");
                        renderOptionStates();
                    }
                }).catch(function() {});
            }
        });
    });
    root.querySelectorAll(".option-close").forEach(function(button) {
        button.addEventListener("click", function() {
            closeOptionMenus();
            setWidgetOpen(false);
        });
    });
    emojiButton.addEventListener("click", function() {
        emojiMenu.classList.toggle("open");
        attachMenu.classList.remove("open");
    });
    moreButton.addEventListener("click", function() {
        attachMenu.classList.toggle("open");
        emojiMenu.classList.remove("open");
    });
    fileInput.addEventListener("change", function() {
        if (!fileInput.files ? .[0]) {
            state.attachment = null;
            selectedFileName.textContent = "";
        } else {
            attachComposerFile(fileInput.files[0]);
        }
        selectedFile.classList.toggle("show", Boolean(state.attachment));
        attachMenu.classList.remove("open");
        updateComposer();
    });
    $(".remove-file").addEventListener("click", function() {
        state.attachment = null;
        fileInput.value = "";
        selectedFile.classList.remove("show");
        updateComposer();
    });
    replyPreview.querySelector("button").addEventListener("click", clearReplyTarget);
    input.addEventListener("input", function() {
        updateComposer();
        setTyping(true);
        clearTimeout(state.typingTimer);
        state.typingTimer = setTimeout(function() {
            setTyping(false);
        }, 1800);
    });
    input.addEventListener("paste", function(event) {
        var file = pastedFile(event);
        if (!file) return;
        if (attachComposerFile(file)) event.preventDefault();
    });
    input.addEventListener("keydown", function(event) {
        if (event.key !== "Enter" || event.shiftKey || event.isComposing || event.repeat) return;
        event.preventDefault();
        sendCurrentMessage();
    });
    form.addEventListener("submit", function(event) {
        event.preventDefault();
        sendCurrentMessage();
    });
    document.addEventListener("click", function(event) {
        var anyOpen = Array.from(optionsMenus).some(function(menu) {
            return menu.classList.contains("open");
        });
        if (!anyOpen) return;
        if (event.composedPath && event.composedPath().includes(host)) return;
        closeOptionMenus();
    });
    messages.addEventListener("scroll", updateScrollLatestButton, {
        passive: true
    });
    scrollLatest.addEventListener("click", function() {
        scrollMessagesToLatest("smooth");
    });
    if (csatSubmit) {
        csatSubmit.addEventListener("click", function() {
            if (!state.conversationId || !state.csatRating) return;
            csatSubmit.disabled = true;
            request("/conversations/" + state.conversationId + "/rating", {
                rating: state.csatRating,
                feedback: csatFeedback ? csatFeedback.value.trim() : "",
            }).then(function() {
                renderCsat({
                    rated: true
                });
            }).catch(function(failure) {
                status.textContent = failure.message || "Feedback could not be sent.";
            }).finally(function() {
                csatSubmit.disabled = false;
            });
        });
    }

    function fallbackConfig() {
        return {
            name: "Support Chat",
            color: defaultAccentColor,
            position: "bottom-right",
            welcome_message: "We are temporarily reconnecting. Please try again shortly.",
            show_branding: true,
            branding_name: "Live chat",
            branding_url: baseUrl,
            welcome_nudge: {
                enabled: false
            },
            channels: [],
            online: false,
        };
    }

    function bootstrapRetryDelay(attempt) {
        var exponential = Math.min(16000, 1000 * Math.pow(2, Math.max(0, attempt - 1)));
        return exponential + Math.floor(Math.random() * 500);
    }

    function bootstrap() {
        clearTimeout(bootstrapTimer);
        recordDiagnostic("bootstrap_attempt", {
            attempt: bootstrapAttempts + 1
        });
        request("/bootstrap", {}, {
            timeoutMs: 10000
        }).then(function(data) {
            bootstrapAttempts = 0;
            state.bootstrapDegraded = false;
            recordDiagnostic("bootstrap_success");
            renderInitial(data);
        }).catch(function(failure) {
            var code = failure && failure.status || 0;
            recordDiagnostic("bootstrap_failed", {
                status: code,
                attempt: bootstrapAttempts + 1
            });
            if (code === 402 || code === 403 || code === 404 || code === 423) {
                hideWidget();
                return;
            }
            bootstrapAttempts += 1;
            if (bootstrapAttempts <= 4) {
                bootstrapTimer = window.setTimeout(bootstrap, bootstrapRetryDelay(bootstrapAttempts));
                return;
            }

            // Keep a visible launcher after bounded retries. The next user
            // interaction can still be used once the API becomes reachable.
            state.bootstrapDegraded = true;
            applyConfig(fallbackConfig());
            status.textContent = "Temporarily unavailable. Reconnecting…";
        });
    }

    bootstrap();
})();