@Execute
Feature: Launch and Navigate the Application URL

  Scenario: Verify that Application has displayed Login Page
    When I launch browser and Navigate the URL
    Then I find the login page