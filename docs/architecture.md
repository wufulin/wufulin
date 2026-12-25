# GitHub 个人资料页

## 更新作品与插画

在仓库根目录运行 `node scripts/generate-profile.mjs` 生成 README 和静态 SVG。Node.js 22 即可，无需安装依赖。作品文案、链接、点线起点和窄屏英文断行符 `|` 在生成脚本的 `projects` 中。每个作品独立链接，esp32-iphone 只指向工作室的浏览器演示。

README 使用相对路径和 `picture`。视口不超过 640px 或处于 768–940px 时使用窄版，以适应 GitHub 侧栏。SVG 通过媒体查询响应深色模式和减少动态效果偏好。页首与画廊的六张 WebP 是设计稿的静态导出，生成脚本不会覆盖它们。改名或更换首屏文案时需要同时更新四张页首图和替代文本。

- 广州日夜插画来自 [工作室](https://github.com/wufulin/wufulin.github.com/tree/0027dc03330a50aec89ee3fa589638043cfc3a6e/source/studio)。
- 画廊取自[夜航手记](https://github.com/wufulin/wufulin.github.com/tree/0027dc03330a50aec89ee3fa589638043cfc3a6e/themes/nightflight/source/journal)的封面、纸飞机和云鲸。纸飞机动画和签名等矢量图形在 `scripts/illustrations.mjs`。
- 页面排版参考 [Chimney 的个人页](https://github.com/ccch1mneyyy)，图片和脚本均由本仓库提供。

## 贡献图与验证

`update-stats.yml` 每天 UTC 02:00 或手动触发时，用 GitHub Actions 的内置令牌运行 `node scripts/generate-stats.mjs`。脚本需要 `GITHUB_TOKEN`，`GITHUB_USERNAME` 默认是 `wufulin`。同一次 GraphQL 查询返回过去一年的日历，按 GitHub 周分组求和并标出最高的三个局部峰值。横轴标注最近十二个月。宽窄两张贡献图和原统计卡一起更新。接口失败或日历合计不符时不提交，保留线上图片。

PR 只执行只读验证。运行 `node --test` 检查静态产物是否可重建、资源是否完整以及跨年和空日历行为。CI 还用 Python 3 标准库解析所有 SVG。检查展示时，分别核对桌面和窄屏下的明暗配色、演示和博客链接。合并到 main 后 GitHub 直接展示 README。回退时一起恢复原 README、生成脚本、图片和工作流，无需改动博客。
