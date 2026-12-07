

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const API_KEY = process.env.CRICKETDATA_API_KEY;

app.get("/", (req, res) => {
  res.send("Cricket Match Fixtures API is running!");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Cricket Match Fixtures API is working"
  });
});

async function getCricketData(endpoint) {
  if (!API_KEY) {
    throw new Error("Cricket API key is missing");
  }

  const url = new URL(
    `https://api.cricapi.com/v1/${endpoint}`
  );

  url.searchParams.set("apikey", API_KEY);
  url.searchParams.set("offset", "0");

  const response = await fetch(url);
  const result = await response.json();

  if (!response.ok || result.status !== "success") {
    throw new Error("CricketData API request failed");
  }

  return result;
}

app.get("/api/current-matches", async (req, res) => {
  try {
    const data = await getCricketData("currentMatches");
    res.json(data);
  } catch (error) {
    res.status(502).json({
      status: "error",
      message: error.message
    });
  }
});

app.get("/api/live-scores", async (req, res) => {
  try {
    const data = await getCricketData("cricScore");
    res.json(data);
  } catch (error) {
    res.status(502).json({
      status: "error",
      message: error.message
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
