const express = require("express");
const cors = require("cors");
const app = express();

const PORT = 8080;
//https://api.frontendexpert.io/api/fe/wordle-words
app.use(cors({ origin: "http://localhost:5173" }));
app.listen(PORT, () => {
  console.log("\u001b[1;32mConsole listening on PORT: 8080\u001b[0m\n");
});

app.get("/", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.frontendexpert.io/api/fe/wordle-words"
    );
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch words" });
  }
});
