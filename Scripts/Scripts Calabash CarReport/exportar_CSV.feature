Feature: Exportar informacion a formato CSV

    Scenario: Cuando ingreso a la pantalla de Respaldo & Exportación, puedo exportar informacion de la aplicacion a formato .CSV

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
        And I press "Respaldo & Exportación"
        And I scroll down
        And I press "Exportar CSV"
        And I press the "REEMPLAZAR" button
        Then I see "Exportación a tarjeta SD exitosa."