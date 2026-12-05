
const express = require("express");

const app = express();
const PORT = process.env.PORT || 10000;

app.use(express.static("public"));

app.get("/api/live", async (req, res) => {
  try {
    const key = process.env.CRICKET_API_KEY;

    if (!key) {
      return res.status(500).json({
        error: "Cricket API key is missing on Render"
      });
    }

    const url = new URL(
      "https://api.cricapi.com/v1/currentMatches"
    );

    url.searchParams.set("apikey", key);
    url.searchParams.set("offset", "0");

    const response = await fetch(url);

    const contentType =
      response.headers.get("content-type") || "";

    const body = await response.text();

    if (!response.ok) {
      return res.status(502).json({
        error: "Cricket API returned an error",
        status: response.status,
        details: body.slice(0, 300)
      });
    }

    if (!contentType.includes("application/json")) {
      return res.status(502).json({
        error: "Cricket API did not return JSON",
        details: body.slice(0, 300)
      });
    }

    const data = JSON.parse(body);

    if (data.status !== "success") {
      return res.status(502).json({
        error: "Cricket API reported failure",
        details: data.info || data.status
      });
    }

    res.set("Cache-Control", "no-store");
    res.json(data);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Unable to fetch live scores",
      details: error.message
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
