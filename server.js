import "dotenv/config";
import express from "express";

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

// test endpoint
app.get("/health", (req, res) => {
  res.json({ status: "OK", service: "notion-mcp" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});