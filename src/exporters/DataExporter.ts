import { UserData } from "../data/UserData";
import fetch from "node-fetch";

export abstract class DataExporter {
  protected data: UserData[] = [];
  protected result: string = "";

  public async export() {
    await this.load();
    this.transform();
    this.beforeRender();
    this.result = this.render();
    this.afterRender();
    this.save();
  }

  protected async load() {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!res.ok) {
      throw new Error(`Failed to load users: ${res.status} ${res.statusText}`);
    }
    const json = await res.json();
    this.data = json as any;
  }

  protected transform() {
    this.data = this.data
      .map((u: any) => ({
        id: Number(u.id),
        name: String(u.name),
        email: String(u.email),
        phone: String(u.phone),
      }))
      .sort((a: UserData, b: UserData) => a.name.localeCompare(b.name));
  }

  protected beforeRender() {
  }

  protected afterRender() {
  }

  protected abstract render(): string;
  protected abstract save(): void;
}
