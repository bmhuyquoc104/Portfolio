// Sends the visitor's approximate location (never the IP) to a Discord webhook.
const flag = (code) =>
  code ? String.fromCodePoint(...[...code.toUpperCase()].map((c) => 127397 + c.charCodeAt(0))) : "🌍";

export default async (request, context) => {
  const url = Deno.env.get("DISCORD_WEBHOOK_URL");
  if (url) {
    const { city, country, subdivision, timezone } = context.geo;
    const embed = {
      title: `${flag(country?.code)} New visit`,
      color: 0x5865f2,
      fields: [
        { name: "Country", value: country?.name ?? "Unknown", inline: true },
        { name: "Region", value: subdivision?.name ?? "Unknown", inline: true },
        { name: "City", value: city ?? "Unknown", inline: true },
        { name: "Timezone", value: timezone ?? "Unknown", inline: true },
      ],
      timestamp: new Date().toISOString(),
    };
    // waitUntil: the alert never delays the page.
    context.waitUntil(
      fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ embeds: [embed] }),
      }).catch(() => {}),
    );
  }
  return context.next();
};

export const config = { path: "/" };
