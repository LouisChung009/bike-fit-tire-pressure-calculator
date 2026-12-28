# VELO FIT 1.4 — Release validation

## Pass criteria and observed results (2026-12-28)

Run `node --test tests/*.test.js` with Node.js 18+. All **26 tests passed**: 12 numerical/safety tests, 3 localization tests and 11 rider-profile tests. JavaScript syntax checks passed.

Browser QA on a local preview in Chromium, with synthetic profiles:

| Scenario | Expected and observed |
|---|---|
| Add two riders | Both selectable; adult and youth values isolated |
| Change rider / quick and detailed modes | Body measurements and gear-inclusive weight loaded; bike dimensions unchanged |
| Adult example | 170 cm height, 78 cm inseam → 68.9 cm starting saddle height |
| Child / short rider | Adult saddle formula not used for 130 cm rider |
| Pressure | 80 kg, 700×28C → 91.4 PSI table reference explicitly marked unverified; a 30 kg rider rejected by the table |
| Change bicycle | Selected rider retained; existing legacy garage entries remain loadable |
| Manual inputs | New bike profile saves only bike data; loading it retains manually entered current rider measurements |
| Edit rider and reload | Updated weight persists; selected rider restored |
| Delete rider | Confirmation required; other rider and saved bike remain |
| Capture current inputs / cancel | Correct measurements imported to editor; cancellation does not save |
| Stem geometry | Comparison produces horizontal and vertical changes |
| Language switch | Six supported languages, unchanged calculation and selected rider |

Additional automated coverage: invalid and optional inputs; failed-storage writes; missing or corrupt data; separate storage namespaces; detached returned profile objects; excluded bike fields; translation keys.

Release checks do not establish professional fitting accuracy, component compatibility, or physical tyre-pressure safety. Physical iPhone/Android hardware and operating-system-specific installation were not tested. Local storage is device/browser-specific; data is not synced.

## 如何重現

1. 啟動靜態網頁伺服器後，用兩個測試暱稱新增騎士。
2. 切換騎士、快速／詳細模式、車庫、語言，確認各自數據保留。
3. 修改並重開頁面；刪除一個騎士，確認另一人和車庫不受影響。
4. 用上述測試數值查座高與胎壓，確認安全限制仍有效。
5. 執行全部 26 項自動化測試，必須全數通過。
