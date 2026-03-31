export class Trip {
  constructor(country, city, year) {
    this.country = country;
    this.city = city;
    this.year = year;
  }

  save() {
    localStorage.setItem("wanderlust_trip", JSON.stringify(this));
  }

  static get() {
    return JSON.parse(localStorage.getItem("wanderlust_trip"));
  }

  static clear() {
    localStorage.removeItem("wanderlust_trip");
  }
}
