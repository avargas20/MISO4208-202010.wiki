Feature: List Wikipedia

  Scenario: As a valid user I can add news in List
    Given I press view with id "fragment_onboarding_skip_button"
    Then I press view with id "search_container"
    Then I enter "Pruebas de soft" into input field number 1
    Then I wait for 1 second 
    Given I press "Pruebas de software"
    Then I wait for 1 second 
    Then I press view with id "article_menu_bookmark"
    Then I take a screenshot
    Then I press view with id "onboarding_button"
    Then I press view with id "default_list_empty_image"
    Then I wait for 1 second 
    Then I take a screenshot
    Then I should see "Añadido a Guardados"

  Scenario: As a valid user I can remove news in List
    Then I press view with id "article_menu_bookmark"
    Then I take a screenshot
    Then I press "Quitar de Guardados"
    Then I wait for 1 second 
    Then I take a screenshot
    Then I should see "Pruebas de Software eliminado de la lista"