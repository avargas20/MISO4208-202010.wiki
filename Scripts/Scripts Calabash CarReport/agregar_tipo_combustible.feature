Feature: Agregar un nuevo tipo de combustible

  Scenario: Cuando ingreso a la pantalla de tipos de combustible, deseo agregar uno nuevo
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
    And I press "Tipos de combustible"
    And I press view with id "menu_add_fuel_type"
    And I enter text "nuevo" into field with id "edt_name"
    And I enter text "nueva" into field with id "edt_category"
    And I press view with id "btn_ok"
    Then I see "nuevo"