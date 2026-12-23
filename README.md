# ZLT P11H Router Tools | For Dialog Axiata Modified Firmware

A lightweight Chrome extension that adds an in-page navigation toolbar to the Dialog ZLT/P11 router web interface.

Some ISPs hide or block direct access to certain router settings pages. This extension restores quick access using the router's own internal navigation API.

---

## ✨ Features

- **Adds a clean, floating toolbar** directly inside the router interface
- **Category rail** with 8 groups: Cell, Net, Wi-Fi, FW, VPN, Diag, Sys, Voice
- **Flyout panel** per category with one-click access to 101 pages, including routes
  the firmware's own menu omits
- **Hidden-page markers** flag routes your account's menu removes
- **No redirects** to external servers
- **No modification** to router firmware or backend
- Works only on `http://192.168.8.1` (ZLT/P11 default UI)

---

## 🧩 Why This Exists

Some Dialog/ISP firmware versions hide or block UI pages that still exist internally on the router. The router accepts a special backend command:

```
/reqproc/proc_get?cmd=set_hash&hash=<page>
```

This extension simply exposes those pages again by creating UI buttons that send the correct command.

---

## 📦 Installation (Manual)

Because this is a local extension, you can install it manually on Chrome or Firefox.

### Chrome / Chromium / Edge / Brave
1. **Download or clone** this repository
2. Open your browser and go to `chrome://extensions/` (or equivalent for your browser)
3. Enable **Developer mode** (top-right toggle)
4. Click **Load unpacked**
5. Select the folder containing `manifest.json`

### Firefox
1. **Download or clone** this repository
2. Open Firefox and go to `about:debugging#/runtime/this-firefox`
3. Click **Load Temporary Add-on...**
4. Select the `manifest.json` file inside the downloaded folder

## 💡 How to Use

1. Log in to your router at `192.168.8.1`
2. After login, the category rail appears on the right side
3. Click a category to open its flyout, then click a page
4. Press `Esc` or click outside to close the panel

### The extension does NOT:

- Save passwords
- Store cookies
- Inject scripts into non-router sites
- Send data externally

---

## 🔒 Security & Safety

- Code runs **only** on `http://192.168.8.1/*`
- Read-only: only same-origin requests to the router's own API
- No network activity other than the router's own API
- No analytics or tracking
- **Fully open-source**

---

## 🛠 Compatibility

Tested on:

- **ZLT/P11 routers**
- **Chrome, Chromium, Brave, Edge** (Chromium-based)
- **Mozilla Firefox** (v109+)
- **Dialog ISP firmware** (others may work)

Page availability differs between firmware builds. If a listed entry does
not exist on your router, the router simply stays on its default view.

## 🧵 Extra

CLI Tool

A **Bash CLI toolkit** for automating router operations via command line. Especially useful in low signal areas where cell towers frequently change, causing disconnections and unstable connections.(so you don't have to manually login to the WebUI every time the cell changes)

### Usage:
```bash
cd cli/
chmod +x p11h.sh
./p11h.sh
```

Commands:

```bash
./p11h.sh status
./p11h.sh lockinfo
./p11h.sh lock <earfcn> <pci>
./p11h.sh unlock
./p11h.sh reboot
./p11h.sh operator-password [imei]
```

`operator-password` derives the `Operator` web-account password from the 15-digit IMEI. If no IMEI is passed it reads the router's IMEI from its unauthenticated status API (no login required).

> **Requirements:** `curl` and basic Unix tools. Tested on Linux.

---

## 🔑 Operator Password Generator (Browser)

**Live:** [kawishkamd.github.io/p11-router-tools](https://kawishkamd.github.io/p11-router-tools/)

You can also open `docs/index.html` locally in any browser. No install or server needed. Enter the router's 15-digit IMEI to get the `Operator` account password.

- Runs entirely in the browser; the IMEI is never sent anywhere or stored.
- Works offline.
- Hosted on GitHub Pages from `main` / `/docs`.

---

## ☕ Support

If this extension helped you access hidden settings on your router, please consider supporting the project:

- **Ko-fi:** [Buy me a coffee on Ko-fi](https://ko-fi.com/kayz)

---

## 📄 License

This project is open-source. Feel free to fork, modify, and distribute.

---

## 🤝 Contributing

Found a bug or want to add a feature? Pull requests are welcome!

---

## ⚠️ Disclaimer

This extension is provided as-is with no warranty. Use at your own risk. The author is not responsible for any damage to your router or network configuration.

![preview](preview.jpeg)