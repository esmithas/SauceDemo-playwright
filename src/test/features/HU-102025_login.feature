Feature: Inicio de sesión
  Como Usuario registrado
  Quiero iniciar sesión con correo y contraseña válidos
  Para acceder a funcionalidades personalizadas y seguras

  @smoke @usuario_valido @prioridad_alta
  Scenario: Inicio de sesión exitoso con credenciales válidas
    Given la página de login está abierta en "https://www.saucedemo.com/"
    And el campo "correo" contiene "usuario@valido.com"
    And el campo "contraseña" contiene "Password123"
    When el usuario hace clic en "Iniciar sesión"
    Then el usuario verá la página de inicio con su nombre
    And no se mostrará un mensaje de error

  @negative @credenciales_incorrectas @prioridad_alta
  Scenario Outline: Intento de login con credenciales incorrectas muestra error
    Given la página de login está abierta en "https://www.saucedemo.com/"
    And el campo "correo" contiene "<email>"
    And el campo "contraseña" contiene "<password>"
    When el usuario hace clic en "Iniciar sesión"
    Then se mostrará el mensaje de error "Correo o contraseña incorrectos"

    Examples:
      | email                 | password     |
      | usuario@valido.com    | incorrecta   |
      | usuario@invalido.com  | Password123  |

  @validation @formato_email @prioridad_media
  Scenario: Formato de correo inválido muestra mensaje de error de validación
    Given la página de login está abierta en "https://www.saucedemo.com/"
    And el campo "correo" contiene "usuario@valido"
    And el campo "contraseña" contiene "Password123"
    When el usuario hace clic en "Iniciar sesión"
    Then se mostrará el mensaje de validación "Formato de correo inválido"
    And el intento de autenticación no se envía al servidor

  @edge @campos_vacios @prioridad_alta
  Scenario: Botón de login deshabilitado cuando campos están vacíos
    Given la página de login está abierta en "https://www.saucedemo.com/"
    And los campos "correo" y "contraseña" están vacíos
    Then el botón "Iniciar sesión" está deshabilitado

  @boundary @longitud_contraseña @prioridad_media
  Scenario Outline: Validación de longitud mínima de contraseña (8 caracteres)
    Given la página de login está abierta en "https://www.saucedemo.com/"
    And el campo "correo" contiene "usuario@valido.com"
    And el campo "contraseña" contiene "<password>"
    When el usuario hace clic en "Iniciar sesión"
    Then el sistema aceptará o rechazará el intento según la longitud

    Examples:
      | password     | resultado_esperado                                  |
      | Pass12       | mostrar mensaje "La contraseña debe tener al menos 8 caracteres" |
      | Pass1234     | proceder al proceso de autenticación                |

  @retry @no_block @prioridad_baja
  Scenario: Reintentos sucesivos sin bloqueo del usuario
    Given la página de login está abierta en "https://www.saucedemo.com/"
    And el campo "correo" contiene "usuario@valido.com"
    And el campo "contraseña" contiene "incorrecta"
    When el usuario intenta iniciar sesión 3 veces con credenciales incorrectas
    Then en cada intento se mostrará "Correo o contraseña incorrectos"
    And el usuario no queda bloqueado después de los reintentos

  @security @contraseña_limite_superior @prioridad_baja
  Scenario: Contraseña exactamente 8 caracteres es aceptada
    Given la página de login está abierta en "https://www.saucedemo.com/"
    And el campo "correo" contiene "usuario@valido.com"
    And el campo "contraseña" contiene "Abcde123"
    When el usuario hace clic en "Iniciar sesión"
    Then el inicio de sesión procede (si las credenciales son correctas)
