@Execute
Feature: Login and Logout functionality with Parametrization of data

  Scenario Outline: Verify login and logout functionality using Parametrization of data
    When I launch browser and Navigate the URL
    Then I find the login page
    When I enter "<username>" in username text field
    When I enter "<password>" in password text field
    When I click on signin button
    Then I find the home page
    When I click on logout button
    Then I find the login page

Examples:
    |username|password|
    |pgudi|pgudi|
    |geeta|geeta|
    |pgudi|pgudi|

