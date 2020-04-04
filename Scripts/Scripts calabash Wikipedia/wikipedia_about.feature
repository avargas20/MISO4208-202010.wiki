Feature: About in Wikipedia

  Scenario: As a valid user I can to see About Wikipedia
    Given I press view with id "fragment_onboarding_skip_button"
    When I swipe left
    When I swipe left
    Then I press view with id "main_drawer_about_container"
    Then I take a screenshot
    Then I should see "Adam Baso"