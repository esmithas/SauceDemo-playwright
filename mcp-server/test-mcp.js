#!/usr/bin/env node

/**
 * Script de prueba para verificar que el servidor MCP funciona correctamente
 */

const { spawn } = require("child_process");
const path = require("path");
const readline = require("readline");

console.log("🧪 Iniciando test del servidor MCP de Playwright...\n");

// Iniciar el servidor MCP
const serverPath = path.join(__dirname, "index.js");
const server = spawn("node", [serverPath]);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let messageId = 1;

// Función para enviar mensajes JSON-RPC
function sendMessage(method, params = {}) {
  const message = {
    jsonrpc: "2.0",
    id: messageId++,
    method: method,
    params: params,
  };

  server.stdin.write(JSON.stringify(message) + "\n");
}

// Manejar la salida del servidor
server.stdout.on("data", (data) => {
  console.log("📨 Respuesta del servidor:", data.toString());
});

server.stderr.on("data", (data) => {
  console.error("⚠️ Error del servidor:", data.toString());
});

server.on("close", (code) => {
  console.log(`\n👋 Servidor cerrado con código ${code}`);
  rl.close();
  process.exit(code);
});

// Inicialización
console.log("📋 Comandos disponibles:");
console.log("  1. list     - Listar herramientas disponibles");
console.log("  2. features - Listar features disponibles");
console.log("  3. pages    - Listar page objects");
console.log("  4. structure - Ver estructura del proyecto");
console.log("  5. exit     - Salir\n");

setTimeout(() => {
  console.log(
    "✅ Servidor iniciado. Enviando solicitud de listado de herramientas...\n"
  );
  sendMessage("tools/list");
}, 1000);

// Interfaz interactiva
rl.on("line", (input) => {
  const cmd = input.trim().toLowerCase();

  switch (cmd) {
    case "list":
      sendMessage("tools/list");
      break;
    case "features":
      sendMessage("tools/call", {
        name: "list_features",
        arguments: {},
      });
      break;
    case "pages":
      sendMessage("tools/call", {
        name: "list_pages",
        arguments: {},
      });
      break;
    case "structure":
      sendMessage("tools/call", {
        name: "get_project_structure",
        arguments: {},
      });
      break;
    case "exit":
      console.log("👋 Cerrando servidor...");
      server.kill();
      break;
    default:
      console.log(
        "❌ Comando no reconocido. Usa: list, features, pages, structure, o exit"
      );
  }
});

// Manejo de señales para cerrar gracefully
process.on("SIGINT", () => {
  console.log("\n\n⚠️ Recibida señal de interrupción...");
  server.kill();
});
