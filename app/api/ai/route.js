export async function POST(req) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return new Response(
      JSON.stringify({ content: [{ type: "text", text: "AI Assistant isn't configured yet — set ANTHROPIC_API_KEY on the server." }] }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }

  const body = await req.json();
  const { system, messages } = body;

  try {
    const upstream = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 1000,
        system,
        messages,
      }),
    });
    const data = await upstream.json();
    return new Response(JSON.stringify(data), { status: upstream.status, headers: { "Content-Type": "application/json" } });
  } catch (e) {
    return new Response(JSON.stringify({ content: [{ type: "text", text: "AI request failed. Please try again." }] }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }
}
