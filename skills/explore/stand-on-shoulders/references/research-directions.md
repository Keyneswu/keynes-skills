# 按问题选择来源

| 方向 | Quick 看什么 | Deep 追到哪里 |
|---|---|---|
| 本地项目 | 已有模块、接口和依赖 | 沿调用链查代码和测试，找出可复用部分和迁移障碍 |
| 主流开源 | 优先找高 Star 项目，读 README，核对发布和维护情况 | 查关键源码、测试、扩展点、许可证及下游实际用法，区分稳定版和开发分支 |
| 前沿开源 | 从新论文、相关项目和维护者的引用找不同路线 | 核对演示覆盖范围、可复现性、兼容性和维护风险，说明相对成熟方案的收益 |
| 学术研究 | 从综述确定术语，用摘要筛选经典和近期工作 | 沿引用追相关论文，读关键方法、基线、数据、消融和局限，核对代码与论文设定 |
| 现有工具 | 查软件包、服务、框架、MCP 和 Skill 的官方说明与示例 | 逐项核对原生支持、配置、插件、修改上游、明确不支持或未知，估算接入、维护与退出成本 |
| 工程实践 | 查一手工程博客、版本记录、迁移分享 | 找到当初的约束、失败原因、替代方案和迁移结果，对照我们的规模与条件 |
| 专家观点 | 记录反复出现的维护者、作者和争议 | 有争议才跟进原始讨论、设计提案或评审意见，核对日期与适用版本 |

举例，设计长期记忆时，可以分头查“如何发现旧事实已过期”“如何防止检索返回旧事实”“如何证明更新有效”。每条线都能同时查仓库、论文与工程实践。查普通的导出按钮时，只看本地功能和现有工具可能就够了。

## 设计参考

- [Architect Research](https://github.com/DanMcInerney/architect-loop/blob/main/skills/architect-research/SKILL.md) 与 [tactics.md](https://github.com/DanMcInerney/architect-loop/blob/main/skills/architect-research/tactics.md) 提供探索、按问题分工和证据核对思路。
- [Search First](https://github.com/affaan-m/ecc/blob/main/skills/search-first/SKILL.md) 提供先查本地和复用分类的思路。这里增加 Learn，保留证据不足的情况。
- [Neuroarxiv](https://github.com/UditAkhourii/neuroarxiv/blob/master/skills/neuroarxiv/SKILL.md) 与 [Deep Research](https://github.com/shawnpetros/claude-skills/blob/main/deep-research/SKILL.md) 提供论文初筛和独立反证思路。
