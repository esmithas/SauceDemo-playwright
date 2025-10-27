# 📝 Ejemplos de Uso con GitHub Copilot y MCP

Esta guía contiene ejemplos prácticos de cómo usar GitHub Copilot con el servidor MCP de Playwright.

## 🎯 Escenarios Comunes

### 1. Ejecutar Tests Específicos

#### Ejemplo 1: Tests de Login
**Tu pregunta:**
```
"Ejecuta los tests de login en el ambiente de QA"
```

**Lo que hace Copilot:**
- Identifica el tag apropiado (@login)
- Usa la herramienta `run_tests`
- Ejecuta: `npm run test:qa -- --tags "@login"`
- Muestra los resultados

**Respuesta esperada:**
```
✅ Tests ejecutados exitosamente

Comando: npm run test:qa -- --tags "@login"

[Salida del test...]
```

---

#### Ejemplo 2: Tests de Smoke
**Tu pregunta:**
```
"Corre los smoke tests en dev"
```

**Respuesta de Copilot:**
```
✅ Ejecutando tests con tag @smoke en ambiente dev...
```

---

### 2. Revisar Resultados

#### Ejemplo 1: Resultados Básicos
**Tu pregunta:**
```
"¿Cómo salieron los tests?"
```

**Respuesta de Copilot:**
```
📊 Resultados del último test:

Total de escenarios: 5
✅ Exitosos: 4
❌ Fallidos: 1
📈 Tasa de éxito: 80%
```

---

#### Ejemplo 2: Análisis de Fallos
**Tu pregunta:**
```
"Muéstrame detalles de los tests que fallaron"
```

**Respuesta de Copilot:**
- Analiza el reporte JSON
- Identifica los escenarios fallidos
- Muestra los pasos que causaron el fallo

---

### 3. Explorar el Proyecto

#### Ejemplo 1: Listar Features
**Tu pregunta:**
```
"¿Qué features de prueba tenemos?"
```

**Respuesta de Copilot:**
```
📋 Features disponibles:

📄 SauceDemo.feature
   Feature: Proceso de compra en Sauce Demo
   Escenarios: 2
```

---

#### Ejemplo 2: Ver Contenido de Feature
**Tu pregunta:**
```
"Muéstrame qué hay en el feature de SauceDemo"
```

**Respuesta de Copilot:**
```gherkin
Feature: Proceso de compra en Sauce Demo
  
  Scenario: Usuario puede iniciar sesión exitosamente
    Given el usuario está en la página de login
    When ingresa credenciales válidas
    Then debería ver el dashboard de productos
```

---

### 4. Trabajar con Page Objects

#### Ejemplo 1: Listar Pages
**Tu pregunta:**
```
"¿Qué page objects tenemos disponibles?"
```

**Respuesta de Copilot:**
```
📦 Page Objects disponibles:

📄 BasePage.ts
📄 LoginPage.ts
📄 ProductsPage.ts
📄 CartPage.ts
📄 CheckoutPage.ts
```

---

#### Ejemplo 2: Ver Código de Page
**Tu pregunta:**
```
"Muéstrame el código del LoginPage"
```

**Respuesta de Copilot:**
Muestra el código completo con explicaciones de las partes importantes.

---

### 5. Generar Reportes

#### Ejemplo 1: Generar Reporte HTML
**Tu pregunta:**
```
"Genera un reporte HTML de los tests"
```

**Respuesta de Copilot:**
```
✅ Reporte generado exitosamente

Puedes abrir el reporte en: reports/html/index.html
```

---

### 6. Debugging y Desarrollo

#### Ejemplo 1: Entender Estructura
**Tu pregunta:**
```
"¿Cuál es la estructura del proyecto?"
```

**Respuesta de Copilot:**
```json
{
  "features": ["SauceDemo.feature"],
  "pages": [
    "BasePage.ts",
    "LoginPage.ts",
    "ProductsPage.ts",
    "CartPage.ts",
    "CheckoutPage.ts"
  ],
  "steps": [
    "BaseSteps.ts",
    "LoginStep.ts",
    "ProductsStep.ts",
    "CartStep.ts",
    "CheckoutStep.ts"
  ],
  "selectors": [
    "BaseSelectors.ts",
    "LoginSelectors.ts",
    "ProductsSelectors.ts",
    "CartSelectors.ts",
    "CheckoutSelectors.ts"
  ]
}
```

---

