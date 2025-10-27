# 📦 Guía Completa de Instalación

Esta guía te llevará paso a paso para configurar el proyecto con soporte completo de MCP y GitHub Copilot.

## 📋 Prerequisitos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** >= 16.x ([Descargar](https://nodejs.org/))
- **npm** >= 8.x (viene con Node.js)
- **Git** ([Descargar](https://git-scm.com/))
- **VS Code** ([Descargar](https://code.visualstudio.com/))

## 🚀 Instalación Paso a Paso

### 1. Clonar el Repositorio

```bash
git clone <tu-repositorio>
cd playwright-automation
```

### 2. Instalar Dependencias

```bash
npm install
```

Este comando instalará todas las dependencias necesarias, incluyendo:
- Playwright
- Cucumber
- TypeScript
- SDK de MCP
- Y más...

### 3. Instalar Navegadores de Playwright

```bash
npx playwright install
```

Este paso es **obligatorio**. Sin los navegadores, los tests no podrán ejecutarse.

### 4. Configurar Variables de Ambiente

Copia los archivos de ejemplo y configúralos:

```bash
# En Windows (PowerShell)
Copy-Item env.example .env.qa
Copy-Item env.example .env.dev

# En Mac/Linux
cp env.example .env.qa
cp env.example .env.dev
```

Edita los archivos `.env.qa` y `.env.dev` con tus URLs:

```env
URL_BASE=https://www.saucedemo.com
```

### 5. Instalar Extensiones de VS Code

Abre VS Code en el proyecto:

```bash
code .
```

Cuando VS Code abra, aparecerá una notificación recomendando extensiones. Haz clic en **"Install All"** o instala manualmente:

1. [GitHub Copilot](https://marketplace.visualstudio.com/items?itemName=GitHub.copilot)
2. [GitHub Copilot Chat](https://marketplace.visualstudio.com/items?itemName=GitHub.copilot-chat)
3. [Playwright Test for VSCode](https://marketplace.visualstudio.com/items?itemName=ms-playwright.playwright)
4. [Cucumber (Gherkin) Full Support](https://marketplace.visualstudio.com/items?itemName=alexkrechik.cucumberautocomplete)

### 6. Configurar GitHub Copilot

Si aún no tienes GitHub Copilot:

1. Ve a [GitHub Copilot](https://github.com/features/copilot)
2. Inicia una suscripción (hay prueba gratis)
3. Inicia sesión en VS Code con tu cuenta de GitHub
4. Autoriza GitHub Copilot

### 7. Reiniciar VS Code

**Importante:** Cierra y vuelve a abrir VS Code para que detecte la configuración MCP.

```
1. Ctrl+Shift+P (o Cmd+Shift+P en Mac)
2. Escribe "Reload Window"
3. Presiona Enter
```

## ✅ Verificar la Instalación

### Paso 1: Verificar Node.js y npm

```bash
node --version  # Debe mostrar v16.x.x o superior
npm --version   # Debe mostrar 8.x.x o superior
```

### Paso 2: Verificar Playwright

```bash
npx playwright --version
```

Debería mostrar la versión instalada (ej: `Version 1.49.1`).

### Paso 3: Verificar el Servidor MCP

```bash
node mcp-server/test-mcp.js
```

Deberías ver:
```
🧪 Iniciando test del servidor MCP de Playwright...
✅ Servidor iniciado. Enviando solicitud de listado de herramientas...
```

Presiona `Ctrl+C` para salir.

### Paso 4: Ejecutar un Test de Prueba

```bash
npm run test:qa -- --tags "@smoke"
```

Si todo está bien, deberías ver los tests ejecutándose.

### Paso 5: Probar con GitHub Copilot

1. Abre el chat de Copilot: `Ctrl+Shift+I` (o `Cmd+Shift+I` en Mac)
2. Escribe: `"Lista los features disponibles"`
3. Copilot debería responder con la lista de features

Si ves la lista, ¡todo está funcionando! 🎉

## 🐛 Solución de Problemas Comunes

### Problema: "Executable doesn't exist at..."

**Causa:** Navegadores de Playwright no instalados.

**Solución:**
```bash
npx playwright install
```

### Problema: "Cannot find module '@modelcontextprotocol/sdk'"

**Causa:** Dependencias no instaladas correctamente.

**Solución:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Problema: "GitHub Copilot no detecta herramientas MCP"

**Causa:** VS Code no ha cargado la configuración MCP.

**Solución:**
1. Cierra completamente VS Code (no solo la ventana)
2. Vuelve a abrirlo
3. Espera 30 segundos
4. Intenta nuevamente

### Problema: "Error: ENOENT: no such file or directory, open '.env.qa'"

**Causa:** Archivos de ambiente no creados.

**Solución:**
```bash
cp env.example .env.qa
cp env.example .env.dev
```

### Problema: Tests fallan con "Navigation timeout"

**Causa:** URL incorrecta o sitio no disponible.

**Solución:**
1. Verifica la URL en `.env.qa` y `.env.dev`
2. Asegúrate de tener conexión a internet
3. Prueba abrir la URL en un navegador manualmente

## 🔍 Verificación Completa

Ejecuta estos comandos en orden para verificar que todo funciona:

```bash
# 1. Verificar instalación
node --version
npm --version

# 2. Verificar dependencias
npm list --depth=0

# 3. Verificar Playwright
npx playwright --version

# 4. Verificar archivos de configuración
ls -la .env.qa .env.dev  # En Mac/Linux
dir .env.qa .env.dev     # En Windows

# 5. Probar servidor MCP (salir con Ctrl+C)
node mcp-server/test-mcp.js

# 6. Ejecutar tests
npm run test:qa -- --tags "@smoke"

# 7. Generar reporte
node generateReport.js
```

Si todos estos pasos funcionan, ¡estás listo para empezar! 🚀

## 📚 Próximos Pasos

1. Lee la [Guía Rápida de MCP](./MCP-QUICKSTART.md)
2. Explora los [Features disponibles](./src/test/features/)
3. Revisa la [documentación del servidor MCP](./mcp-server/README.md)
4. Comienza a usar Copilot con comandos en lenguaje natural

## 💡 Recursos Adicionales

- [README Principal](./readme.md)
- [Guía Rápida MCP](./MCP-QUICKSTART.md)
- [Documentación Playwright](https://playwright.dev/)
- [Documentación Cucumber](https://cucumber.io/docs/cucumber/)
- [GitHub Copilot Docs](https://docs.github.com/copilot)

## 🆘 ¿Necesitas Ayuda?

Si encuentras problemas que no están cubiertos aquí:

1. Revisa los [Issues del repositorio](../../issues)
2. Crea un nuevo issue con:
   - Descripción del problema
   - Pasos para reproducir
   - Logs de error
   - Versiones de software (Node, npm, etc.)

---

**¡Feliz testing!** 🎉

