
export default async (request) => {
  const headers = {
    "Content-Type": "application/json",
    "Cache-Control": "no-store"
  };

  if (request.method !== "POST") {
    return new Response(
      JSON.stringify({ error: "POST method required" }),
      { status: 405, headers }
    );
  }

  const token = Netlify.env.get("APIFY_TOKEN");

  if (!token) {
    return new Response(
      JSON.stringify({ error: "Apify token missing in Netlify settings" }),
      { status: 500, headers }
    );
  }

  try {
    const body = await request.json();
    const usernames = [
      ...new Set(
        (body.usernames || [])
          .map(x => String(x).trim().replace(/^@/, "").toLowerCase())
      )
    ];

    if (!usernames.length || usernames.length > 100) {
      return new Response(
        JSON.stringify({ error: "Enter 1 to 100 usernames" }),
        { status: 400, headers }
      );
    }

    if (usernames.some(
      u => !/^[a-z0-9._]{4}$/.test(u) || u.startsWith(".") || u.endsWith(".")
    )) {
      return new Response(
        JSON.stringify({ error: "All usernames must be valid 4-character names" }),
        { status: 400, headers }
      );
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
      return new Response(
        JSON.stringify({ error: `Apify API error: ${api.status}` }),
        { status: 502, headers }
      );
    }

    const rows = await api.json();

    const results = usernames.map(username => {
      const row = rows.find(
        r => String(r.username || "").toLowerCase() === username
      );

      let status = "unknown";

      if (row && !row.error) {
        if (row.status === "available") status = "available";
        else if (row.status === "taken") status = "taken";
      }

      return { username, status };
    });

    return new Response(
      JSON.stringify({ results }),
      { status: 200, headers }
    );

  } catch (error) {
    return new Response(
      JSON.stringify({ error: "Checker failed. Please try again." }),
      { status: 500, headers }
    );
  }
};
