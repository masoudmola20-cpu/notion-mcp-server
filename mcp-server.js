import "dotenv/config";
import express from "express";
import axios from "axios";

const app = express();
app.use(express.json());

// =====================
// Notion Client
// =====================
const notion = axios.create({
  baseURL: "https://api.notion.com/v1",
  headers: {
    Authorization: `Bearer ${process.env.NOTION_TOKEN}`,
    "Notion-Version": "2022-06-28",
    "Content-Type": "application/json",
  },
});

// =====================
// MCP: List Tools (ساده‌شده)
// =====================
app.get("/mcp", (req, res) => {
  res.json({
    tools: [
      {
        name: "list_databases",
        description: "List all accessible Notion databases",
      },
      {
        name: "query_database",
        description: "Query a Notion database",
      },
    ],
  });
});

// =====================
// Tool Executor
// =====================
app.post("/mcp", async (req, res) => {
  const { tool, args } = req.body;

  try {
    // ---------------------
    // LIST DATABASES
    // ---------------------
    if (tool === "list_databases") {
      const result = await notion.post("/search", {
        filter: { property: "object", value: "database" },
      });

      return res.json(result.data);
    }

    // ---------------------
    // QUERY DATABASE
    // ---------------------
    if (tool === "query_database") {
      const { database_id } = args;

      const result = await notion.post(
        `/databases/${database_id}/query`
      );

      return res.json(result.data);
    }

    res.status(400).json({ error: "Unknown tool" });
  } catch (err) {
    res.status(500).json(err.response?.data || err.message);
  }
});

// =====================
app.listen(3000, () => {
  console.log("MCP Server running on port 3000");
});