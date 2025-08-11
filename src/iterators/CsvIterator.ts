import { readFileSync } from "fs";
import { UserData } from "../data/UserData";

export class CsvIterator implements Iterable<UserData> {
  private users: UserData[] = [];

  constructor(private filepath: string) {
    const raw = readFileSync(this.filepath, "utf-8");
    const lines = raw.trim().split(/\r?\n/);
    // remove header
    const [header, ...rows] = lines;
    for (const line of rows) {
      if (!line.trim()) continue;
      const cols = parseCsvLine(line);
      const [id, name, email, phone] = cols;
      this.users.push({
        id: Number(id),
        name,
        email,
        phone,
      });
    }
  }

  [Symbol.iterator](): Iterator<UserData> {
    let index = 0;
    const arr = this.users;
    return {
      next(): IteratorResult<UserData> {
        if (index < arr.length) {
          return { value: arr[index++], done: false };
        }
        return { value: undefined as any, done: true };
      },
    };
  }
}

// very small CSV parser (handles quoted commas and quotes)
function parseCsvLine(line: string): string[] {
  const out: string[] = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"') {
        if (line[i + 1] === '"') {
          cur += '"'; // escaped quote
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        cur += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        out.push(cur);
        cur = "";
      } else {
        cur += ch;
      }
    }
  }
  out.push(cur);
  return out;
}
