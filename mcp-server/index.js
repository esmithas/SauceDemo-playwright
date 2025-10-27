#!/usr/bin/env node

/**
 * Playwright MCP Server
 * Proporciona herramientas de Playwright a través del Model Context Protocol
 * para integración con GitHub Copilot y VS Code
 */

const { Server } = require("@modelcontextprotocol/sdk/server/index.js");
const {
  StdioServerTransport,
} = require("@modelcontextprotocol/sdk/server/stdio.js");
const {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} = require("@modelcontextprotocol/sdk/types.js");
const { exec } = require("child_process");
const { promisify } = require("util");
const path = require("path");
const fs = require("fs").promises;

const execAsync = promisify(exec);

class PlaywrightMCPServer {
  constructor() {
    this.server = new Server(
      {
        name: "playwright-automation-server",
        version: "1.0.0",
      },
      {
        capabilities: {
          tools: {},
        },
      }
    );

    this.setupHandlers();
  }

  setupHandlers() {
    // Handler para listar herramientas disponibles
    this.server.setRequestHandler(ListToolsRequestSchema, async () => ({
      tools: [
        {
          name: "run_tests",
          description:
            "Ejecuta tests de Playwright con Cucumber usando tags específicos",
          inputSchema: {
            type: "object",
            properties: {
              tag: {
                type: "string",
                description:
                  "Tag de Cucumber para ejecutar (ej: @login, @smoke, @regression)",
              },
              environment: {
                type: "string",
                enum: ["qa", "dev"],
                description: "Ambiente donde ejecutar las pruebas (qa o dev)",
                default: "qa",
              },
            },
            required: ["tag"],
          },
        },
        {
          name: "get_test_results",
          description: "Obtiene los resultados del último test ejecutado",
          inputSchema: {
            type: "object",
            properties: {},
          },
        },
        {
          name: "list_features",
          description:
            "Lista todos los archivos de features disponibles con sus escenarios",
          inputSchema: {
            type: "object",
            properties: {},
          },
        },
        {
          name: "get_feature_content",
          description:
            "Obtiene el contenido de un archivo de feature específico",
          inputSchema: {
            type: "object",
            properties: {
              featureName: {
                type: "string",
                description:
                  "Nombre del archivo de feature (ej: SauceDemo.feature)",
              },
            },
            required: ["featureName"],
          },
        },
        {
          name: "generate_report",
          description: "Genera el reporte HTML de los tests ejecutados",
          inputSchema: {
            type: "object",
            properties: {},
          },
        },
        {
          name: "list_pages",
          description:
            "Lista todos los Page Objects disponibles en el proyecto",
          inputSchema: {
            type: "object",
            properties: {},
          },
        },
        {
          name: "get_page_content",
          description: "Obtiene el contenido de un Page Object específico",
          inputSchema: {
            type: "object",
            properties: {
              pageName: {
                type: "string",
                description: "Nombre del Page Object (ej: LoginPage.ts)",
              },
            },
            required: ["pageName"],
          },
        },
        {
          name: "get_project_structure",
          description:
            "Obtiene la estructura completa del proyecto de automatización",
          inputSchema: {
            type: "object",
            properties: {},
          },
        },
      ],
    }));

    // Handler para ejecutar herramientas
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;

      try {
        switch (name) {
          case "run_tests":
            return await this.runTests(args);
          case "get_test_results":
            return await this.getTestResults();
          case "list_features":
            return await this.listFeatures();
          case "get_feature_content":
            return await this.getFeatureContent(args);
          case "generate_report":
            return await this.generateReport();
          case "list_pages":
            return await this.listPages();
          case "get_page_content":
            return await this.getPageContent(args);
          case "get_project_structure":
            return await this.getProjectStructure();
          default:
            throw new Error(`Herramienta desconocida: ${name}`);
        }
      } catch (error) {
        return {
          content: [
            {
              type: "text",
              text: `Error ejecutando ${name}: ${error.message}`,
            },
          ],
          isError: true,
        };
      }
    });
  }

  async runTests(args) {
    const { tag, environment = "qa" } = args;
    const command = `npm run test:${environment} -- --tags "${tag}"`;

    try {
      const { stdout, stderr } = await execAsync(command, {
        cwd: path.join(__dirname, ".."),
        maxBuffer: 1024 * 1024 * 10, // 10MB buffer
      });

      return {
        content: [
          {
            type: "text",
            text: `✅ Tests ejecutados exitosamente\n\nComando: ${command}\n\n${stdout}\n${stderr}`,
          },
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: "text",
            text: `⚠️ Tests ejecutados con errores\n\nComando: ${command}\n\n${
              error.stdout || ""
            }\n${error.stderr || ""}\n\nError: ${error.message}`,
          },
        ],
      };
    }
  }

  async getTestResults() {
    try {
      const reportPath = path.join(
        __dirname,
        "..",
        "reports",
        "cucumber_report.json"
      );
      const reportContent = await fs.readFile(reportPath, "utf-8");
      const report = JSON.parse(reportContent);

      // Procesar y resumir los resultados
      let totalScenarios = 0;
      let passedScenarios = 0;
      let failedScenarios = 0;

      report.forEach((feature) => {
        feature.elements.forEach((scenario) => {
          totalScenarios++;
          const steps = scenario.steps;
          const hasFailed = steps.some(
            (step) => step.result.status === "failed"
          );
          if (hasFailed) {
            failedScenarios++;
          } else {
            passedScenarios++;
          }
        });
      });

      const summary = {
        total: totalScenarios,
        passed: passedScenarios,
        failed: failedScenarios,
        successRate:
          ((passedScenarios / totalScenarios) * 100).toFixed(2) + "%",
      };

      return {
        content: [
          {
            type: "text",
            text:
              `📊 Resultados del último test:\n\n` +
              `Total de escenarios: ${summary.total}\n` +
              `✅ Exitosos: ${summary.passed}\n` +
              `❌ Fallidos: ${summary.failed}\n` +
              `📈 Tasa de éxito: ${summary.successRate}\n\n` +
              `Detalles completos:\n${JSON.stringify(report, null, 2)}`,
          },
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: "text",
            text: `No se encontraron resultados de tests. Ejecuta primero un test con 'run_tests'.`,
          },
        ],
      };
    }
  }

  async listFeatures() {
    try {
      const featuresPath = path.join(
        __dirname,
        "..",
        "src",
        "test",
        "features"
      );
      const files = await fs.readdir(featuresPath);
      const featureFiles = files.filter((f) => f.endsWith(".feature"));

      let result = "📋 Features disponibles:\n\n";

      for (const file of featureFiles) {
        const content = await fs.readFile(
          path.join(featuresPath, file),
          "utf-8"
        );
        const lines = content.split("\n");
        const featureLine = lines.find((l) => l.trim().startsWith("Feature:"));
        const scenarios = lines.filter(
          (l) =>
            l.trim().startsWith("Scenario:") ||
            l.trim().startsWith("Scenario Outline:")
        );

        result += `📄 ${file}\n`;
        if (featureLine) {
          result += `   ${featureLine.trim()}\n`;
        }
        result += `   Escenarios: ${scenarios.length}\n\n`;
      }

      return {
        content: [
          {
            type: "text",
            text: result,
          },
        ],
      };
    } catch (error) {
      throw new Error(`Error listando features: ${error.message}`);
    }
  }

  async getFeatureContent(args) {
    const { featureName } = args;
    try {
      const featurePath = path.join(
        __dirname,
        "..",
        "src",
        "test",
        "features",
        featureName
      );
      const content = await fs.readFile(featurePath, "utf-8");

      return {
        content: [
          {
            type: "text",
            text: `📄 Contenido de ${featureName}:\n\n${content}`,
          },
        ],
      };
    } catch (error) {
      throw new Error(`Error leyendo feature: ${error.message}`);
    }
  }

  async generateReport() {
    try {
      const { stdout, stderr } = await execAsync("node generateReport.js", {
        cwd: path.join(__dirname, ".."),
      });

      return {
        content: [
          {
            type: "text",
            text: `✅ Reporte generado exitosamente\n\n${stdout}\n\nPuedes abrir el reporte en: reports/html/index.html`,
          },
        ],
      };
    } catch (error) {
      throw new Error(`Error generando reporte: ${error.message}`);
    }
  }

  async listPages() {
    try {
      const pagesPath = path.join(__dirname, "..", "src", "test", "pages");
      const files = await fs.readdir(pagesPath);
      const pageFiles = files.filter((f) => f.endsWith(".ts"));

      let result = "📦 Page Objects disponibles:\n\n";

      for (const file of pageFiles) {
        result += `📄 ${file}\n`;
      }

      return {
        content: [
          {
            type: "text",
            text: result,
          },
        ],
      };
    } catch (error) {
      throw new Error(`Error listando pages: ${error.message}`);
    }
  }

  async getPageContent(args) {
    const { pageName } = args;
    try {
      const pagePath = path.join(
        __dirname,
        "..",
        "src",
        "test",
        "pages",
        pageName
      );
      const content = await fs.readFile(pagePath, "utf-8");

      return {
        content: [
          {
            type: "text",
            text: `📄 Contenido de ${pageName}:\n\n${content}`,
          },
        ],
      };
    } catch (error) {
      throw new Error(`Error leyendo page: ${error.message}`);
    }
  }

  async getProjectStructure() {
    const structure = {
      features: [],
      pages: [],
      steps: [],
      selectors: [],
    };

    try {
      const basePath = path.join(__dirname, "..", "src", "test");

      // Leer features
      const featuresPath = path.join(basePath, "features");
      structure.features = await fs.readdir(featuresPath);

      // Leer pages
      const pagesPath = path.join(basePath, "pages");
      structure.pages = await fs.readdir(pagesPath);

      // Leer steps
      const stepsPath = path.join(basePath, "steps");
      structure.steps = await fs.readdir(stepsPath);

      // Leer selectors
      const selectorsPath = path.join(basePath, "selectors");
      structure.selectors = await fs.readdir(selectorsPath);

      return {
        content: [
          {
            type: "text",
            text: `🏗️ Estructura del proyecto:\n\n${JSON.stringify(
              structure,
              null,
              2
            )}`,
          },
        ],
      };
    } catch (error) {
      throw new Error(`Error obteniendo estructura: ${error.message}`);
    }
  }

  async run() {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error("Playwright MCP Server ejecutándose en stdio");
  }
}

// Iniciar el servidor
const server = new PlaywrightMCPServer();
server.run().catch(console.error);
