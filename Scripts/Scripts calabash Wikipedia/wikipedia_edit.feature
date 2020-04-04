Feature: Edit Wikipedia

    Scenario: As a valid user I can Edit in Wikipedia
        Given I press view with id "fragment_onboarding_skip_button"
        When I swipe left
        When I swipe left
        Given I press view with id "main_drawer_login_button"
        Then I enter "jc.piza" into input field number 1
        Then I enter "1234567890$" into input field number 2
        Given I press view with id "login_button"
        Then I wait for 1 second
        Given I press view with id "button2"
        Then I press "Ediciones sugeridas"
        Then I should see "ETIQUETAS DE IMAGEN"