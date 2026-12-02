import { query } from "@/lib/db";

export async function GET(_req, { params }) {
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1 || id > 2147483647) return new Response(null, { status: 404 });
  const [row] = await query("select mime, data from media where id = $1", [id]);
  if (!row) return new Response(null, { status: 404 });
  return new Response(Buffer.from(row.data, "base64"), {
    headers: { "Content-Type": row.mime, "Cache-Control": "public, max-age=31536000, immutable" },
  });
}
