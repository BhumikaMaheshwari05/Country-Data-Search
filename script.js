const apiURL = "https://codejudge-question-artifacts-dev.s3.amazonaws.com/q-1709/data.json";
const searchInput = document.getElementById("searchInput");
const resultsContainer = document.getElementById("results");
const suggestionsList = document.getElementById("suggestions");
let countriesData = [];

// Fetch data from API
fetch(apiURL)
  .then(response => response.json())
  .then(data => {
    countriesData = data;
  })
  .catch(error => {
    console.error("Error fetching data:", error);
    resultsContainer.innerHTML = "<p>Failed to load data.</p>";
  });

// Event: user types in search box
searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase().trim();
  resultsContainer.innerHTML = ""; // clear cards while typing

  if (query === "") {
    suggestionsList.style.display = "none";
    return;
  }

  const filtered = countriesData.filter(country =>
    country.name.toLowerCase().includes(query)
  );

  if (filtered.length === 0) {
    suggestionsList.innerHTML = `<li>No country found!</li>`;
    suggestionsList.style.display = "block";
  } else {
    displaySuggestions(filtered);
  }
});

// Show dropdown suggestions
function displaySuggestions(countries) {
  suggestionsList.innerHTML = "";
  
  countries.forEach(country => {
    const div = document.createElement("div");
    div.classList.add("suggestion-item");
    div.innerHTML = `
      
      <span>${country.name}</span>
    `;
    
    div.addEventListener("click", () => {
      searchInput.value = country.name;
      suggestionsList.style.display = "none";
      displayCountryCard(country);
    });
    
    suggestionsList.appendChild(div);
  });

  suggestionsList.style.display = "block";
}


// Display selected country card
function displayCountryCard(country) {
  resultsContainer.innerHTML = `
    <div class="card">
      <img src="${country.flag}" alt="${country.name}" class="flag">
      <h3>${country.name}</h3>
      <p><strong>Capital:</strong> ${country.capital}</p>
      <p><strong>Region:</strong> ${country.region}</p>
      <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
    </div>
  `;
}
