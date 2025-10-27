Feature: Obtener usuario por ID
  Pruebas para el endpoint GET /usuarios/{id}

  Background:
    * url 'https://api.ejemplo.com/usuarios'

  @happy
  Scenario Outline: Obtener usuario existente (casos positivos)
    * def id = <id>
    Given path id
    When method get
    Then status 200
    And match response == read('response/get-200.json')
    And match response == '#(read("schemas/get-200.json"))'

    Examples: data/get-happy.csv

  @negative
  Scenario Outline: Usuario no encontrado (casos negativos)
    * def id = <id>
    Given path id
    When method get
    Then status 404

    Examples: data/get-negative.csv
