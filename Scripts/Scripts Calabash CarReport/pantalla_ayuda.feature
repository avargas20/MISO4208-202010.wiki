Feature: Pantalla de ayuda

  Scenario: Cuando ingreso a la pantalla de ayuda, veo todas las opciones disponibles de ayuda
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
    And I press "Ayuda"
    And I wait for 1 second
    Then I see "Inicio"
    Then I see "Tipos de combustible"
    Then I see "Consejos"
    Then I see "Cálculos"
    Then I see "CSV"