# VELO FIT

A mobile-first, dependency-free bicycle setup assistant. 自行車人體工學、胎壓參考與個人設定車庫工具。

## Features / 功能

- Quick mode / 快速模式：依騎士尺寸得到座高起始值與座艙粗估檢查，以輪胎尺寸及體重查胎壓參考。
- Detailed mode / 詳細模式：比較把立長度、角度、墊圈及前後輪壓力限制。
- Bike garage / 個人車庫：儲存及載入不同自行車設定。
- Eight bike categories / 八種車型指南，支援手機主畫面網頁 App。
- No external API, account, server, or build step. 設定儲存在當前瀏覽器；不會由應用程式上傳到伺服器。

## Run locally / 本機執行

Requires only a static web server. No package installation.

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. To run the numerical tests (Node.js 18+):

```sh
node --test tests/*.test.js
```

The application may be hosted on any static HTTPS host. On iPhone, open it in Safari and select Share → Add to Home Screen. Other mobile browsers offer similar options where supported. The web application requires the host to be reachable; offline operation is not claimed.

## Calculation references / 計算依據

- [Giant: adjusting your saddle](https://www.giant-bicycles.com/tw/adjusting-your-saddle): inseam × 0.883 is a starting measurement, from bottom bracket center to saddle top.
- [Cycling UK: bike sizing](https://www.cyclinguk.org/cycle-magazine/size-bike-need): simple cockpit-check guidance, not an exact stem prescription.
- [Schwalbe technical information, 2015, p. 37](https://www.schwalbe.com/media/32/85/58/1694006374/Schwalbe-TechInfo-2015_GB.pdf#page=37): common tire-pressure reference values.
- [ENVE paved tire pressure](https://enve.com/pages/road-paved-tire-pressure) and [gravel tire pressure](https://enve.com/pages/gravel-dirt): reference values for supported tubeless tire and rim combinations.
- [SRAM / Zipp tire pressure guide](https://axs.sram.com/guides/tire/pressure): more complete guidance for system mass, tire construction, rim width and riding conditions.

The original app logic interpolates within supported published reference ranges; it does not extrapolate unsupported cases. It does not estimate individualized front/rear weight distribution. Missing component constraints or out-of-range values are explicitly flagged.

## Safety / 使用限制

This is an educational starting-point tool, not a professional bike fit, clinical assessment, or certified tire-pressure recommendation. Always verify tire, rim, frame, fork, seatpost, stem, and component manufacturer's actual specifications before adjustments. Tire pressure is not determined by tire diameter alone. Youth, small-wheel, loaded, and special bike configurations require specific guidance. Never exceed the lowest applicable component maximum; if component limits conflict, stop and consult a competent bike shop.

For fitting, verify actual geometry, rider posture and control. Stop riding if experiencing pain, numbness, instability, or difficulty operating the brakes.

## Privacy / 隱私

The source contains no personal rider records, account identifiers, owner-specific URL, or hosting credentials. The application saves settings only in browser local storage. It has no analytics or backend. External reference links lead to third-party websites governed by their own policies.

## License / 授權

MIT for the original application code and original visual assets. See [LICENSE](LICENSE). Brand names, linked manufacturer documents, and third-party reference data are cited for informational purposes; their rights and terms remain with their respective owners. This project does not claim to relicense third-party source materials.

## Languages / 多國語言

International edition: Traditional Chinese (繁體中文), Simplified Chinese (简体中文), English, Japanese (日本語), German (Deutsch), and Spanish (Español). Use the language selector; the browser remembers your choice. Example direct links: `?lang=en`, `?lang=ja`, `?lang=de`, `?lang=es`, `?lang=zh-Hans` and `?lang=zh-Hant`. Language switching preserves settings and uses the same calculation engine. Translations reside in `i18n.js`; tests verify keys and locale resolution. `localized.js` is the shared international UI. `app.js` and `quick.js` are retained from the earlier release for reference, not executed by the international edition.
