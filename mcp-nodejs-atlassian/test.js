import { spawn } from "child_process";

const server = spawn("node", ["dist/index.js"], {
  stdio: ["pipe", "pipe", "inherit"]
});

const request = {
  jsonrpc: "2.0",
  id: 1,
  method: "tools/call",
  params: {
    name: "jira_create_issue",
    arguments: {
      projectKey: "KAN",
      issueType: "Task",
      summary: "TEST MCP - Incident WiFi",
      description: "Ticket créé automatiquement via MCP Jira pour test"
    }
  }
};

// 📤 envoyer vers MCP
server.stdin.write(JSON.stringify(request) + "\n");

// 📥 lire la réponse MCP
server.stdout.on("data", (data) => {
  console.log("MCP RESPONSE:", data.toString());
});