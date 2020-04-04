Feature: Crear respaldo

    Scenario: Cuando ingreso a la pantalla de Respaldo & Exportación, puedo generar una copia de respaldo satisfactoriamente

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
        And I press "Respaldar"
        And I press the "REEMPLAZAR" button
        Then I see "Respaldo al archivo"