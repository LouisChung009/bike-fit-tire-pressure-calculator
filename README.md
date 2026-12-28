# Bike Fit & Tire Pressure Calculator | VELO FIT

[English](README.md) · [繁體中文](README.zh-Hant.md) · [简体中文](README.zh-Hans.md) · [日本語](README.ja.md) · [Deutsch](README.de.md) · [Español](README.es.md)

Free, open-source bike fit calculator and bicycle tire pressure reference tool for road bikes, gravel bikes, mountain bikes (MTB), commuter and other bicycles. Estimate saddle height from inseam, check cockpit reach, compare stem length and angle, and look up starting tire pressure in PSI/bar by rider weight and tire size. Save multiple rider and bike profiles. Runs in a mobile browser with no account or dependencies.

Read the guide in your language: [自行車設定與胎壓計算器](README.zh-Hant.md) · [自行车设置与胎压计算器](README.zh-Hans.md) · [自転車フィッティング・空気圧](README.ja.md) · [Fahrrad-Fitting und Reifendruck](README.de.md) · [Ajuste de bicicleta y presión](README.es.md).

## Features

- **Rider profiles:** save and switch nickname, body measurements, rider-plus-gear weight and posture separately from bike profiles. New bike profiles store bicycle settings, and existing bike profiles remain loadable.
- **Quick setup:** saddle-height and cockpit starting points from rider measurements; tire-pressure reference from tire specifications and rider weight.
- **Detailed setup:** compare stem length, angle and spacers; enter individual front/rear tire and rim limits.
- **Bike garage:** save and load multiple bike profiles in your browser.
- **Eight bike categories:** racing road, endurance road, gravel, hybrid, mountain, folding, youth and electric bicycles.
- No external API, account, backend or build step.

## Getting started

Run a static web server in the repository directory (Python 3):

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. On a static HTTPS host, iPhone Safari users can select Share → Add to Home Screen; other mobile browsers offer similar options where supported. The host must be reachable; offline operation is not claimed.

Run calculation and language tests with Node.js 18+:

```sh
node --test tests/*.test.js
```

## Languages

Traditional Chinese, Simplified Chinese, English, Japanese, German and Spanish. The app detects browser language, falls back to English for unsupported languages, and remembers the selected language. Direct language links: `?lang=en`, `?lang=zh-Hant`, `?lang=zh-Hans`, `?lang=ja`, `?lang=de`, `?lang=es`. Switching languages preserves settings and calculations. Translations are in [i18n.js](i18n.js); [localized.js](localized.js) is the shared interface. The legacy app.js and quick.js remain for reference and are not executed.

## Calculation references

- [Giant](https://www.giant-bicycles.com/tw/adjusting-your-saddle): inseam × 0.883 is a starting saddle-height measurement from the bottom bracket center to the top of the saddle.
- [Cycling UK](https://www.cyclinguk.org/cycle-magazine/size-bike-need): approximate cockpit check, not an exact stem prescription.
- [Schwalbe 2015, p. 37](https://www.schwalbe.com/media/32/85/58/1694006374/Schwalbe-TechInfo-2015_GB.pdf#page=37): common tire-pressure reference values.
- [ENVE Road](https://enve.com/pages/road-paved-tire-pressure) and [ENVE Gravel](https://enve.com/pages/gravel-dirt): supported tubeless tire and rim combinations.
- [SRAM / Zipp](https://axs.sram.com/guides/tire/pressure): more complete guidance for system mass, tire construction, rim width and surfaces.

The engine interpolates within supported reference ranges and does not extrapolate. It does not estimate individual front/rear weight distribution. Missing component limits and out-of-range values are flagged.

## Safety

Educational starting points, not a professional bike fit, clinical assessment or certified tire-pressure recommendation. Verify the actual tire, rim, frame, fork, seatpost, stem and other component specifications before making adjustments. Tire diameter alone does not determine pressure. Youth, small-wheel, cargo and special configurations require specific guidance. Never exceed the lowest applicable component maximum; if limits conflict, stop and consult a competent bike shop. Verify actual geometry, posture and control. Stop riding if pain, numbness, instability or difficulty accessing the brakes occurs.

## Privacy

Settings remain in local browser storage with no device synchronization; clearing website data removes them. The app has no analytics or backend. This repository contains no private rider records or hosting credentials. External links are subject to the respective websites' policies.

## License

[MIT](LICENSE) for original application code and original visual assets. Brand names, linked manufacturer documents and third-party reference data are cited for information; their respective owners retain their rights. This project does not relicense third-party source materials.
