const headers = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" };
const json = (body, status = 200) => Response.json(body, { status, headers });

const validText = (value, limit) => typeof value === "string" && value.length <= limit;
const validName = (value, limit) => validText(value, limit) && value.trim().length > 0;
const validId = (id) => validName(id, 100);
const validQuantity = (quantity) => Number.isInteger(quantity) && quantity >= 1 && quantity <= 99999;
const validHumidor = (id) => Number.isSafeInteger(id) && id >= 0;

function validCigar(cigar) {
  return cigar && validId(cigar.id) && validHumidor(cigar.humidor)
    && validName(cigar.name, 100) && validText(cigar.brand ?? "", 100)
    && validText(cigar.vitola ?? "", 100) && typeof (cigar.notes ?? "") === "string"
    && Number.isSafeInteger(cigar.quantity) && cigar.quantity >= 1;
}

function validBourbon(bourbon) {
  return bourbon && validId(bourbon.id) && validName(bourbon.name, 100)
    && validText(bourbon.distillery, 100) && validText(bourbon.notes, 500) && validQuantity(bourbon.quantity)
    && (bourbon.proof === null || (typeof bourbon.proof === "number" && bourbon.proof > 0 && bourbon.proof <= 200));
}

async function readInventory(db) {
  const [humidors, cigars, bourbons] = await db.batch([
    db.prepare("SELECT name FROM humidors ORDER BY id"),
    db.prepare("SELECT id, humidor_id AS humidor, name, brand, vitola, quantity, notes FROM cigars ORDER BY rowid"),
    db.prepare("SELECT id, name, distillery, proof, quantity, notes FROM bourbons ORDER BY rowid"),
  ]);
  return { names: humidors.results.map(({ name }) => name), cigars: cigars.results, bourbons: bourbons.results };
}

const insert = "INSERT INTO cigars (id, humidor_id, name, brand, vitola, quantity, notes)";
const cigarFields = (cigar) => [
  cigar.id, cigar.humidor, cigar.name, cigar.brand ?? "", cigar.vitola ?? "", cigar.quantity, cigar.notes ?? "",
];

async function updateInventory(db, payload) {
  const { action, cigar, bourbon, id, name, names, cigars, destination, requestId } = payload ?? {};
  switch (action) {
    case "add":
      if (!validCigar(cigar)) return false;
      await db.prepare(insert + " VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT(id) DO NOTHING")
        .bind(...cigarFields(cigar)).run();
      return true;
    case "edit":
      if (!validCigar(cigar)) return false;
      await db.prepare("UPDATE cigars SET humidor_id = ?, name = ?, brand = ?, vitola = ?, quantity = ?, notes = ? WHERE id = ?")
        .bind(...cigarFields(cigar).slice(1), cigar.id).run();
      return true;
    case "move": {
      if (!validId(id) || !validHumidor(destination)) return false;
      const result = await db.prepare("UPDATE cigars SET humidor_id = ? WHERE id = ?").bind(destination, id).run();
      return result.meta.changes > 0;
    }
    case "remove":
      if (!validId(id)) return false;
      await db.prepare("DELETE FROM cigars WHERE id = ?").bind(id).run();
      return true;
    case "add-bourbon":
      if (!validBourbon(bourbon)) return false;
      await db.prepare("INSERT INTO bourbons (id, name, distillery, proof, quantity, notes) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(id) DO NOTHING")
        .bind(bourbon.id, bourbon.name, bourbon.distillery, bourbon.proof, bourbon.quantity, bourbon.notes).run();
      return true;
    case "edit-bourbon":
      if (!validBourbon(bourbon)) return false;
      await db.prepare("UPDATE bourbons SET name = ?, distillery = ?, proof = ?, quantity = ?, notes = ? WHERE id = ?")
        .bind(bourbon.name, bourbon.distillery, bourbon.proof, bourbon.quantity, bourbon.notes, bourbon.id).run();
      return true;
    case "remove-bourbon":
      if (!validId(id)) return false;
      await db.prepare("DELETE FROM bourbons WHERE id = ?").bind(id).run();
      return true;
    case "add-humidor":
      if (!validName(name, 60) || !validId(requestId)) return false;
      await db.prepare("INSERT INTO humidors (name, request_id) VALUES (?, ?) ON CONFLICT(request_id) DO NOTHING")
        .bind(name, requestId).run();
      return true;
    case "rename":
      if (!validHumidor(id) || !validName(name, 60)) return false;
      await db.prepare("UPDATE humidors SET name = ? WHERE id = ?").bind(name, id).run();
      return true;
    case "import":
      if (!Array.isArray(names) || names.length !== 4 || !names.every((item) => validName(item, 60))
        || !Array.isArray(cigars) || cigars.length > 2000 || !cigars.every((item) => validCigar(item) && item.humidor < names.length)) return false;
      await db.batch([
        db.prepare("UPDATE humidors SET name = (SELECT value FROM json_each(?) WHERE key = humidors.id) WHERE id < 4 AND name = 'Humidor ' || (id + 1)")
          .bind(JSON.stringify(names)),
        db.prepare(insert + `
          SELECT json_extract(value, '$[0]'), json_extract(value, '$[1]'), json_extract(value, '$[2]'),
                 json_extract(value, '$[3]'), json_extract(value, '$[4]'), json_extract(value, '$[5]'),
                 json_extract(value, '$[6]')
          FROM json_each(?) WHERE true ON CONFLICT(id) DO NOTHING`)
          .bind(JSON.stringify(cigars.map(cigarFields))),
      ]);
      return true;
    default:
      return false;
  }
}

export async function inventory(request, env, ctx) {
  if (!env?.INVENTORY_DB || !env.LEDGER_OWNER || !ctx?.access) {
    return json({ error: "Sign in to access your inventory." }, 403);
  }
  try {
    const identity = await ctx.access.getIdentity();
    if (identity?.email?.toLowerCase() !== env.LEDGER_OWNER.toLowerCase()) {
      return json({ error: "This account cannot access the inventory." }, 403);
    }
    if (request.method === "POST") {
      if (request.headers.get("Origin") !== new URL(request.url).origin
        || request.headers.get("Content-Type")?.split(";")[0] !== "application/json") {
        return json({ error: "Invalid request origin or format." }, 403);
      }
      const payload = await request.json().catch(() => null);
      if (!await updateInventory(env.INVENTORY_DB, payload)) {
        return json({ error: "Check the inventory fields and try again." }, 400);
      }
    } else if (request.method !== "GET") {
      return json({ error: "Method not allowed." }, 405);
    }
    return json(await readInventory(env.INVENTORY_DB));
  } catch {
    return json({ error: "Could not reach your inventory. Please try again." }, 503);
  }
}
