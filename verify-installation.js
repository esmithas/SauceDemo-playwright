#!/usr/bin/env node

/**
 * Script de verificación de instalación completa
 * Verifica que todos los componentes de MCP y Playwright estén correctamente instalados
 */

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

console.log("🔍 Verificando instalación de Playwright MCP...\n");

const checks = [];

// Función auxiliar para ejecutar comandos
function execCommand(command) {
  try {
    return execSync(command, { encoding: "utf8", stdio: "pipe" });
  } catch (error) {
    return null;
  }
}

// Función auxiliar para verificar archivos
function checkFile(filePath, description) {
  const exists = fs.existsSync(filePath);
  checks.push({
    name: description,
    status: exists ? "✅" : "❌",
    passed: exists,
  });
  return exists;
}

// Función auxiliar para verificar comandos
function checkCommand(command, description) {
  const result = execCommand(command);
  const passed = result !== null;
  checks.push({
    name: description,
    status: passed ? "✅" : "❌",
    passed: passed,
    details: passed ? result.trim().split("\n")[0] : "No encontrado",
  });
  return passed;
}

console.log("📋 Verificando prerequisitos...\n");

// 1. Node.js
checkCommand("node --version", "Node.js instalado");

// 2. npm
checkCommand("npm --version", "npm instalado");

// 3. Git
checkCommand("git --version", "Git instalado");

console.log("\n📦 Verificando dependencias...\n");

// 4. node_modules
checkFile("node_modules", "node_modules existe");

// 5. Playwright instalado
const hasPlaywright = checkCommand(
  "npx playwright --version",
  "Playwright CLI"
);

// 6. MCP SDK instalado
const mcpSdkPath = path.join("node_modules", "@modelcontextprotocol", "sdk");
checkFile(mcpSdkPath, "MCP SDK instalado");

console.log("\n⚙️ Verificando configuración...\n");

// 7. Archivos de ambiente
checkFile(".env.qa", "Archivo .env.qa");
checkFile(".env.dev", "Archivo .env.dev");

// 8. Configuración VS Code
checkFile(".vscode/settings.json", "VS Code settings.json");
checkFile(".vscode/mcp.json", "VS Code mcp.json");
checkFile(".vscode/extensions.json", "VS Code extensions.json");

// 9. Configuración MCP
checkFile("mcp-config.json", "Archivo mcp-config.json");

console.log("\n🚀 Verificando servidor MCP...\n");

// 10. Servidor MCP
checkFile("mcp-server/index.js", "Servidor MCP principal");
checkFile("mcp-server/test-mcp.js", "Script de prueba MCP");
checkFile("mcp-server/README.md", "Documentación del servidor");

console.log("\n📚 Verificando documentación...\n");

// 11. Documentación
checkFile("MCP-QUICKSTART.md", "Guía rápida MCP");
checkFile("INSTALLATION.md", "Guía de instalación");
checkFile("EXAMPLES.md", "Ejemplos de uso");
checkFile("CHANGELOG-MCP.md", "Changelog de MCP");

console.log("\n🏗️ Verificando estructura del proyecto...\n");

// 12. Estructura de directorios
checkFile("src/test/features", "Directorio de features");
checkFile("src/test/pages", "Directorio de pages");
checkFile("src/test/steps", "Directorio de steps");
checkFile("src/test/selectors", "Directorio de selectors");

console.log("\n" + "=".repeat(60) + "\n");
console.log("📊 RESUMEN DE VERIFICACIÓN\n");
console.log("=".repeat(60) + "\n");

// Contar checks pasados y fallidos
const passed = checks.filter((c) => c.passed).length;
const failed = checks.filter((c) => !c.passed).length;
const total = checks.length;

// Mostrar resultados
checks.forEach((check) => {
  console.log(`${check.status} ${check.name}`);
  if (check.details) {
    console.log(`   ${check.details}`);
  }
});

console.log("\n" + "=".repeat(60) + "\n");
console.log(`Total: ${total} verificaciones`);
console.log(`✅ Pasadas: ${passed}`);
console.log(`❌ Fallidas: ${failed}`);
console.log(`📈 Tasa de éxito: ${((passed / total) * 100).toFixed(1)}%`);
console.log("\n" + "=".repeat(60) + "\n");

// Recomendaciones basadas en fallos
if (failed > 0) {
  console.log("⚠️ ACCIONES RECOMENDADAS:\n");

  if (!checks.find((c) => c.name.includes("node_modules")).passed) {
    console.log("1. Instala las dependencias:");
    console.log("   npm install\n");
  }

  if (!checks.find((c) => c.name.includes("Playwright CLI")).passed) {
    console.log("2. Instala los navegadores de Playwright:");
    console.log("   npx playwright install\n");
  }

  if (!checks.find((c) => c.name.includes(".env")).passed) {
    console.log("3. Crea los archivos de ambiente:");
    console.log("   cp env.example .env.qa");
    console.log("   cp env.example .env.dev\n");
  }

  console.log("📖 Para más información, consulta: INSTALLATION.md\n");
} else {
  console.log("🎉 ¡TODO ESTÁ CORRECTAMENTE INSTALADO!\n");
  console.log("🚀 Próximos pasos:\n");
  console.log("1. Reinicia VS Code para cargar la configuración MCP");
  console.log("2. Asegúrate de tener GitHub Copilot habilitado");
  console.log("3. Prueba el servidor MCP:");
  console.log("   node mcp-server/test-mcp.js\n");
  console.log("4. Abre el chat de Copilot y prueba:");
  console.log('   "Lista los features disponibles"\n');
  console.log("📖 Lee la guía rápida: MCP-QUICKSTART.md\n");
}

console.log("=".repeat(60) + "\n");

// Exit code basado en el resultado
process.exit(failed > 0 ? 1 : 0);
