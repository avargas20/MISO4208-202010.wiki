Feature: Agregar recordatorio

  Scenario: Cuando ingreso un vehiculo, deseo agregar un recordatorio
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
    And I press "Recordatorios"
    And I press view with id "menu_add_reminder"
    And I wait for 1 second
    And I enter text "prueba" into field with id "edt_title"
    And I enter text "1" into field with id "edt_after_distance"
    And I enter text "1" into field with id "edt_after_time"
    And I press view with id "menu_save"
    Then I see "prueba"
