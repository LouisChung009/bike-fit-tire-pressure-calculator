# 自行车设置、坐垫高度与胎压计算器｜VELO FIT

[English](README.md) · [繁體中文](README.zh-Hant.md) · [简体中文](README.zh-Hans.md) · [日本語](README.ja.md) · [Deutsch](README.de.md) · [Español](README.es.md)

免费开源的自行车 Fitting（人车设置）与胎压参考工具，适用公路车、砾石车、山地车（MTB）、通勤车等。输入身高、跨高、手肘至指尖，估算坐垫高度、检查把手伸距、比较把立长度与角度；根据骑行者含装备体重及轮胎尺寸查询 PSI／bar 胎压参考。可保存多位骑行者与多辆自行车，手机浏览器即可使用，无需账号或额外依赖。

## 功能

- **骑行者档案：**独立保存和切换昵称、身体尺寸、含装备体重及坐姿；新车库设置仅保存车辆数据，旧车库仍可加载。
- **快速调整：**根据骑行者身体尺寸提供座高及操控区的初始参考；根据轮胎规格与骑行者体重查询胎压参考。
- **详细设置：**比较把立长度、角度与垫圈；分别填写前后轮胎、轮圈限制。
- **我的车库：**在浏览器中保存和加载多辆自行车设置。
- **八种车型：**竞速公路、耐力公路、砾石、通勤、山地、折叠、儿童及电助力自行车。
- 无需外部 API、账号、后端或构建步骤。

## 开始使用

在项目目录运行静态网页服务器（Python 3）：

```sh
python3 -m http.server 8000
```

打开 http://localhost:8000。部署至静态 HTTPS 主机后，iPhone Safari 可选择“分享 → 添加到主屏幕”；其他移动浏览器根据设备支持类似功能。主机必须可访问，不保证离线运行。

使用 Node.js 18 或更高版本执行数值及语言测试：

```sh
node --test tests/*.test.js
```

## 多语言

支持繁体中文、简体中文、英语、日语、德语及西班牙语。自动检测浏览器语言，不支持的语言默认英语，并记住用户选择。直接指定语言：`?lang=en`, `?lang=zh-Hant`, `?lang=zh-Hans`, `?lang=ja`, `?lang=de`, `?lang=es`。切换语言不会改变设置和计算结果。翻译位于 [i18n.js](i18n.js)，共用界面位于 [localized.js](localized.js)；旧版 app.js、quick.js 仅供参考，不会运行。

## 计算依据

- [Giant](https://www.giant-bicycles.com/tw/adjusting-your-saddle)：跨高 × 0.883 为座高初始参考，从中轴中心量至坐垫顶面。
- [Cycling UK](https://www.cyclinguk.org/cycle-magazine/size-bike-need)：操控区粗略检查，而非精确把立尺寸。
- [Schwalbe 2015, p. 37](https://www.schwalbe.com/media/32/85/58/1694006374/Schwalbe-TechInfo-2015_GB.pdf#page=37)：常见胎压参考值。
- [ENVE Road](https://enve.com/pages/road-paved-tire-pressure)、[ENVE Gravel](https://enve.com/pages/gravel-dirt)：适用范围内的真空胎及轮圈组合。
- [SRAM / Zipp](https://axs.sram.com/guides/tire/pressure)：更完整的系统总重、胎体、轮圈宽度及路面指导。

引擎仅在支持的参考区间内插，不外推，不估算个人前后轮载荷分布；缺少部件限制或超出范围会明确提示。

## 安全限制

本工具仅提供教育用途的初始参考，不是专业自行车 fitting、医学评估或经认证的胎压建议。调整前确认轮胎、轮圈、车架、前叉、座管、把立等部件的实际厂家规格。轮径不能单独决定胎压。儿童车、小轮径、载货及特殊配置须使用专用指导。不得超过所有适用部件中的最低上限；若限制冲突，停止并咨询专业车店。确认实际几何、姿势和操控；出现疼痛、麻木、失稳或无法正常操作刹车时停止骑行。

## 隐私

设置仅保存在当前浏览器，不跨设备同步；清除网站数据会删除设置。应用无分析跟踪或后端。本项目不含私人骑行者记录或主机凭证。外部链接遵循各网站政策。

## 许可证

原创代码和原创视觉素材采用 [MIT](LICENSE) 许可证。品牌、链接的厂家文件及第三方参考数据仅供信息参考，权利归各权利人；本项目不重新授权第三方来源。
