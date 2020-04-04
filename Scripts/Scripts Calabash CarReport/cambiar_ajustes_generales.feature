Feature: Cambiar ajustes generales

  Scenario: Cuando ingreso a la pantalla de Ajustes generales, deseo cambiar el registro de distancia a distancia por viaje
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
    And I press "Ajustes generales"
    And I press "Modo registro de distancia"
    And I press "Distancia por viaje"
    Then I see "Distancia por viaje"