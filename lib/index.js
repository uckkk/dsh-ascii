import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "ASCII 转换";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "ascii_to_char",
    description: "把 ASCII 码转字符。",
    parameters: {"code":{"type":"integer","required":true,"description":"ASCII 码"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: String.fromCharCode(a.code) }))(args),
  }));
  ctx.tools.register(defineTool({
    name: "char_to_ascii",
    description: "把字符转 ASCII 码。",
    parameters: {"char":{"type":"string","required":true,"description":"单个字符"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: String(a.char).charCodeAt(0) }))(args),
  }));
}

export { apply, inject, name };
