# Playwright MCP Server

Este directorio contiene el servidor MCP (Model Context Protocol) para la integración de Playwright con GitHub Copilot y VS Code.

## 🎯 ¿Qué es MCP?

MCP (Model Context Protocol) es un protocolo que permite a los modelos de lenguaje (como GitHub Copilot) interactuar con herramientas externas, proporcionando contexto y capacidades adicionales.

## 🛠️ Herramientas Disponibles

El servidor MCP expone las siguientes herramientas:

### 1. `run_tests`
Ejecuta tests de Playwright con Cucumber usando tags específicos.

**Parámetros:**
- `tag` (requerido): Tag de Cucumber (ej: @login, @smoke)
- `environment` (opcional): Ambiente (qa o dev), por defecto qa

**Ejemplo de uso con Copilot:**
```
"Ejecuta los tests con tag @smoke en el ambiente qa"
```

### 2. `get_test_results`
Obtiene los resultados del último test ejecutado, incluyendo estadísticas y detalles.

**Ejemplo de uso con Copilot:**
```
"Muéstrame los resultados del último test"
```

### 3. `list_features`
Lista todos los archivos de features disponibles con sus escenarios.

**Ejemplo de uso con Copilot:**
```
"¿Qué features tenemos disponibles?"
```

### 4. `get_feature_content`
Obtiene el contenido de un archivo de feature específico.

**Parámetros:**
- `featureName` (requerido): Nombre del archivo (ej: SauceDemo.feature)

**Ejemplo de uso con Copilot:**
```
"Muéstrame el contenido del feature SauceDemo.feature"
```

### 5. `generate_report`
Genera el reporte HTML de los tests ejecutados.

**Ejemplo de uso con Copilot:**
```
"Genera un reporte HTML de los tests"
```

### 6. `list_pages`
Lista todos los Page Objects disponibles en el proyecto.

**Ejemplo de uso con Copilot:**
```
"¿Qué page objects tenemos?"
```

### 7. `get_page_content`
Obtiene el contenido de un Page Object específico.

**Parámetros:**
- `pageName` (requerido): Nombre del page (ej: LoginPage.ts)

**Ejemplo de uso con Copilot:**
```
"Muéstrame el código del LoginPage.ts"
```

### 8. `get_project_structure`
Obtiene la estructura completa del proyecto de automatización.

**Ejemplo de uso con Copilot:**
```
"¿Cuál es la estructura del proyecto?"
```

## 🚀 Cómo Usar

### Con GitHub Copilot

Una vez configurado, simplemente pregunta en el chat de Copilot:

```
"Ejecuta los tests de login"
"¿Cuáles son los resultados del último test?"
"Muéstrame todos los page objects"
"Genera un reporte de los tests"
```

GitHub Copilot automáticamente usará las herramientas MCP disponibles para responder.

### Modo Manual (Testing)

Para probar el servidor MCP manualmente:

```bash
npm run mcp:start
```

O para desarrollo con auto-reload:

```bash
npm run mcp:dev
```

### Script de Prueba

Para verificar que el servidor funciona correctamente:

```bash
node mcp-server/test-mcp.js
```

## 📁 Estructura de Archivos

```
mcp-server/
├── index.js           # Servidor MCP principal
├── test-mcp.js       # Script de prueba
└── README.md         # Esta documentación
```

## 🔧 Configuración

El servidor se configura automáticamente a través de:

- `.vscode/mcp.json` - Configuración de MCP para VS Code
- `.vscode/settings.json` - Settings de VS Code con integración MCP
- `mcp-config.json` - Configuración global de MCP

## 🐛 Troubleshooting

### El servidor no inicia
- Verifica que las dependencias estén instaladas: `npm install`
- Asegúrate de tener Node.js >= 16

### Copilot no detecta las herramientas
- Reinicia VS Code después de la configuración
- Verifica que tienes GitHub Copilot habilitado
- Revisa la consola de salida de MCP en VS Code

### Los tests no se ejecutan
- Verifica que Playwright esté instalado: `npx playwright install`
- Asegúrate de tener los archivos `.env.qa` y `.env.dev` configurados

## 📚 Recursos

- [Model Context Protocol Specification](https://modelcontextprotocol.io/)
- [GitHub Copilot Documentation](https://docs.github.com/copilot)
- [Playwright Documentation](https://playwright.dev/)

