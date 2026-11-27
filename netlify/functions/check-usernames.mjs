
export default async (request) => {
  const headers = {
    "Content-Type": "application/json",
    "Cache-Control": "no-store"
  };

  const send = (data, status = 200) =>
    new Response(JSON.stringify(data), { status, headers });

  if (request.method !== "POST") {
    return send({ error: "POST method required" }, 405);
  }

  const token = Netlify.env.get("APIFY_TOKEN");

  if (!token) {
    return send({ error: "Apify token missing" }, 500);
  }

  try {
    const body = await request.json();

    const usernames = [
      ...new Set(
        (Array.isArray(body.usernames) ? body.usernames : [])
          .map(x => String(x).trim().replace(/^@/, "").toLowerCase())
      )
    ];

    if (!usernames.length || usernames.length > 100) {
      return send({ error: "Enter 1 to 100 usernames" }, 400);
    }

    if (usernames.some(
      u => !/^[a-z0-9._]{4}$/.test(u) ||
      u.startsWith(".") || u.endsWith(".")
    )) {
      return send({
        error: "All usernames must be valid 4-character names"
      }, 400);
    }

    const api = await fetch(
      "https://api.apify.com/v2/acts/instagram-data-api~instagram-username-checker/run-sync-get-dataset-items",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ usernames })
      }
    );

    if (!api.ok) {
      return send({
        error: `Apify API error: ${api.status}`
      }, 502);
    }

    const rows = await api.json();

    if (!Array.isArray(rows)) {
      return send({ error: "Invalid Apify response" }, 502);
    }

    const results = usernames.map(username => {
      const row = rows.find(
        r => String(r.username || "").toLowerCase() === username
      );

      let status = "unknown";

      // Never trust third-party AVAILABLE as official confirmation.
      if (row && row.status === "taken") {
        status = "taken";
      }

      return { username, status };
    });

    return send({
      results,
      message: "Instagram signup is the final availability check."
    });

  } catch (error) {
    return send({
      error: "Checker failed. Please try again."
    }, 500);
  }
};
      
