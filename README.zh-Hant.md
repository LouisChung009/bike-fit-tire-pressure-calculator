# 自行車設定、座墊高度與胎壓計算器｜VELO FIT

[English](README.md) · [繁體中文](README.zh-Hant.md) · [简体中文](README.zh-Hans.md) · [日本語](README.ja.md) · [Deutsch](README.de.md) · [Español](README.es.md)

免費開源的自行車 Fitting（人車設定）與胎壓參考工具，適用公路車、礫石車、登山車（MTB）、通勤車等。輸入身高、跨高、手肘至指尖，估算座墊高度、檢查把手伸距、比較把立長度與角度；依騎士含裝備體重及輪胎尺寸查 PSI／bar 胎壓參考。可儲存多位騎士及多台自行車，手機瀏覽器即可使用，無須帳號或額外套件。

## 功能

- **騎士檔案：**獨立儲存及切換暱稱、人體尺寸、含裝備體重及坐姿；新車庫設定僅儲存車輛資料，舊車庫仍可載入。
- **快速調整：**依騎士人體尺寸提供座高及座艙起點；根據輪胎規格與騎士體重查胎壓參考。
- **詳細設定：**比較把立長度、角度及墊圈；分別輸入前後輪胎、輪圈限制。
- **我的車庫：**在瀏覽器儲存、載入多台自行車設定。
- **八種車型：**競速公路、耐力公路、礫石、通勤、登山、折疊、兒童及電輔車。
- 不需要外部 API、帳號、後端或建置程序。

## 開始使用

在專案目錄執行靜態網頁伺服器（Python 3）：

```sh
python3 -m http.server 8000
```

開啟 http://localhost:8000。部署到靜態 HTTPS 主機後，iPhone Safari 可選「分享 → 加入主畫面」；其他手機瀏覽器視裝置提供類似功能。主機必須可連線，不保證離線使用。

使用 Node.js 18 以上執行數值及語言測試：

```sh
node --test tests/*.test.js
```

## 多國語言

支援繁體中文、簡體中文、英文、日文、德文及西班牙文。自動偵測瀏覽器語言，不支援的語言預設英文，並記住使用者選擇。直接指定語言：`?lang=en`, `?lang=zh-Hant`, `?lang=zh-Hans`, `?lang=ja`, `?lang=de`, `?lang=es`。切換語言不影響設定及計算結果。翻譯位於 [i18n.js](i18n.js)，共用介面位於 [localized.js](localized.js)；舊版 app.js、quick.js 僅供參考，不會執行。

## 計算依據

- [Giant](https://www.giant-bicycles.com/tw/adjusting-your-saddle)：跨高 × 0.883 為座高起點，從五通中心量至座墊頂面。
- [Cycling UK](https://www.cyclinguk.org/cycle-magazine/size-bike-need)：座艙粗估檢查，而非精確把立尺寸。
- [Schwalbe 2015, p. 37](https://www.schwalbe.com/media/32/85/58/1694006374/Schwalbe-TechInfo-2015_GB.pdf#page=37)：常見胎壓參考值。
- [ENVE Road](https://enve.com/pages/road-paved-tire-pressure)、[ENVE Gravel](https://enve.com/pages/gravel-dirt)：適用範圍內的無內胎及輪圈組合。
- [SRAM / Zipp](https://axs.sram.com/guides/tire/pressure)：更完整的系統總重、胎體、輪圈寬度及路面參考。

引擎僅在支援的參考區間內插、不外推，不估算個人前後輪載重分配；缺少零件限制或超出範圍會明確提示。

## 安全限制

本工具提供教育用途的起始參考，不是專業自行車 fitting、醫療判斷或經認證的胎壓建議。調整前確認輪胎、輪圈、車架、前叉、座管、把立及其他零件的實際原廠規格。輪徑不能單獨決定胎壓。兒童車、小輪徑、載貨及特殊配置須採專用指引。不得超過任何適用零件中最低的上限；若限制衝突，停止操作並向專業車店確認。確認實際幾何、姿勢及操控；疼痛、麻木、失穩或無法正常操作煞車時停止騎乘。

## 隱私

設定僅儲存在目前瀏覽器，不跨裝置同步；清除網站資料會移除設定。App 無分析追蹤及後端。本專案不含私人騎士資料或主機憑證。外部連結遵循各網站政策。

## 授權

原創程式與原創視覺素材採 [MIT](LICENSE) 授權。品牌、連結的原廠文件及第三方參考資料僅供資訊參考，權利仍歸各權利人；本專案不重新授權第三方來源。
