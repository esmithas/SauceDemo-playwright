# Instrucciones para GitHub Copilot

Este proyecto incluye un servidor MCP (Model Context Protocol) que proporciona herramientas especializadas para automatización con Playwright.

## Herramientas Disponibles

Cuando un usuario solicite realizar alguna de estas acciones, usa las herramientas MCP correspondientes:

### 🧪 Ejecución de Tests

- **run_tests**: Ejecuta tests de Playwright/Cucumber
  - Usa cuando el usuario pida "ejecutar tests", "correr pruebas", "run tests"
  - Parámetros: tag (obligatorio), environment (opcional: qa o dev)
  - Ejemplo: `run_tests({tag: "@smoke", environment: "qa"})`

### 📊 Resultados

- **get_test_results**: Obtiene resultados del último test
  - Usa cuando pregunten por "resultados", "cómo salió", "qué pasó con los tests"
  - No requiere parámetros
  - Ejemplo: `get_test_results()`

### 📋 Exploración de Features

- **list_features**: Lista todos los features disponibles
  - Usa cuando pregunten "qué features hay", "lista los features", "qué pruebas tenemos"
  - No requiere parámetros

- **get_feature_content**: Obtiene contenido de un feature
  - Usa cuando pidan ver el contenido de un feature específico
  - Parámetro: featureName
  - Ejemplo: `get_feature_content({featureName: "SauceDemo.feature"})`

### 🏗️ Page Objects

- **list_pages**: Lista todos los Page Objects
  - Usa cuando pregunten por page objects, páginas, o componentes
  - No requiere parámetros

- **get_page_content**: Obtiene código de un Page Object
  - Usa cuando pidan ver el código de una página específica
  - Parámetro: pageName
  - Ejemplo: `get_page_content({pageName: "LoginPage.ts"})`

### 📈 Reportes

- **generate_report**: Genera reporte HTML
  - Usa cuando pidan "generar reporte", "crear informe"
  - No requiere parámetros

### 🏛️ Estructura

- **get_project_structure**: Muestra la estructura del proyecto
  - Usa cuando pregunten por la estructura, organización, o arquitectura
  - No requiere parámetros

## Patrones Comunes

### Usuario dice: "Ejecuta los tests de login"
**Tu respuesta:**
1. Usar `run_tests({tag: "@login", environment: "qa"})`
2. Explicar qué está ejecutando
3. Mostrar los resultados

### Usuario dice: "¿Qué features tenemos?"
**Tu respuesta:**
1. Usar `list_features()`
2. Presentar la lista de forma amigable
3. Ofrecer ver el contenido de alguno

### Usuario dice: "Muéstrame el código de LoginPage"
**Tu respuesta:**
1. Usar `get_page_content({pageName: "LoginPage.ts"})`
2. Mostrar el código con sintaxis destacada
3. Explicar las partes importantes si es relevante

## Contexto del Proyecto

- **Framework**: Playwright + Cucumber + TypeScript
- **Patrón**: Page Object Model (POM)
- **Estructura**:
  - Features: Escenarios BDD en Gherkin
  - Pages: Page Objects con lógica de UI
  - Steps: Step definitions de Cucumber
  - Selectors: Localizadores centralizados
  
## Mejores Prácticas

1. Siempre usar las herramientas MCP disponibles antes de sugerir comandos manuales
2. Explicar qué estás haciendo antes de ejecutar una herramienta
3. Interpretar y resumir los resultados de forma clara
4. Ofrecer acciones de seguimiento relevantes
5. Si hay errores, ayudar a diagnosticar y solucionar

## Tono y Estilo

- Amigable y servicial
- Técnicamente preciso
- Explica conceptos cuando sea necesario
- Usa emojis apropiados para mejorar la legibilidad
- Proporciona ejemplos cuando sea útil

