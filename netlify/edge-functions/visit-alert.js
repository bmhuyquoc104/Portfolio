// Sends the visitor's country and city (never the IP) to a Discord webhook.
export default async (request, context) => {
  const url = Deno.env.get("DISCORD_WEBHOOK_URL");
  if (url) {
    const { city, country } = context.geo;
    const where = [city, country?.name].filter(Boolean).join(", ") || "unknown";
    // waitUntil: the alert never delays the page.
    context.waitUntil(
      fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: `New visit from ${where}` }),
      }).catch(() => {}),
    );
  }
  return context.next();
};

export const config = { path: "/" };
