const options = {
  method: 'GET',
  headers: {
    Authorization: 'Bearer zpka_dac3f300713047e08bae6a746efb1fea_ce66a02e'
  }
};

// Get city details
async function getLocationDetails(city) {
  const response = await fetch(
    `https://dataservice.accuweather.com/locations/v1/cities/search?q=${city}`,
    options
  );
  const data = await response.json();
  return data[0];
}

// Get weather by location key
async function getWeather(locationKey) {
  const response = await fetch(
    `https://dataservice.accuweather.com/currentconditions/v1/${locationKey}`,
    options
  );
  const data = await response.json();
  return data[0];
}