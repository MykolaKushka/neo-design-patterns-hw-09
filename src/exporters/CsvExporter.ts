import { DataExporter } from "./DataExporter";
import { writeFileSync, existsSync, mkdirSync } from "fs";
import { dirname } from "path";

export class CsvExporter extends DataExporter {
  protected render(): string {
    const header = "id,name,email,phone";
    const lines = this.data.map(
      (u) => `${u.id},${escapeCsv(u.name)},${escapeCsv(u.email)},${escapeCsv(u.phone)}`
    );
    return [header, ...lines].join("\n");
  }

  protected save(): void {
    const out = "./dist/users.csv";
    const dir = dirname(out);
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
    writeFileSync(out, this.result, "utf-8");
    console.log(`CSV saved to ${out}`);
  }
}

function escapeCsv(val: string): string {
  if (/[",\n]/.test(val)) {
    return "\"" + val.replace(/"/g, "\"\"") + "\"";
  }
  return val;
}
