Feature: Demo Data

  Scenario: Cuando ingreso a la pantalla principal y genero datos demo, veo todas las graficas
    When I see "Primeros pazos"
    And I press button number 1 
    And I wait for 1 second
    And I enter "prueba" into input field number 1
    And I enter "1000" into input field number 2
    And I wait for 1 second
    And I press view with id "menu_save"
    And I wait for 1 second
    And I press view with id "btn_report_options"
    And I wait for 1 second
    #No he logrado implementarlo