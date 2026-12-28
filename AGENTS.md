# 维护规则

- 正式分类是 `skills/dev/`、`skills/learn/`、`skills/explore/`，有内容才建目录。
- 每个 skill 都要同时登记在 `README.md`、`README.zh.md` 和 `.claude-plugin/plugin.json`。
- 只想手动调用的 skill，要同时写 `disable-model-invocation: true`（Claude Code）和 `agents/openai.yaml` 里的 `allow_implicit_invocation: false`（Codex）。
- `tools/` 介绍用户在用的 AI 工具，一个工具一个文件，并在两份 README 登记。按“遇到的问题 → 怎么用 → 适合谁 → 开始用”写，面向初学者，术语要解释。
- `README.md` 是英文版，中文版是 `README.zh.md`；`workflow.md` 和 `tools/*.md` 是中文版，英文版以 `.en.md` 结尾。改一种语言时要同步改另一种。网站 `site/` 直接读这些文件和表格，不另存内容。新增 skill 时，在 `site/src/lib/scenes.ts` 加一张图解。
- `workflow.md` 讲整套工作流怎么串起来。例子必须是虚构的，不能来自真实的公司项目。
- 收录别人的 skill：
  - 先确认许可证允许复制，并把原许可证放进 skill 文件夹。
  - 在 `sources.json` 记录作者、提交号、文件 blob、复制日期和改动。没改就写 `null`。
  - 依赖太多、单独跑不了的，只在 README 放链接。
- 更新时先运行 `python scripts/check-upstream.py`，看过上游改了什么再决定。更新后同步改 `sources.json`；有改动的 skill 要重新合并，不能直接覆盖。
- README 只写用户真实的使用感受。没用够的标“试用中”，没跑过的命令不写。
- 不提交公司信息、服务器地址、本机路径、邮箱和课程信息。
- commit 标题用英文，正文附一行中文。
