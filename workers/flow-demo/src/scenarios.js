// Three made-up businesses. Every price and slot shown to a visitor comes from here, never from the model.
export const SCENARIOS = {
  apartments: {
    business: "Harbor Lane Apartments",
    does: "rents apartments",
    fields: {
      bedrooms: "number of bedrooms wanted (0 = studio), number or null",
      budget: "maximum monthly rent in dollars, number or null",
      area: "one of: Midtown, Eastside, Riverside; or null",
      pets: "true if they have a pet, false if they say none, null if not mentioned",
      parking: "true if they need parking, else null",
      date: "move-in date or month in their words, or null",
    },
    ask: ["budget", "bedrooms", "date"],
    items: [
      { id: "A1", name: "Riverside 2B", price: 1650, unit: "month", bedrooms: 2, area: "Riverside", pets: true, parking: true },
      { id: "A2", name: "Midtown 2A", price: 1890, unit: "month", bedrooms: 2, area: "Midtown", pets: false, parking: true },
      { id: "A3", name: "Eastside 1C", price: 1240, unit: "month", bedrooms: 1, area: "Eastside", pets: true, parking: false },
      { id: "A4", name: "Midtown Studio 5", price: 1120, unit: "month", bedrooms: 0, area: "Midtown", pets: false, parking: false },
      { id: "A5", name: "Eastside 3A", price: 2150, unit: "month", bedrooms: 3, area: "Eastside", pets: true, parking: true },
      { id: "A6", name: "Riverside 1D", price: 1390, unit: "month", bedrooms: 1, area: "Riverside", pets: true, parking: true },
    ],
  },
  cars: {
    business: "Sahel Drive Rentals",
    does: "rents cars",
    fields: {
      people: "number of people travelling, number or null",
      budget: "maximum price PER DAY in dollars, number or null; if they give a total for several days, divide it by the days",
      days: "number of rental days, number or null",
      type: "one of: compact, sedan, suv, van; or null. Off-road or bad roads means suv",
      automatic: "true if they ask for an automatic, else null",
      date: "pick-up date in their words, or null",
    },
    ask: ["date", "days", "people"],
    items: [
      { id: "C1", name: "Toyota Yaris", price: 38, unit: "day", people: 4, type: "compact", automatic: false },
      { id: "C2", name: "Toyota Corolla", price: 49, unit: "day", people: 5, type: "sedan", automatic: true },
      { id: "C3", name: "Hyundai Tucson", price: 72, unit: "day", people: 5, type: "suv", automatic: true },
      { id: "C4", name: "Toyota Land Cruiser", price: 135, unit: "day", people: 7, type: "suv", automatic: true },
      { id: "C5", name: "Toyota HiAce", price: 98, unit: "day", people: 12, type: "van", automatic: false },
    ],
  },
  homeservices: {
    business: "Northside Home Services",
    does: "does plumbing, heating, cooling and electrical repairs",
    fields: {
      job: "one of: plumbing, hvac, electrical; or null. Leak, drain, toilet, water heater = plumbing; heating, AC, furnace = hvac; outlet, breaker, lights = electrical",
      emergency: "true if water is flowing, there is no heat in winter, sparks, gas or danger; else false",
      budget: "maximum price in dollars, number or null",
      address: "their area or address, or null",
      date: "when they want the visit, in their words, or null",
    },
    ask: ["job", "address", "date"],
    items: [
      { id: "H1", name: "Emergency plumber, today", price: 189, unit: "visit", job: "plumbing", emergency: true },
      { id: "H2", name: "Plumber, tomorrow 9:00", price: 95, unit: "visit", job: "plumbing", emergency: false },
      { id: "H3", name: "Emergency heating and cooling technician, today", price: 210, unit: "visit", job: "hvac", emergency: true },
      { id: "H4", name: "Heating and cooling technician, tomorrow 13:00", price: 110, unit: "visit", job: "hvac", emergency: false },
      { id: "H5", name: "Emergency electrician, today", price: 199, unit: "visit", job: "electrical", emergency: true },
      { id: "H6", name: "Electrician, Thursday 10:00", price: 105, unit: "visit", job: "electrical", emergency: false },
    ],
  },
};
