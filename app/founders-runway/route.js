import { readFile } from "node:fs/promises";
import path from "node:path";

export async function GET() {
  try {
    const filePath = path.resolve(process.cwd(), "..", "founders-runway.html");
    const html = await readFile(filePath, "utf8");
    return new Response(html, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store"
      }
    });
  } catch {
    return new Response(
      "<!doctype html><html><body><h1>Runway file not found</h1><p>Expected ../founders-runway.html</p></body></html>",
      { status: 404, headers: { "content-type": "text/html; charset=utf-8" } }
    );
  }
}