#### Ejemplo 2: Añadir Nuevo Test
**Tu pregunta:**
```
"Quiero añadir un test para verificar el carrito de compras. ¿Qué necesito?"
```

**Respuesta de Copilot:**
- Muestra la estructura actual del proyecto
- Sugiere dónde añadir el nuevo escenario
- Muestra el CartPage.ts para referencia
- Propone un esqueleto del nuevo test

---

## 🔄 Flujos de Trabajo Completos

### Flujo 1: Nueva Feature
```
1. "¿Qué features tenemos?"
   → Ver lista de features

2. "Muéstrame el contenido de SauceDemo.feature"
   → Ver estructura del feature

3. "Quiero añadir un test para logout"
   → Copilot sugiere cómo añadirlo

4. [Añades el test]

5. "Ejecuta solo el nuevo test de logout"
   → Copilot ejecuta con el tag apropiado
```

### Flujo 2: Debugging
```
1. "Ejecuta los tests de regression"
   → Ejecuta todos los tests

2. "Muéstrame los resultados"
   → Ve que hay fallos

3. "¿Qué tests fallaron?"
   → Copilot identifica los fallos

4. "Muéstrame el código del LoginPage"
   → Revisa el código

5. [Corriges el problema]

6. "Ejecuta solo los tests que fallaron"
   → Verifica que ahora pasen
```

### Flujo 3: Revisión de Código
```
1. "Lista todos los page objects"
   → Ver qué páginas hay

2. "Muéstrame el LoginPage"
   → Revisar implementación

3. "Muéstrame el ProductsPage"
   → Comparar patrones

4. "¿Hay alguna inconsistencia en los page objects?"
   → Copilot analiza y sugiere mejoras
```

---

## 💡 Preguntas Avanzadas

### Análisis de Cobertura
```
"¿Qué funcionalidades no tienen tests?"
"¿Cuántos escenarios tenemos por feature?"
"¿Qué porcentaje de éxito tenemos históricamente?"
```

### Mejores Prácticas
```
"¿Estamos siguiendo el patrón POM correctamente?"
"¿Hay código duplicado en los page objects?"
"¿Los selectores están bien organizados?"
```

### Optimización
```
"¿Qué tests toman más tiempo?"
"¿Podemos paralelizar algunos tests?"
"¿Hay algún paso redundante en los escenarios?"
```

---

## 🎓 Tips para Mejores Resultados

### 1. Sé Específico
✅ **Bueno:** "Ejecuta los tests de login en qa"
❌ **Malo:** "Corre algo"

### 2. Usa Contexto
✅ **Bueno:** "Basándote en el LoginPage, ¿cómo implemento el LogoutPage?"
❌ **Malo:** "Dame código de logout"

### 3. Pregunta por Pasos
✅ **Bueno:** 
- "Lista los features"
- "Muéstrame el contenido de SauceDemo"
- "Ejecuta ese feature"

❌ **Malo:** "Haz todo lo de los tests"

### 4. Usa Lenguaje Natural
✅ **Bueno:** "¿Qué page objects tenemos?"
✅ **Bueno:** "Ejecuta los smoke tests"
✅ **Bueno:** "Muéstrame los resultados"

### 5. Pide Explicaciones
✅ "¿Por qué falló este test?"
✅ "¿Qué hace el método fillCheckoutInformation?"
✅ "Explícame cómo funciona el patrón POM aquí"

---

## 🚀 Comandos Rápidos

| Quieres... | Di... |
|------------|-------|
| Ejecutar tests | "Ejecuta los tests con tag @smoke" |
| Ver resultados | "Muéstrame los resultados" |
| Listar features | "¿Qué features tenemos?" |
| Ver un feature | "Muéstrame el contenido de [nombre].feature" |
| Listar pages | "Lista los page objects" |
| Ver código page | "Muéstrame el código de [nombre]Page" |
| Generar reporte | "Genera un reporte HTML" |
| Ver estructura | "¿Cuál es la estructura del proyecto?" |

---

## 🎉 Experimenta

No tengas miedo de experimentar. Algunas preguntas interesantes:

- "¿Cómo está organizado este proyecto?"
- "¿Qué buenas prácticas estamos usando?"
- "¿Hay algo que podríamos mejorar?"
- "Explícame cómo funciona el flujo de login"
- "¿Qué diferencia hay entre qa y dev?"

¡GitHub Copilot con MCP está aquí para ayudarte! 🚀

