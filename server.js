const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("Cricket Match Fixtures API is running!");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Cricket Match Fixtures API is working"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
