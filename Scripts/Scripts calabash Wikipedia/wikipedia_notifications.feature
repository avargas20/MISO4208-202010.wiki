Feature: Notifications Wikipedia

    Scenario: As a valid user I can see Notifications in Wikipedia
        Given I press view with id "fragment_onboarding_skip_button"
        When I swipe left
        When I swipe left
        Given I press view with id "main_drawer_login_button"
        Then I enter "jc.piza" into input field number 1
        Then I enter "1234567890$" into input field number 2
        Given I press view with id "login_button"
        Then I wait for 1 second
        Given I press view with id "button2"
        When I swipe left
        When I swipe left
        Then I press view with id "main_drawer_notifications_container"
        Then I take a screenshot
        Then I press view with id "notification_wiki_code_container"
        Then I take a screenshot