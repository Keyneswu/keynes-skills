# 维护规则

## 命令

网站用 **pnpm**，在 `site/` 里运行；其余在仓库根目录运行。

| 要做什么 | 命令 |
|---|---|
| 装网站依赖 | `pnpm install` |
| 本地开发 | `pnpm dev` |
| 构建（会检查两份 README 收录的 skill 是否一致） | `pnpm build` |
| 看构建结果 | `pnpm preview` |
| 检查插件 | `claude plugin validate . --strict` |
| 查收录的 skill 有没有上游更新 | `python scripts/check-upstream.py` |

## 参考文件

| 要了解什么 | 文件 |
|---|---|
| 网站给谁看、设计和文案原则 | `site/PRODUCT.md` |
| 收录来源、版本和改动 | `sources.json` |
| 图标来源和商标说明 | `site/src/icons/README.md` |

## 不能公开的内容

- 不提交公司信息、服务器地址、本机路径、邮箱和课程信息。
- `HANDOFF.md` 和 `docs/superpowers/` 只供本地使用，不提交。
- 例子必须是虚构的，不能来自真实的公司项目。

## 文档

- `README.md` 是英文版，中文版是 `README.zh.md`。
- `workflow.md` 和 `tools/*.md` 是中文版，英文版以 `.en.md` 结尾。
- 改一种语言时，同步改另一种，标题顺序和表格结构保持一致。
- README 只写用户真实的使用感受。没用够的标“试用中”，没跑过的命令不写。
- `tools/` 一个工具一个文件，并在两份 README 登记。按“遇到的问题 → 怎么用 → 适合谁 → 开始用”写，面向初学者，术语要解释。

## skill

- 分类是 `skills/dev/`、`skills/learn/`、`skills/explore/`，有内容才建目录。
- 新增 skill 要登记在 `README.md`、`README.zh.md` 和 `.claude-plugin/plugin.json`，并在 `site/src/lib/scenes.ts` 加一张图解。
- 只想手动调用的 skill，同时写 `disable-model-invocation: true`（Claude Code）和 `agents/openai.yaml` 里的 `allow_implicit_invocation: false`（Codex）。
- 收录别人的 skill，先确认许可证允许复制，把原许可证放进 skill 文件夹，并在 `sources.json` 记录作者、提交号、文件 blob、复制日期和改动。没改就写 `null`。
- 依赖太多、单独跑不了的 skill，只在 README 放链接。
- 更新前先查上游改了什么。有改动的 skill 要重新合并，不能直接覆盖；更新后同步改 `sources.json`。

## 网站

- 推送到 `main` 会自动上线，推之前先构建通过。
- 网站直接读根目录的 README、`workflow*.md` 和 `tools/`，不另存内容。
- `site/public/og-zh.png` 和 `og-en.png` 不会自动更新，改网站名、首页标题或分工图时要重做。

## 提交

- 标题用英文，正文附一行中文。
- AI 提交的 commit 末尾要写 `Co-Authored-By: （模型名和署名邮箱）`。
