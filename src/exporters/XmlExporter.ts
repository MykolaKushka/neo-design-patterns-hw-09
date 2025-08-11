import { DataExporter } from "./DataExporter";
import { writeFileSync, existsSync, mkdirSync } from "fs";
import { dirname } from "path";

export class XmlExporter extends DataExporter {
  protected render(): string {
    const header = '<?xml version="1.0" encoding="UTF-8"?>';
    const body = [
      "<users>",
      ...this.data.map(
        (u) => [
          "  <user>",
          `    <id>${u.id}</id>`,
          `    <name>${xmlEscape(u.name)}</name>`,
          `    <email>${xmlEscape(u.email)}</email>`,
          `    <phone>${xmlEscape(u.phone)}</phone>`,
          "  </user>",
        ].join("\n")
      ),
      "</users>",
    ].join("\n");
    return header + "\n" + body;
  }

  protected afterRender(): void {
    this.result += `\n<!-- Експорт згенеровано: ${new Date().toISOString()} -->`;
  }

  protected save(): void {
    const out = "./dist/users.xml";
    const dir = dirname(out);
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
    writeFileSync(out, this.result, "utf-8");
    console.log(`XML saved to ${out}`);
  }
}

function xmlEscape(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
