Feature: Configure in Wikipedia

  Scenario: As a valid user I can Configure Wikipedia
    Given I press view with id "fragment_onboarding_skip_button"
    When I swipe left
    When I swipe left
    Then I press view with id "main_drawer_configure_container"
    Then I take a screenshot
    Then I press view with id "feed_content_type_checkbox"
    Then I press image button number 1
    Then I press view with id "view_announcement_action_negative"
    Then I take a screenshot
    Then I should not see "En las noticias"
    