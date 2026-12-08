@Execute
Feature: Login functionality with invalid data

  Scenario: Verify login functionality using invalid credentials
    When I launch browser and Navigate the URL
    Then I find the login page
    When I enter invalid username in username text field
    When I enter invalid password in password text field
    When I click on signin button
    Then I find error message Invalid username or password