import { readFileSync } from "fs";
import { UserData } from "../data/UserData";
import { XMLParser } from "fast-xml-parser";

export class XmlIterator implements Iterable<UserData> {
  private users: UserData[] = [];

  constructor(private filepath: string) {
    const raw = readFileSync(this.filepath, "utf-8");
    // strip trailing comment if exists
    const content = raw.replace(/<!--[\s\S]*?-->\s*$/m, "").trim();
    const parser = new XMLParser({ ignoreAttributes: false });
    const parsed = parser.parse(content) as any;
    const list = Array.isArray(parsed.users.user)
      ? parsed.users.user
      : [parsed.users.user];
    this.users = list.map((u: any) => ({
      id: Number(u.id),
      name: String(u.name),
      email: String(u.email),
      phone: String(u.phone),
    }));
  }

  [Symbol.iterator](): Iterator<UserData> {
    let i = 0;
    const arr = this.users;
    return {
      next(): IteratorResult<UserData> {
        if (i < arr.length) {
          return { value: arr[i++], done: false };
        }
        return { value: undefined as any, done: true };
      },
    };
  }
}
