class AdactinSearchHotelPage {
  constructor(page) {
    this.welcomeMessage = page.getByText('Welcome to Adactin Group of Hotels');
    this.usernameWelcomeMessage = page.locator('#username_show');
    this.locationDropdown = page.locator('#location');
    this.hotelDropdown = page.locator('#hotels');
    this.roomTypeDropdown = page.locator('#room_type');
    this.roomCountDropdown = page.locator('#room_nos');
    this.checkInDateInput = page.locator('#datepick_in');
    this.checkOutDateInput = page.locator('#datepick_out');
    this.adultsDropdown = page.locator('#adult_room');
    this.childrenDropdown = page.locator('#child_room');
    this.searchButton = page.locator('#Submit');
    this.searchResultsHeading = page.getByText('Select Hotel', { exact: true });
  }

  async selectLocation(location) {
    await this.locationDropdown.selectOption({ label: location });
  }

  async selectHotel(hotel) {
    await this.hotelDropdown.selectOption({ label: hotel });
  }

  async selectRoomType(roomType) {
    await this.roomTypeDropdown.selectOption({ label: roomType });
  }

  async selectRoomCount(roomCount) {
    await this.roomCountDropdown.selectOption({ label: roomCount });
  }

  async setCheckInDate(date) {
    await this.checkInDateInput.fill(date);
  }

  async setCheckOutDate(date) {
    await this.checkOutDateInput.fill(date);
  }

  async selectAdults(adults) {
    await this.adultsDropdown.selectOption({ label: adults });
  }

  async selectChildren(children) {
    await this.childrenDropdown.selectOption({ label: children });
  }
}

module.exports = { AdactinSearchHotelPage };
