Feature: Adactin Hotel login
  As a registered Adactin Hotel customer
  I want to sign in
  So that I can search for available hotels

  @URLOpen @credential-validation
  Scenario Outline: Handle valid, invalid, or empty credentials
    Given I open the Adactin Hotel login page
    Then the login form should be visible
    When I enter username "<username>"
    And I enter password "<password>"
    And I submit the login form
    Then the login result should be "<result>"
    And I should see the message "<message>"

    Examples:
      | username     | password           | result     | message                                                     |
      | Deva1988     | Deva@88            | successful | Hello Deva1988!                                             |
      | Deva1988     | wrong-password     | rejected   | Invalid Login details or Your Password might have expired. |
      | invalid-user | Deva@88            | rejected   | Invalid Login details or Your Password might have expired. |
      | invalid-user | invalid-password   | rejected   | Invalid Login details or Your Password might have expired. |
      |              |                    | rejected   | Enter Username                                              |

  @search @search-form-visibility
  Scenario: Hotel search fields are visible after successful login
    Given I open the Adactin Hotel login page
    Then the login form should be visible
    When I enter username "Deva1988"
    And I enter password "Deva@88"
    And I submit the login form
    Then the login result should be "successful"
    And the following hotel search fields should be visible:
      | Location*          |
      | Hotels             |
      | Room Type          |
      | Number of Rooms*   |
      | Check In Date*     |
      | Check Out Date*    |
      | Adults per Room*   |
      | Children per Room  |

  @search @location-dropdown
  Scenario: London can be selected as the hotel location
    Given I open the Adactin Hotel login page
    Then the login form should be visible
    When I enter username "Deva1988"
    And I enter password "Deva@88"
    And I submit the login form
    Then the login result should be "successful"
    When I select "London" from the location dropdown
    Then the selected location should be "London"

  @search @dropdown-coverage
  Scenario Outline: Search hotels with all fields completed
    Given I open the Adactin Hotel login page
    Then the login form should be visible
    When I enter username "<username>"
    And I enter password "<password>"
    And I submit the login form
    Then the login result should be "successful"
    When I select "<location>" from the location dropdown
    And I select "<hotel>" from the hotel dropdown
    And I select "<room_type>" from the room type dropdown
    And I select "<room_count>" from the number of rooms dropdown
    And I set the check-in date to "<check_in>"
    And I set the check-out date to "<check_out>"
    And I select "<adults>" from the adults per room dropdown
    And I select "<children>" from the children per room dropdown
    And I submit the hotel search
    Then I should land on the hotel selection page

    Examples:
      | username | password | location    | hotel          | room_type   | room_count | check_in   | check_out  | adults  | children |
      | Deva1988 | Deva@88  | Sydney      | Hotel Creek    | Standard    | 1 - One    | 04/12/2026 | 05/12/2026 | 1 - One | 0 - None |
      | Deva1988 | Deva@88  | Melbourne   | Hotel Sunshine | Double      | 2 - Two    | 04/12/2026 | 05/12/2026 | 2 - Two | 1 - One  |
      | Deva1988 | Deva@88  | Brisbane    | Hotel Hervey   | Deluxe      | 3 - Three  | 04/12/2026 | 05/12/2026 | 3 - Three| 2 - Two  |
      | Deva1988 | Deva@88  | Adelaide    | Hotel Cornice  | Super Deluxe| 4 - Four   | 04/12/2026 | 05/12/2026 | 4 - Four | 3 - Three|
      | Deva1988 | Deva@88  | London      | Hotel Creek    | Standard    | 5 - Five   | 04/12/2026 | 05/12/2026 | 1 - One | 4 - Four |
      | Deva1988 | Deva@88  | New York    | Hotel Sunshine | Double      | 6 - Six    | 04/12/2026 | 05/12/2026 | 2 - Two | 0 - None |
      | Deva1988 | Deva@88  | Los Angeles | Hotel Hervey   | Deluxe      | 7 - Seven  | 04/12/2026 | 05/12/2026 | 3 - Three| 1 - One  |
      | Deva1988 | Deva@88  | Paris       | Hotel Cornice  | Super Deluxe| 8 - Eight  | 04/12/2026 | 05/12/2026 | 4 - Four | 2 - Two  |
      | Deva1988 | Deva@88  | Sydney      | Hotel Creek    | Standard    | 9 - Nine   | 04/12/2026 | 05/12/2026 | 1 - One | 3 - Three|
      | Deva1988 | Deva@88  | London      | Hotel Sunshine | Double      | 10 - Ten   | 04/12/2026 | 05/12/2026 | 2 - Two | 4 - Four |
