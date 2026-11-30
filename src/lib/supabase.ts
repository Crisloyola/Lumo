/**
 * Inserta una fila en una tabla de Supabase usando la API REST.
 * La tabla solo debe permitir INSERT al rol anon (ver supabase/web.sql).
 */
export async function insertRow(table: string, row: Record<string, unknown>, opts: { ignoreDuplicatesOn?: string } = {}) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) {
    console.error(`[supabase] Faltan SUPABASE_URL o SUPABASE_ANON_KEY; no se guardó en ${table}.`);
    return false;
  }

  try {
    const query = opts.ignoreDuplicatesOn ? `?on_conflict=${opts.ignoreDuplicatesOn}` : "";
    const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/${table}${query}`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: opts.ignoreDuplicatesOn ? "return=minimal,resolution=ignore-duplicates" : "return=minimal",
      },
      body: JSON.stringify(row),
      cache: "no-store",
    });
    if (!res.ok) console.error(`[supabase] ${table}: ${res.status} ${await res.text()}`);
    return res.ok;
  } catch (err) {
    console.error(`[supabase] ${table}:`, err);
    return false;
  }
}
