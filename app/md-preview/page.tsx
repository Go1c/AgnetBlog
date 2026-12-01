import { MarkdownRenderer } from '@/components/markdown-renderer';
import { AccentColorSelect } from '@/components/theme/accent-color-select';

const previewMarkdown = `> **统一请求 URL**：\`https://api.lumio.games/\`
>
> **社区支持**：[QQ群 1073671738](https://example.com) ｜ [Telegram](https://example.com)

> [!tip] 推荐安装 CC Switch
> 支持一键导入设置、切换 API 供应商、查询余额，详见 [[#CC Switch 安装与使用]]。

---

## Codex 环境

| 模型 | 说明 |
| --- | --- |
| \`gpt-5.5\` | 需手动配置，价格倍率 0.2:1（约官方 0.03 倍） |
| \`gpt-5.4\` | 默认 256K 上下文，可开启 1M |
| \`gpt-5.3-codex-spark\` | — |
| \`gpt-5.4-mini\` | — |

\`\`\`bash
npm i -g @openai/codex@latest
codex --version
\`\`\`

[[CC Switch 安装与使用]] ==重点内容== #重要/todo
`;

export default function MarkdownPreviewPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-[900px] px-6 py-14">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-sm font-medium text-fd-muted-foreground">Markdown renderer preview</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-fd-foreground">
            Dragon API 帮助文档
          </h1>
        </div>
        <AccentColorSelect />
      </div>
      <div className="prose flex-1">
        <MarkdownRenderer content={previewMarkdown} sourcePath="Doc/API/帮助文档.md" />
      </div>
    </main>
  );
}
