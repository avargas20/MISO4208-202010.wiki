Feature: Settings in Wikipedia

  Scenario: As a valid user I can Setting Wikipedia
    Given I press view with id "fragment_onboarding_skip_button"
    When I swipe left
    When I swipe left
    Then I press view with id "main_drawer_settings_container"
    Then I take a screenshot
    Then I press "Tema de la aplicación"
    Then I press view with id "button_theme_dark"
    Then I take a screenshot
    Then I wait for 1 second 
    Then I press image button number 1
    