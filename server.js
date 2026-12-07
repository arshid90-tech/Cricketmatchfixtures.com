
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 10000;
const API_KEY = process.env.CRICKET_API_KEY;

app.use(cors({
  origin: [app.use(express.static("public"));
    "https://cricketmatchfixtures.com",
    "https://www.cricketmatchfixtures.com"
  ]
}));

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "Cricket Match Fixtures API"
  });
});

let cachedData = null;
let lastFetch = 0;
const CACHE_TIME = 60 * 1000;

app.get("/svc/live-scores", async (req, res) => {
  try {
    if (!API_KEY) {
      return res.status(500).json({
        error: "Cricket API key is not configured"
      });
    }

    if (
      cachedData &&
      Date.now() - lastFetch < CACHE_TIME
    ) {
      return res.json(cachedData);
    }

    const url = new URL(
      "https://api.cricapi.com/v1/currentMatches"
    );

    url.searchParams.set("apikey", API_KEY);
    url.searchParams.set("offset", "0");

    const response = await fetch(url);
    const body = await response.text();

    if (!response.ok) {
      return res.status(502).json({
        error: "Cricket provider returned an error",
        status: response.status,
        details: body.slice(0, 300)
      });
    }

    let data;

    try {
      data = JSON.parse(body);
    } catch {
      return res.status(502).json({
        error: "Provider returned HTML or invalid JSON",
        details: body.slice(0, 300)
      });
    }

    if (data.status !== "success") {
      return res.status(502).json({
        error: "Cricket API request failed",
        details: data.info || null
      });
    }

    cachedData = data;
    lastFetch = Date.now();

    res.set("Cache-Control", "no-store");
    return res.json(data);

  } catch (error) {
    console.error("Live score error:", error);

    return res.status(500).json({
      error: "Unable to fetch live scores",
      details: error.message
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(
    `Cricket API running on port ${PORT}`
  );
});
