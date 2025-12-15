Feature: Purchase Flow on SauceDemo
  As a customer
  I want to login and add items to the cart
  So that I can purchase them

  Background:
    Given I am on the SauceDemo login page

  Scenario: Successful Login
    When I login with valid credentials "standard_user" and "secret_sauce"
    Then I should be redirected to the inventory page
    And the products list should be visible

  Scenario Outline: Add items to cart
    Given I am logged in as "standard_user"
    When I add the item "<item_name>" to the cart
    Then the cart badge should show "<count>"

    Examples:
      | item_name                 | count |
      | Sauce Labs Backpack       | 1     |
      | Sauce Labs Bike Light     | 1     |
      | Sauce Labs Bolt T-Shirt   | 1     |
