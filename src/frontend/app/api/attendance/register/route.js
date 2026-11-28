export async function POST(request) {
  const apiUrl = process.env.ATTENDANCE_API_URL;
  if (!apiUrl) {
    return Response.json(
      { success: false, message: "El webhook de asistencia no está configurado en el servidor." },
      { status: 503 },
    );
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ success: false, message: "El cuerpo de la solicitud debe ser JSON válido." }, { status: 400 });
  }

  if (
    typeof payload?.student_id !== "string"
    || !payload.student_id.trim()
    || typeof payload.entry_time !== "string"
    || !Number.isFinite(Date.parse(payload.entry_time))
  ) {
    return Response.json({ success: false, message: "student_id y entry_time son obligatorios." }, { status: 400 });
  }

  try {
    const upstream = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
    });
    const body = await upstream.text();
    return new Response(body || null, {
      status: upstream.status,
      headers: { "Content-Type": upstream.headers.get("content-type") || "application/json" },
    });
  } catch (error) {
    console.error("No se pudo conectar con el webhook de asistencia.", error);
    return Response.json(
      { success: false, message: "No se pudo conectar con el servicio de asistencia." },
      { status: 502 },
    );
  }
}
