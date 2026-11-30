# 交接：Miemie Design（dsh-miemie-design）

> 目标：把 OpenDesign 的库做成一个**斜杠触发**的设计技能，不做 agent preset。
> 现状：**已打包 169 技能 + 152 设计系统 + 13 篇 craft，以 `dsh-miemie-design` 0.3.0 装进
> `desktop` profile 并应用。**

## 决策记录（为什么变成现在这样）

1. 早期版：MCP 桥接 OD 运行时。**放弃**——需要 OD 常驻、命名管道发现、云端握手
   （实测 239 次 TLS 超时），瓶颈在 OD 本体。
2. 中期版：`preset-od-design` + 169 技能注册。**放弃**——用户希望“平时不用、需要时一敲
   就有”，而 preset 会把 170 个技能塞进每个设计会话的目录。
3. 当前版（方案 A）：**1 个 user-invocable 技能 + 库退成文件**。会话零目录开销，模型不会
   自动触发，只有 `/miemie-design` 才加载。
4. fork + Tauri 重打包：评估 2–3 人月 + 每次上游 rebase 2–5 天，**不做**。

## 交付目录

`F:\dsh\od-design`（**1391 文件 / 10.55 MB**，包名 `dsh-miemie-design` 0.3.0）

| 路径 | 作用 |
|---|---|
| `cordis.patch.yml` | 只为 `skill-filesystem` 追加技能根；**无 preset、无 MCP 行** |
| `skills/miemie-design/SKILL.md` | 斜杠技能：先输出 MIEMIE DESIGN 艺术字，再走工作流 |
| `skills/miemie-design/assets/library/` | 169 个 OD 技能 + `INDEX.md`（4.19 MB） |
| `skills/miemie-design/assets/design-systems/` | 152 套 + `INDEX.md`（6.21 MB，每套 6 个文件） |
| `skills/miemie-design/assets/craft/` | 13 篇 craft（0.11 MB） |
| `tools/sync-skills.mjs` / `sync-design-systems.mjs` / `prepare-assets.mjs` | 从本机 OD 安装目录同步 |
| `docs/DETAIL.md` | 插件详情页文案 |

## 已完成（附证据）

```
包名:      dsh-miemie-design 0.3.0（repository: github.com/mydouleur/dsh-miemie-design）
安装:      install_bundle → enabled/applied，无 warnings
profile:   deps 含 dsh-miemie-design@link:F:/dsh/od-design；bundles 含 dsh-miemie-design
链接:      node_modules/dsh-miemie-design → Junction → F:\dsh\od-design
旧包清理:  remove_bundle(dsh-od-design) 后手动删掉残留 junction（目标目录未动）
patch 路径: 用 profile + createRequire 求值 → F:\dsh\od-design\skills（exists=true）
frontmatter: name=miemie-design, user-invocable=true, disable-model-invocation=true,
             description 219 字，正文含艺术字横幅（███╗   ███╗ …）
库同步:    skills 169 / design-systems 152 / craft 13，三个脚本按新路径跑通
```

## 未完成

1. **新会话验收**：斜杠菜单出现 `miemie-design`；调用后**先输出艺术字横幅**；
   再试 “用 Linear 的质感做一个落地页”，检查 `output/<slug>/index.html` 的 `:root`
   是否带 Linear 真实令牌（`#08090a`、`#5e6ad2`、字重 510）。
2. 若确认可用，再考虑导出（Edge headless PNG/PDF、`dom-to-pptx` 出可编辑 PPTX）。

## 风险与待验

| 项 | 说明 |
|---|---|
| patch 覆盖整行 config | loader 不做深合并。当前只 restate 了 `includeDefaultRoots: true`；若上游 base 给该行加了别的字段，会被盖掉。升级 DSH 后应复查 base 的 `skill-filesystem` 行 |
| 斜杠命名 | 命令名来自技能的 `name`（kebab-case）= `miemie-design` |
| 会话可见性 | 技能发现是热更新的，但**斜杠菜单是否即时刷新未验证**；必要时新开会话 |
| 艺术字 | 纯文本输出（非代码、非图片）。若模型加了代码围栏，说明指令不够硬，需要把“不要围栏”提到正文最前 |
| 体积 | 10.55 MB；其中设计系统 6.21 MB、技能 4.19 MB |
| 导出缺失 | 无 PNG/PDF/PPTX |
| 许可 | 技能/设计系统/craft 均 Apache-2.0；NOTICES 已标注修改点 |

## 环境改动记录（前序会话）

- `desktop` profile：`dsh-opencode-auto` pin → `afc429f`，清掉 `plugin-live` junction 与
  孤儿链接；安装内容与本地代码 16/16 文件逐字节一致。
- 删除遗留 profile `open-design`；删除 `~/.claude.json` 与 `~/.claude/` 残留。
- 从 profile 移除旧 bundle `dsh-od-design`（含残留 junction）。

## 关键命令

```sh
node tools/sync-skills.mjs [OD 安装路径]            # 169 技能 → assets/library
node tools/sync-design-systems.mjs [OD 安装路径]    # 152 设计系统 → assets/design-systems + INDEX
node tools/prepare-assets.mjs [OD 安装路径]         # 13 篇 craft → assets/craft
```

改动 patch 或技能后重新应用：`plugin_manager set_bundle(dsh-miemie-design, enabled=false→true)`。
