Feature: Search Wikipedia

  Scenario: As a valid user I can search news that exist
    Given I press view with id "fragment_onboarding_skip_button"
    Then I press view with id "search_container"
    Then I take a screenshot
    Then I enter "Automatización de prue" into input field number 1
    Then I wait for 1 second 
    Given I press "Automatización de pruebas"
    Then I wait for 1 second 
    Then I take a screenshot
    Then I should see "Automatización de pruebas"
  
  Scenario: As a valid user I can search news that don't exist
    Given I press view with id "search_container"
    Then I enter "tfyhfuj" into input field number 1
    Then I take a screenshot
    Then I should see "No se encontraron resultados"
