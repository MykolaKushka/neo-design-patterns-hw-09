import { readFileSync } from "fs";
import { UserData } from "../data/UserData";

export class JsonIterator implements Iterable<UserData> {
  private users: UserData[] = [];

  constructor(private filepath: string) {
    const raw = readFileSync(this.filepath, "utf-8");
    const arr = JSON.parse(raw) as any[];
    this.users = arr.map((u) => ({
      id: Number(u.id),
      name: String(u.name),
      email: String(u.email),
      phone: String(u.phone),
    }));
  }

  *[Symbol.iterator](): Iterator<UserData> {
    for (const user of this.users) {
      yield user;
    }
  }
}
