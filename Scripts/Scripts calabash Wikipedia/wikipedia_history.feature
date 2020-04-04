Feature: History Wikipedia

  Scenario: As a valid user I can to see the history
    Given I press view with id "fragment_onboarding_skip_button"
    Then I press view with id "search_container"
    Then I enter "automatización de p" into input field number 1
    Then I wait for 1 second 
    Given I press "Automatización de pruebas"
    Then I wait for 1 second
    Then I press image button number 1
    Then I press image button number 1
    Given I press "Historial"
    Then I take a screenshot
    Then I should see "Automatización de pruebas"

  Scenario: As a valid user I can to remove a page of the history
    Given I press view with id "search_container"
    Then I enter "Automatización de pr" into input field number 1
    Then I wait for 1 second 
    Given I press "Automatización de pruebas"
    Then I wait for 1 second
    Then I press image button number 1
    Then I press image button number 1
    Given I press "Historial"
    Then I take a screenshot
    Then I long press "Automatización de pruebas"
    Then I take a screenshot
    Then I press view with id "menu_delete_selected"
    Then I wait for 1 second
    Then I take a screenshot
    Then I should see "Historial"