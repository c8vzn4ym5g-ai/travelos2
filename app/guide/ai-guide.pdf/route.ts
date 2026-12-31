export const dynamic = "force-dynamic";

const PDF_ORIGIN = "https://travelos2.6nyk2gbggc.workers.dev/guide/ai-guide.pdf";

export async function GET() {
  const upstream = await fetch(PDF_ORIGIN);
  if (!upstream.ok || !upstream.body) {
    return new Response("Not Found", { status: 404 });
  }
  return new Response(upstream.body, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="ai-guide.pdf"',
      "Cache-Control": "public, max-age=86400",
    },
  });
}
