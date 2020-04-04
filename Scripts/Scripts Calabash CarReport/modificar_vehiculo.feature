Feature: Modificar vehiculo

  Scenario: Cuando ingreso a la pantalla de Vehiculos, deseo cambiar el nombre del vehiculo
    When I see "Primeros pazos"
    And I press button number 1 
    And I wait for 1 second
    And I enter "prueba" into input field number 1
    And I enter "1000" into input field number 2
    And I wait for 1 second
    And I press view with id "menu_save"
    And I wait for 1 second
    And I swipe left
    And I wait for 1 second
    And I press "Ajustes"
    And I wait for 1 second
    And I press "Vehículos"
    And I press "prueba"
    And I enter text "1" into field with id "edt_name"
    And I press view with id "menu_save"
    Then I see "prueba1"