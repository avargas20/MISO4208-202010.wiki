Feature: Registrar vehículo

  Scenario: Como nuevo usuario, cuando intento registrar un vehiculo sin nombre, encuentro un mensaje de error
    When I see "Primeros pazos"
    And I press button number 1 
    And I wait for 1 second
    And I press view with id "menu_save"
    Then I see "No debe estar"

  Scenario: Como nuevo usuario, cuando abro la aplicacion por primera vez, deseo registrar un vehículo de forma exitosa
    When I see "Primeros pazos"
    And I press button number 1 
    And I wait for 1 second
    And I enter "prueba" into input field number 1
    And I enter "1000" into input field number 2
    And I wait for 1 second
    And I press view with id "menu_save"
    And I wait for 1 second
    And I swipe left
    Then I see "prueba"
