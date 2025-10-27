# 🚀 Guía Rápida: Playwright MCP + GitHub Copilot

## ¿Qué es esto?

Esta integración te permite controlar Playwright usando **lenguaje natural** a través de GitHub Copilot. ¡Ya no necesitas recordar comandos complejos!

## 📦 Instalación en 3 Pasos

### 1. Instalar Dependencias
```bash
npm install
```

### 2. Instalar Extensiones de VS Code
- [GitHub Copilot](https://marketplace.visualstudio.com/items?itemName=GitHub.copilot)
- [GitHub Copilot Chat](https://marketplace.visualstudio.com/items?itemName=GitHub.copilot-chat)
- [Playwright Test for VSCode](https://marketplace.visualstudio.com/items?itemName=ms-playwright.playwright)

### 3. Reiniciar VS Code
Cierra y vuelve a abrir VS Code para que detecte la configuración MCP.

---

## 💡 Ejemplos Prácticos

### Ejecutar Tests

**Tú dices:**
```
"Ejecuta los tests con tag @smoke"
```

**Copilot ejecuta:**
```bash
npm run test:qa -- --tags "@smoke"
```

---

### Ver Resultados

**Tú dices:**
```
"¿Cómo salieron los últimos tests?"
```

**Copilot responde:**
```
📊 Resultados del último test:

Total de escenarios: 5
✅ Exitosos: 4
❌ Fallidos: 1
📈 Tasa de éxito: 80%
```

---

### Explorar el Proyecto

**Tú dices:**
```
"¿Qué features tenemos?"
```

**Copilot responde:**
```
📋 Features disponibles:

📄 SauceDemo.feature
   Feature: Proceso de compra en Sauce Demo
   Escenarios: 2
```

---

### Ver Código

**Tú dices:**
```
"Muéstrame el código del LoginPage"
```

**Copilot muestra:**
El código completo del archivo `LoginPage.ts`

---

### Generar Reportes

**Tú dices:**
```
"Genera un reporte HTML"
```

**Copilot ejecuta:**
```bash
node generateReport.js
```
Y te indica dónde está el reporte.

---

## 🎯 Comandos Útiles

### Para Tests

| Lo que dices | Lo que hace |
|--------------|-------------|
| "Ejecuta los tests de login en qa" | Ejecuta tests con tag @login en ambiente qa |
| "Corre los tests en dev" | Ejecuta todos los tests en ambiente dev |
| "Ejecuta los tests de regresión" | Ejecuta tests con tag @regression |

### Para Exploración

| Lo que dices | Lo que hace |
|--------------|-------------|
| "Lista todos los features" | Muestra todos los archivos .feature |
| "Muéstrame los page objects" | Lista todos los Page Objects |
| "¿Cuál es la estructura?" | Muestra la estructura del proyecto |

### Para Desarrollo

| Lo que dices | Lo que hace |
|--------------|-------------|
| "Muéstrame el código de LoginPage" | Abre el contenido del LoginPage.ts |
| "¿Qué hay en el feature de SauceDemo?" | Muestra el contenido del feature |

---

## 🔍 Verificar que Funciona

### Prueba Manual

1. Abre la terminal en VS Code
2. Ejecuta:
```bash
node mcp-server/test-mcp.js
```

3. Deberías ver:
```
🧪 Iniciando test del servidor MCP de Playwright...
✅ Servidor iniciado
```

### Prueba con Copilot

1. Abre el chat de GitHub Copilot (Ctrl+Shift+I o Cmd+Shift+I)
2. Escribe: `"Lista los features disponibles"`
3. Deberías ver una respuesta con la lista de features

---

## 🐛 Solución de Problemas

### ❌ "No se encontraron herramientas MCP"

**Solución:**
1. Cierra completamente VS Code
2. Vuelve a abrirlo
3. Espera 30 segundos para que cargue MCP
4. Intenta de nuevo

### ❌ "Error: Executable doesn't exist"

**Solución:**
```bash
npx playwright install
```

### ❌ "No se encontraron archivos .env"

**Solución:**
```bash
cp env.example .env.qa
cp env.example .env.dev
```

### ❌ "El servidor MCP no responde"

**Solución:**
1. Verifica que Node.js esté instalado:
```bash
node --version  # Debe ser >= 16
```

2. Reinstala dependencias:
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## 🎓 Tips Pro

### 1. Sé Específico
✅ "Ejecuta los tests con tag @smoke en qa"
❌ "Corre tests"

### 2. Pregunta por Pasos
En lugar de "haz todo", pregunta:
1. "Lista los features"
2. "Muéstrame el contenido de SauceDemo.feature"
3. "Ejecuta los tests de ese feature"

### 3. Usa Contexto
"Basándote en los resultados del último test, ¿qué feature falló?"

---

## 📚 Recursos Adicionales

- [Documentación Completa MCP](./mcp-server/README.md)
- [README Principal](./readme.md)
- [Model Context Protocol Docs](https://modelcontextprotocol.io/)

---

## 🎉 ¡Listo!

Ahora puedes automatizar Playwright usando solo lenguaje natural. ¡Diviértete! 🚀

