Feature: Crear nuevo usuario
  Pruebas para el endpoint POST /usuarios

  Background:
    * url 'https://api.ejemplo.com/usuarios'
    * def headers = read('request/post-happy-headers.json')

  @happy
  Scenario Outline: Crear usuario exitosamente (casos positivos)
    * def body = { nombre: '<nombre>', email: '<email>' }
    Given request body
    And headers headers
    When method post
    Then status 201
    And match response == read('response/post-201.json')
    And match response == '#(read("schemas/post-201.json"))'

    Examples: data/post-happy.csv

  @negative
  Scenario Outline: Error al crear usuario (casos negativos)
    * def body = { nombre: '<nombre>', email: '<email>' }
    Given request body
    And headers headers
    When method post
    Then status 400

    Examples: data/post-negative.csv
