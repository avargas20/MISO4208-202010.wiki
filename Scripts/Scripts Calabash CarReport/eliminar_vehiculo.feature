Feature: Eliminar vehiculo

  Scenario: Cuando ingreso a la pantalla de Vehiculos, deseo eliminar un vehiculo cuando solo existe uno, por lo que el sistema no debe permitirlo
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
    And I long press "prueba"
    And I press view with id "menu_delete"
    Then I see "El último vehículo no se puede eliminar."