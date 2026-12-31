Feature: Hello Quizzer

  Scenario: A visitor is welcomed
    When I open Quizzer on my phone
    Then I see "Welcome to Quizzer"

  Scenario: I can tell which version I am trying
    When I open Quizzer on my phone
    Then I see the version number of the release
