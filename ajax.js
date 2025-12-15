function fetchDestinations() {
  return fetch("data/destinations.json")
    .then(response => response.json());
}
