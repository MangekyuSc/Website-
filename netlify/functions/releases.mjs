import { getStore } from "@netlify/blobs";

const store = getStore("strike-zone-releases");
const headers = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
};

async function readRows() {
  return (await store.get("releases", { type: "json" })) || [];
}

function reply(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers });
}

export default async (request) => {
  try {
    if (request.method === "GET") {
      const rows = await readRows();
      rows.sort((a, b) => Number(b.id) - Number(a.id));
      return reply({ rows });
    }

    if (request.method !== "POST") {
      return reply({ error: "Method not allowed" }, 405);
    }

    const expected = process.env.ADMIN_PASSWORD;
    if (!expected) return reply({ error: "ADMIN_PASSWORD is not configured." }, 500);

    const body = await request.json();
    if (typeof body.password !== "string" || body.password !== expected) {
      return reply({ error: "Wrong admin password." }, 401);
    }

    const rows = await readRows();

    if (body.action === "add") {
      const version = String(body.version || "").trim().replace(/^[vV]/, "");
      const url = String(body.url || "").trim();
      const changelog = String(body.changelog || "").trim();
      let parsed;
      try { parsed = new URL(url); } catch {}
      if (!version || !changelog || !parsed || !["http:", "https:"].includes(parsed.protocol)) {
        return reply({ error: "Enter a version, changelog, and valid HTTP(S) download link." }, 400);
      }
      rows.push({
        id: String(Date.now()),
        version,
        changelog,
        url: parsed.href,
        date: new Date().toISOString().replace("T", " ").slice(0, 16) + " UTC",
      });
      rows.sort((a, b) => Number(b.id) - Number(a.id));
      await store.setJSON("releases", rows);
      return reply({ ok: true, message: `Release v${version} published.` });
    }

    if (body.action === "delete") {
      const id = String(body.id || "");
      const updated = rows.filter((row) => row.id !== id);
      await store.setJSON("releases", updated);
      return reply({ ok: true, message: "Release deleted." });
    }

    return reply({ error: "Unknown action." }, 400);
  } catch (error) {
    console.error(error);
    return reply({ error: "Server error. Please try again." }, 500);
  }
};

export const config = { path: "/api/releases" };

