Feature: Log in Wikipedia

  Scenario: As a valid user I can Log in failed Wikipedia
    Given I press view with id "fragment_onboarding_skip_button"
    When I swipe left
    When I swipe left
    Given I press view with id "main_drawer_login_button"
    Then I take a screenshot
    Then I enter "dn.lecca" into input field number 1
    Then I enter "1234" into input field number 2
    Then I take a screenshot
    Given I press view with id "login_button"
    Then I take a screenshot
    Then I should see "El nombre de usuario o la contraseña que proporcionaste son incorrectos."

  Scenario: As a valid user I can Log in Wikipedia
    When I swipe left
    When I swipe left
    Given I press view with id "main_drawer_login_button"
    Then I enter "jc.piza" into input field number 1
    Then I enter "1234567890$" into input field number 2
    Then I take a screenshot
    Given I press view with id "login_button"
    Then I wait for 1 second
    Given I press view with id "button2"
    Then I take a screenshot
    Then I should see "Ediciones sugeridas"

  Scenario: As a valid user I can Log out Wikipedia
    Given I press view with id "button2"
    When I swipe left
    #When I swipe left
    Then I take a screenshot
    Given I press view with id "main_drawer_login_button"
    Given I press view with id "button1"
    Then I take a screenshot
    Then I should see "Sesión cerrada"