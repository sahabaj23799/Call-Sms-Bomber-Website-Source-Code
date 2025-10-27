export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, message } = body || {};
    if (!name || !email || !message) {
      return Response.json({ error: "Missing fields" }, { status: 400 });
    }

    // TODO: integrate email provider or database
    return Response.json({ ok: true });
  } catch (error) {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
}
