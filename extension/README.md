# Essora Browser Extension (Chrome / Edge / Firefox MV3)

AdGuard-inspired Manifest V3 companion extension for **Essora**, supporting both Chromium (Chrome / Edge) and Mozilla Firefox.

## Build & Verify
```powershell
git clone https://github.com/sourcexex/Essora.git
cd Essora
npm run ext:build          # Chrome/Edge -> extension/dist
npm run ext:build:firefox  # Firefox -> extension/dist-firefox + extension/essora-firefox.xpi
npm run ext:build:all      # Build both targets
npm run ext:test           # Verify Chrome/Edge build
npm run ext:test:firefox   # Verify Firefox build + XPI archive
```

## Load Unpacked in Chrome / Edge
1. Open `chrome://extensions` (Chrome) or `edge://extensions` (Edge).
2. Enable **Developer mode** (开发者模式).
3. Click **Load unpacked** (加载已解压的扩展程序) and select `Essora\extension\dist`.
4. *(Optional for Userscripts)* On Chrome 138+, open the extension's **Details** page and turn on **Allow User Scripts**.

## Load in Firefox
1. **Temporary Add-on (standard Firefox)**:
   - Open `about:debugging#/runtime/this-firefox`.
   - Click **Load Temporary Add-on…** (临时载入附加组件…).
   - Select `Essora\extension\dist-firefox\manifest.json`.
   - Click the Essora icon and grant site access (`http://*/*`, `https://*/*`) if prompted by Firefox MV3.
2. **Packaged `.xpi` (Firefox Developer Edition / Nightly with `xpinstall.signatures.required = false`)**:
   - Drag and drop `Essora\extension\essora-firefox.xpi` into Firefox, or install via `about:addons`.
3. **Optional — Exact DNR rule IDs in Filtering Log**:
   - Open `about:config` and set `extensions.dnr.feedback` to `true`.
   - *(Note: Even without this flag, Essora automatically records blocked requests via observe-only `webRequest.onErrorOccurred`.)*
4. **Optional — Userscripts**:
   - Open Essora **Options → 扩展脚本 / Userscripts** and click **授予用户脚本权限 / Grant Permission**.
