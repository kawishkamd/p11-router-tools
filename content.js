(function () {
  "use strict";

  if (window.__p11ToolbarLoaded) return;
  window.__p11ToolbarLoaded = true;

  var ORIGIN = location.origin;

  /* ------------------------------------------------------------------ *
   * Catalog
   *   [hash, label, category]
   *   Routes are best-effort across firmware variants; an unknown hash
   *   just leaves the router on its default view.
   * ------------------------------------------------------------------ */

  var CATS = [
    ["cell", "Cell"],
    ["net", "Net"],
    ["wifi", "Wi-Fi"],
    ["fw", "FW"],
    ["vpn", "VPN"],
    ["diag", "Diag"],
    ["sys", "Sys"],
    ["voice", "Voice"]
  ];

  var PAGES = [
    ["#net_lockpci", "Cell Lock", "cell"],
    ["#frequency", "Frequency Lock", "cell"],
    ["#ncell_info", "Neighbor Cells", "cell"],
    ["#lock_cell", "Cell List", "cell"],
    ["#net_select", "Network Select", "cell"],
    ["#network_scanning", "PLMN Scan", "cell"],
    ["#unlock_cell", "Unlock Cell", "cell"],
    ["#imsi_clear", "Clear IMSI", "cell"],
    ["#unlock", "SIM Unlock", "cell"],
    ["#pin_management", "SIM PIN", "cell"],

    ["#apn_setting", "APN Profiles", "net"],
    ["#setapn_1", "APN 2", "net"],
    ["#setapn_2", "APN 3", "net"],
    ["#wan_mode", "WAN Mode", "net"],
    ["#static_ip", "Static IP Bind", "net"],
    ["#route_settings", "Static Routes", "net"],
    ["#postroute", "Pass Route", "net"],
    ["#remoteLogin", "WAN HTTP", "net"],
    ["#httpsPort", "WAN HTTPS", "net"],
    ["#ddns", "DDNS", "net"],
    ["#traffic_alert", "Data Cap", "net"],

    ["#wifi_main", "Main SSID", "wifi"],
    ["#wifi_advance", "Radio Advanced", "wifi"],
    ["#setssid", "SSID 1", "wifi"],
    ["#setssid_2", "SSID 2", "wifi"],
    ["#setssid_3", "SSID 3", "wifi"],
    ["#wps", "WPS", "wifi"],
    ["#mac_filter", "MAC Filter", "wifi"],
    ["#station_info", "Clients", "wifi"],
    ["#hotsporServer", "Hotspot/RADIUS", "wifi"],
    ["#wifiSwitch", "Wi-Fi Switch", "wifi"],
    ["#w13Setting", "Radio 2", "wifi"],
    ["#w13Wps", "Radio 2 WPS", "wifi"],

    ["#port_filter", "Port Filter", "fw"],
    ["#port_map", "Port Map", "fw"],
    ["#port_forward", "Port Forward", "fw"],
    ["#rate_limit", "Per-Device Limit", "fw"],
    ["#upnp", "UPnP", "fw"],
    ["#dmz", "DMZ", "fw"],
    ["#nat", "NAT / ALG", "fw"],
    ["#ddos", "DDoS", "fw"],
    ["#access_control", "Access Control", "fw"],
    ["#parents_control", "Parental", "fw"],
    ["#parental_control", "Parental alt", "fw"],
    ["#flow_setting", "QoS Flow", "fw"],
    ["#main_url_filter", "URL Filter", "fw"],
    ["#url_filter_1", "URL Filter 1", "fw"],
    ["#url_filter_2", "URL Filter 2", "fw"],
    ["#import_export", "FW Import/Export", "fw"],

    ["#l2tp", "L2TP", "vpn"],
    ["#pptp", "PPTP", "vpn"],
    ["#gre_set", "GRE", "vpn"],
    ["#advance_l2tp", "L2TP Advanced", "vpn"],

    ["#tcpdump", "TCPDump", "diag"],
    ["#send_at", "AT Command", "diag"],
    ["#one_key_export", "One-Key Export", "diag"],
    ["#log_export", "Log Export", "diag"],
    ["#system_log", "System Log", "diag"],
    ["#logs", "Logs", "diag"],
    ["#voip_log", "VoIP Log", "diag"],
    ["#ping", "Ping", "diag"],
    ["#trace", "Traceroute", "diag"],
    ["#trap", "SNMP Trap", "diag"],

    ["#system_service", "Telnet/SSH/ADB", "sys"],
    ["#tr069config", "TR-069 ACS", "sys"],
    ["#tr069_log", "TR-069 Log", "sys"],
    ["#backup_data", "Config Backup", "sys"],
    ["#system_upgrade", "Firmware Upload", "sys"],
    ["#ota_upgrade", "OTA Upgrade", "sys"],
    ["#time_setting", "Time / NTP", "sys"],
    ["#reboot", "Reboot", "sys"],
    ["#restore_factory_setting", "Factory Reset", "sys"],
    ["#modify_password", "Change Password", "sys"],
    ["#change_user_password", "Change Creds", "sys"],
    ["#system_check", "System Check", "sys"],
    ["#dhcp1_settings", "DHCP 1", "sys"],
    ["#dhcp2_settings", "DHCP 2", "sys"],
    ["#router_setting", "LAN / IDU IP", "sys"],
    ["#device_settings", "Device Settings", "sys"],
    ["#reset_protection_password", "Reset Phone Pwd", "sys"],
    ["#auto_poweroff", "Auto Power Off", "sys"],
    ["#dormancy_time", "Sleep Timer", "sys"],
    ["#home", "Home", "sys"],
    ["#setting", "Quick Setup", "sys"],

    ["#ussd", "USSD", "voice"],
    ["#sms", "SMS Inbox", "voice"],
    ["#sim_messages", "SIM SMS", "voice"],
    ["#sms_setting", "SMS Settings", "voice"],
    ["#sms_ussd", "USSD alt", "voice"],
    ["#phonebook", "Phonebook", "voice"],
    ["#sipServer", "SIP Server", "voice"],
    ["#volte", "VoLTE", "voice"],
    ["#volte_apn", "VoLTE APN", "voice"],
    ["#digitmap", "Digitmap", "voice"],
    ["#hotline", "Hotline", "voice"],
    ["#uri_type", "URI Type", "voice"],
    ["#wb_mode", "WB Mode", "voice"],
    ["#polarity_reversal", "Line Reversal", "voice"],
    ["#voip_advanced", "VoIP Advanced", "voice"],
    ["#voice_call_type", "Call Type", "voice"],
    ["#monitor", "SIP ALG", "voice"]
  ];

  /* ------------------------------------------------------------------ *
   * Hide masks
   *   tz_web_page_hide  -> hideItemsBitList
   *   tz_web_user_hide  -> hideUserItemsBitList
   *
   * The two lists are not a simple shift of each other (the firmware omits
   * HIDE_APNMODE and reorders NAT/SETSSID in the user list), so keep them
   * as separate tables and update both together.
   * ------------------------------------------------------------------ */

  var PAGE_BITS = {
    FREQUENCY: 0, PHONEBOOK: 1, TR069: 2, SYSTEM_SECURITY: 3,
    SYSTEM_UPGRADE: 4, MNC_MCC: 5, POST_ROUTE: 6, DDOS: 7, WPS: 8,
    TRAFFIC_SMS: 9, CONFIGURATION: 10, OTA_UPDATE: 11, CELL_LOCK: 12,
    STATIC_IP: 13, ROUTE_SETTINGS: 14, ACCESS_CONTROL: 15, DDNS: 16,
    BACKUP_DATA: 17, PIN_MANAGEMENT: 18, SETSSID: 19, USSD: 20,
    HIDE_DHCP1: 21, HIDE_DHCP2: 22, HIDE_APNMODE: 23, VOLTE: 24,
    WEP: 25, NAT: 26, HIDE_APN1: 27, HIDE_APN2: 28, HIDE_APN: 29,
    SETSSID_2: 30, VOLTE_APN: 31, HIDE_REMOTELOGIN: 32, DIGITMAP: 33,
    HOTLINE: 34, VOLTE_SETTINGS: 35, URI_TYPE: 36, SETSSID_3: 37,
    HIDE_CHINESE: 38, HIDE_LOGS: 39, HIDE_SIPSERVER: 40, HIDE_GSM: 41,
    HIDE_L2TP: 42, HIDE_COUNTRY: 43, HIDE_FLOW_SETTING: 44, HIDE_TDS: 45,
    HIDE_ALG: 46, HIDE_LINE_REVERSAl: 47, HIDE_URL_FILTER_1: 48,
    HIDE_URL_FILTER_2: 49, HIDE_URL_FILTER_ALL: 50,
    HIDE_VOICE_CALL_TYPE: 51, HIDE_WB_MODE: 52, HIDE_NETWORK_SELECT: 53,
    HIDE_WAN_MODE: 54, HIDE_CURRENT_PIN: 55, HIDE_SMS: 56,
    HIDE_SMS_SETTINGS: 57, HIDE_SIPSERVER_SWITCH: 58, HIDE_SIPSERVER_APN: 59,
    HIDE_DHCP_DNS2: 60, HIDE_VOIP_VERSION: 61, HIDE_SCAN_PLMN: 62,
    HIDE_HTTPS_SETTINGS: 63, HIDE_VPN_SETTINGS: 64, HIDE_SLEEP_SETTINGS: 65,
    NAT1: 66, NAT2: 67, HIDE_VOIP_ADVANCE: 68, HIDE_OTA_UPGRADE: 69,
    HIDE_DORMANCY_TIME: 70, HIDE_WAN_CONTROL: 72, HIDE_PARENT_CONTROL: 73,
    HIDE_LOCK_CELL: 74, WAN_RESTRICTION: 75, HIDE_LOCK_IMSI: 76,
    HIDE_GRE_SETTING: 77, HIDE_PARANTS_CONTROL: 78, HIDE_LOG_EXPORT: 79,
    HIDE_VOIP_LOG: 80, HIDE_APN_INPUT: 81, HIDE_TRAFFIC_WAN: 84,
    HIDE_NCELL_INFO: 107
  };

  var USER_BITS = {
    FREQUENCY: 0, PHONEBOOK: 1, TR069: 2, SYSTEM_SECURITY: 3,
    SYSTEM_UPGRADE: 4, MNC_MCC: 5, POST_ROUTE: 6, DDOS: 7, WPS: 8,
    TRAFFIC_SMS: 9, CONFIGURATION: 10, OTA_UPDATE: 11, CELL_LOCK: 12,
    STATIC_IP: 13, ROUTE_SETTINGS: 14, ACCESS_CONTROL: 15, DDNS: 16,
    BACKUP_DATA: 17, PIN_MANAGEMENT: 18, USSD: 19, NAT: 20,
    HIDE_DHCP1: 21, HIDE_DHCP2: 22, HIDE_APN1: 23, HIDE_APN2: 24,
    HIDE_APN: 25, NET_SELECT: 26, SETSSID_2: 27, WEP: 28, VOLTE: 29,
    VOLTE_APN: 30, HIDE_REMOTELOGIN: 31, DIGITMAP: 32, HOTLINE: 33,
    VOLTE_SETTINGS: 34, URI_TYPE: 35, SETSSID_3: 36, SETSSID: 37,
    HIDE_LOGS: 38, HIDE_SIPSERVER: 39, HIDE_GSM: 40, HIDE_L2TP: 41,
    HIDE_COUNTRY: 42, HIDE_FLOW_SETTING: 43, HIDE_TDS: 44, HIDE_ALG: 45,
    HIDE_LINE_REVERSAl: 46, HIDE_URL_FILTER_1: 47, HIDE_URL_FILTER_2: 48,
    HIDE_URL_FILTER_ALL: 49, HIDE_VOICE_CALL_TYPE: 50, HIDE_WB_MODE: 51,
    HIDE_NETWORK_SELECT: 52, HIDE_WAN_MODE: 53, HIDE_CURRENT_PIN: 54,
    HIDE_SMS: 55, HIDE_SMS_SETTINGS: 56, HIDE_SIPSERVER_SWITCH: 57,
    HIDE_SIPSERVER_APN: 58, HIDE_DHCP_DNS2: 59, HIDE_VOIP_VERSION: 60,
    HIDE_SCAN_PLMN: 61, HIDE_HTTPS_SETTINGS: 62, HIDE_VPN_SETTINGS: 63,
    HIDE_SLEEP_SETTINGS: 64, NAT1: 65, NAT2: 66, HIDE_VOIP_ADVANCE: 67,
    HIDE_OTA_UPGRADE: 68, HIDE_DORMANCY_TIME: 69, HIDE_WAN_CONTROL: 71,
    HIDE_PARENT_CONTROL: 72, HIDE_LOCK_CELL: 73, WAN_RESTRICTION: 74,
    HIDE_LOCK_IMSI: 75, HIDE_GRE_SETTING: 76, HIDE_PARANTS_CONTROL: 77,
    HIDE_LOG_EXPORT: 78, HIDE_VOIP_LOG: 79, HIDE_APN_INPUT: 80,
    HIDE_TRAFFIC_WAN: 83, HIDE_NCELL_INFO: 106
  };

  /*
   * Which menu entries the vendor UI removes, mirrored from bindHideData()
   * in the firmware's js/service.js. Only bits that remove a whole menu
   * entry are listed; bits that hide an option inside a page (WEP, NAT1/2,
   * HIDE_COUNTRY, HIDE_TDS, URL filter tabs, ...) are left out on purpose.
   *
   *   [bit, rule, hashes]
   *   rule "set":   entry removed when the bit is 1
   *   rule "clear": entry removed when the bit is 0 (the bit means "show";
   *                 the firmware checks these bits that way despite the
   *                 HIDE_ names)
   *   rule "clearUser": as "clear", but checked only for account power 3
   *
   * Account power 2 reads tz_web_page_hide, power 3 reads tz_web_user_hide.
   * Other account levels are not masked by these bits.
   */
  var HIDE_RULES = [
    ["CELL_LOCK", "set", ["#net_lockpci"]],
    ["FREQUENCY", "set", ["#frequency"]],
    ["TR069", "set", ["#tr069config"]],
    ["PIN_MANAGEMENT", "set", ["#pin_management"]],
    ["NAT", "set", ["#nat"]],
    ["BACKUP_DATA", "set", ["#backup_data"]],
    ["HIDE_REMOTELOGIN", "set", ["#remoteLogin"]],
    ["ROUTE_SETTINGS", "set", ["#route_settings"]],
    ["USSD", "set", ["#ussd"]],
    ["DDNS", "set", ["#ddns"]],
    ["ACCESS_CONTROL", "set", ["#access_control"]],
    ["STATIC_IP", "set", ["#static_ip"]],
    ["DDOS", "set", ["#ddos"]],
    ["HIDE_APN", "set", ["#apn_setting"]],
    ["POST_ROUTE", "set", ["#postroute"]],
    ["HIDE_LOGS", "set", ["#logs"]],
    ["SYSTEM_UPGRADE", "set", ["#system_upgrade"]],
    ["VOLTE_APN", "set", ["#volte_apn"]],
    ["HIDE_WB_MODE", "set", ["#wb_mode"]],
    ["HIDE_ALG", "set", ["#monitor"]],
    ["DIGITMAP", "set", ["#digitmap"]],
    ["HOTLINE", "set", ["#hotline"]],
    ["HIDE_LINE_REVERSAl", "set", ["#polarity_reversal"]],
    ["URI_TYPE", "set", ["#uri_type"]],
    ["HIDE_SIPSERVER", "set", ["#sipServer"]],
    ["VOLTE", "set", ["#volte"]],
    ["WPS", "set", ["#wps", "#w13Wps"]],
    ["SETSSID", "set", ["#setssid"]],
    ["SETSSID_2", "set", ["#setssid_2"]],
    ["SETSSID_3", "set", ["#setssid_3"]],
    ["HIDE_NETWORK_SELECT", "set", ["#net_select"]],
    ["HIDE_APN1", "set", ["#setapn_1"]],
    ["HIDE_APN2", "set", ["#setapn_2"]],
    ["HIDE_DHCP1", "set", ["#dhcp1_settings"]],
    ["HIDE_DHCP2", "set", ["#dhcp2_settings"]],

    ["HIDE_FLOW_SETTING", "clear", ["#flow_setting"]],
    ["HIDE_URL_FILTER_1", "clear", ["#url_filter_1"]],
    ["HIDE_URL_FILTER_2", "clear", ["#url_filter_2"]],
    ["HIDE_L2TP", "clear", ["#advance_l2tp"]],
    ["HIDE_VOICE_CALL_TYPE", "clear", ["#voice_call_type"]],
    ["HIDE_WAN_MODE", "clear", ["#wan_mode"]],
    ["HIDE_SCAN_PLMN", "clear", ["#network_scanning"]],
    ["HIDE_NCELL_INFO", "clear", ["#ncell_info"]],
    ["HIDE_HTTPS_SETTINGS", "clear", ["#httpsPort"]],
    ["HIDE_SLEEP_SETTINGS", "clear", ["#auto_poweroff"]],
    ["HIDE_VOIP_ADVANCE", "clear", ["#voip_advanced"]],
    ["HIDE_OTA_UPGRADE", "clear", ["#ota_upgrade"]],
    ["HIDE_DORMANCY_TIME", "clear", ["#dormancy_time"]],
    // The firmware detaches the single nav item (id "unlock_cell") that both
    // of these pages live under, so mark both.
    ["HIDE_LOCK_CELL", "clear", ["#lock_cell", "#unlock_cell"]],
    ["HIDE_LOCK_IMSI", "clear", ["#imsi_clear"]],
    ["HIDE_GRE_SETTING", "clear", ["#gre_set"]],
    ["HIDE_VOIP_LOG", "clear", ["#voip_log"]],
    ["HIDE_SMS_SETTINGS", "clear", ["#sms_setting"]],
    ["HIDE_LOG_EXPORT", "clearUser", ["#log_export"]]
  ];

  // Entries the vendor UI always removes for a given account power.
  var POWER_HIDDEN = {
    "2": ["#one_key_export", "#voip_log", "#tr069_log"],
    "3": ["#one_key_export", "#tr069_log"]
  };
  var NON_ADMIN_HIDDEN = ["#system_service", "#trap", "#system_check"];

  var hiddenPages = Object.create(null);

  /* ------------------------------------------------------------------ *
   * Router helpers
   * ------------------------------------------------------------------ */

  function rget(qs) {
    return fetch(ORIGIN + "/reqproc/proc_get?isTest=false&" + qs, {
      credentials: "include",
      cache: "no-store",
      headers: { "X-Requested-With": "XMLHttpRequest" }
    }).then(function (r) { return r.text(); }).then(parseJson);
  }

  function parseJson(t) {
    if (!t) return {};
    try { return JSON.parse(t); } catch (e) { return { raw: t }; }
  }

  function go(hash) {
    var api = ORIGIN + "/reqproc/proc_get?isTest=false&cmd=set_hash&hash=" + hash;
    var navigated = false;
    function navigate() {
      if (navigated) return;
      navigated = true;
      window.location.href = ORIGIN + "/index.html?t=" + Date.now() + "#" + hash;
    }
    // Don't let a stalled set_hash trap the user on the current page.
    setTimeout(navigate, 700);
    fetch(api, { credentials: "include" })
      .catch(function () {})
      .finally(navigate);
  }

  // Returns a bit tester for a hex mask. Like the vendor's parseHex, an
  // empty mask reads as all zeros. Returns null if the mask is unusable.
  function maskReader(hex) {
    var v;
    try { v = BigInt("0x" + (hex || "0")); } catch (e) { return null; }
    return function (bit) { return ((v >> BigInt(bit)) & 1n) === 1n; };
  }

  function computeHidden(power, d) {
    var out = [];
    var add = function (list) { if (list) out.push.apply(out, list); };

    if (power === "2" || power === "3") {
      var isUser = power === "3";
      var field = isUser ? d.tz_web_user_hide : d.tz_web_page_hide;
      var bits = isUser ? USER_BITS : PAGE_BITS;
      var read = typeof field === "string" ? maskReader(field) : null;
      if (read) {
        HIDE_RULES.forEach(function (r) {
          if (r[1] === "clearUser" && !isUser) return;
          var idx = bits[r[0]];
          if (idx === undefined) return;
          var on = read(idx);
          if (r[1] === "set" ? on : !on) add(r[2]);
        });
      }
      add(POWER_HIDDEN[power]);
    }

    // Powers other than 2/3 get no bit-based masking, but the unconditional
    // removals below still apply (power 4 is a valid account level).
    if (power !== "1") {
      add(NON_ADMIN_HIDDEN);
      if (d.hide_at_send !== undefined && d.hide_at_send !== "yes") add(["#send_at"]);
    }
    if (power !== "3") add(["#modify_password"]);

    return out;
  }

  function loadHidden() {
    return Promise.all([
      rget("cmd=tz_account_power"),
      rget("cmd=tz_web_user_hide,tz_web_page_hide,hide_at_send&multi_data=1")
    ]).then(function (res) {
      var power = res[0] && res[0].tz_account_power;
      var d = res[1];
      var p = power === undefined || power === null ? "" : String(power);
      // Not logged in, unknown power, or an unparsable response:
      // mark nothing rather than guess. Power 4 is a valid account level
      // (permissionTorD) but is not masked by either hide list.
      if (["1", "2", "3", "4"].indexOf(p) === -1) return;
      if (!d || typeof d !== "object" || d.raw) return;
      if (p === "2" || p === "3") {
        var mask = p === "3" ? d.tz_web_user_hide : d.tz_web_page_hide;
        if (typeof mask !== "string") return;
      }
      hiddenPages = Object.create(null);
      computeHidden(p, d).forEach(function (h) {
        hiddenPages[h] = true;
      });
      if (open) renderPanel();
    }).catch(function () {});
  }

  /* ------------------------------------------------------------------ *
   * UI
   * ------------------------------------------------------------------ */

  var bar = null;
  var panel = null;
  var activeCat = null;
  var open = false;
  var globalsBound = false;

  function shouldInject() {
    var url = location.href;
    var hash = location.hash;
    if (url.indexOf("index.html") === -1) return false;
    if (!hash || hash === "#" || hash.length < 2) return false;
    if (hash.indexOf("index_status") !== -1) return false;
    if (hash.indexOf("login") !== -1) return false;
    return true;
  }

  function alreadyInjected() { return document.getElementById("p11-toolbar"); }

  function buildRail() {
    var el = document.createElement("div");
    el.id = "p11-toolbar";

    CATS.forEach(function (c) {
      var btn = document.createElement("button");
      btn.className = "p11-cat";
      btn.dataset.cat = c[0];
      btn.textContent = c[1];
      btn.title = c[1];
      el.appendChild(btn);
    });

    var support = document.createElement("a");
    support.href = "https://ko-fi.com/kayz";
    support.target = "_blank";
    support.rel = "noopener noreferrer";
    support.id = "p11-support-btn";
    support.textContent = "Support \u2615";
    el.appendChild(support);

    return el;
  }

  function buildPanel() {
    var el = document.createElement("div");
    el.id = "p11-panel";
    el.innerHTML =
      '<div class="p11-head">' +
        '<span class="p11-title">Toolbar</span>' +
        '<button class="p11-close" title="Close">&times;</button>' +
      '</div>' +
      '<div class="p11-body"></div>';
    return el;
  }

  function removeToolbar() {
    open = false;
    var existingBar = document.getElementById("p11-toolbar");
    if (existingBar) existingBar.remove();
    var existingPanel = document.getElementById("p11-panel");
    if (existingPanel) existingPanel.remove();
    bar = null;
    panel = null;
  }

  function injectToolbar() {
    if (!shouldInject()) return;
    if (alreadyInjected()) return;

    var orphanPanel = document.getElementById("p11-panel");
    if (orphanPanel) orphanPanel.remove();

    bar = buildRail();
    panel = buildPanel();
    document.body.appendChild(bar);
    document.body.appendChild(panel);

    bar.addEventListener("click", function (e) {
      var btn = e.target.closest("button.p11-cat");
      if (!btn) return;
      e.stopPropagation();
      var cat = btn.dataset.cat;
      if (open && activeCat === cat) { closePanel(); return; }
      activeCat = cat;
      open = true;
      try { sessionStorage.setItem("p11cat", cat); } catch (err) {}
      renderPanel();
    });

    panel.addEventListener("click", function (e) {
      if (e.target.closest(".p11-close")) { e.stopPropagation(); closePanel(); return; }
      e.stopPropagation();

      var item = e.target.closest(".p11-item");
      if (item) go(item.dataset.hash.slice(1));
    });

    if (!globalsBound) {
      globalsBound = true;

      // Capture phase so a vendor handler that stops propagation can't
      // keep the panel open.
      document.addEventListener("click", function (e) {
        if (!open) return;
        if (e.target.closest("#p11-toolbar") || e.target.closest("#p11-panel")) return;
        closePanel();
      }, true);

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && open) closePanel();
      });
    }

    var saved = null;
    try { saved = sessionStorage.getItem("p11cat"); } catch (err) {}

    var current = location.hash;
    var match = PAGES.filter(function (p) { return p[0] === current; })[0];
    if (match) {
      activeCat = match[2];
    } else if (saved && CATS.some(function (c) { return c[0] === saved; })) {
      activeCat = saved;
    }

    renderPanel();
    loadHidden();
  }

  function closePanel() {
    open = false;
    if (panel) panel.classList.remove("open");
    if (bar) {
      Array.prototype.forEach.call(bar.querySelectorAll(".p11-cat"), function (b) {
        b.classList.remove("active");
      });
    }
  }

  function setTitle(t) {
    var el = panel.querySelector(".p11-title");
    if (el) el.textContent = t;
  }

  function renderPanel() {
    if (!panel || !bar) return;

    Array.prototype.forEach.call(bar.querySelectorAll(".p11-cat"), function (b) {
      b.classList.toggle("active", open && b.dataset.cat === activeCat);
    });

    if (!open || !activeCat) { panel.classList.remove("open"); return; }
    panel.classList.add("open");

    var name = CATS.filter(function (c) { return c[0] === activeCat; })[0][1];
    setTitle(name);

    var items = PAGES.filter(function (p) { return p[2] === activeCat; });
    var current = location.hash;
    var body = panel.querySelector(".p11-body");
    body.innerHTML = "";

    var grid = document.createElement("div");
    grid.className = "p11-grid";

    var anyHidden = false;
    items.forEach(function (p) {
      var b = document.createElement("button");
      b.className = "p11-item";
      if (hiddenPages[p[0]]) { b.classList.add("hid"); anyHidden = true; }
      if (p[0] === current) b.classList.add("cur");
      b.dataset.hash = p[0];
      b.title = p[0] +
        (hiddenPages[p[0]] ? "  (not in the router's menu for your account)" : "");
      b.textContent = p[1];
      grid.appendChild(b);
    });

    body.appendChild(grid);

    if (anyHidden) {
      var legend = document.createElement("div");
      legend.className = "p11-legend";
      var mark = document.createElement("span");
      mark.className = "p11-legend-mark";
      legend.appendChild(mark);
      legend.appendChild(document.createTextNode("hidden from your account's menu"));
      body.appendChild(legend);
    }
  }

  /* ------------------------------------------------------------------ *
   * Lifecycle
   * ------------------------------------------------------------------ */

  function syncToolbar() {
    if (!shouldInject()) {
      removeToolbar();
      return;
    }
    if (!alreadyInjected()) {
      injectToolbar();
      return;
    }
    if (open) renderPanel();
  }

  syncToolbar();

  window.addEventListener("hashchange", syncToolbar);

  var observer = new MutationObserver(function () {
    if (!alreadyInjected() && shouldInject()) injectToolbar();
  });
  observer.observe(document.body, { childList: true, subtree: true });

})();
