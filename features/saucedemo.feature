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

  Scenario: Login with locked out user
    When I login with valid credentials "locked_out_user" and "secret_sauce"
    Then I should see an error message containing "Sorry, this user has been locked out"

  Scenario Outline: Add items to cart
    Given I am logged in as "standard_user"
    When I add the item "<item_name>" to the cart
    Then the cart badge should show "<count>"

    Examples:
      | item_name                 | count |
      | Sauce Labs Backpack       | 1     |
      | Sauce Labs Bike Light     | 1     |
      | Sauce Labs Bolt T-Shirt   | 1     |

  Scenario: Complete a purchase successfully
    Given I am logged in as "standard_user"
    And I add the item "Sauce Labs Fleece Jacket" to the cart
    When I proceed to checkout with details "Matheus" "Silveira" "123456"
    Then I should see the order confirmation "Thank you for your order!"