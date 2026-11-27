const countriesGrid = document.getElementById("countriesGrid");
const searchInput = document.getElementById("searchInput");
const regionDropdown = document.getElementById("regionDropdown");
const dropdownBtn = document.getElementById("dropdownBtn");
const selectedRegionText = document.getElementById("selectedRegion");
const dropdownItems = document.querySelectorAll(".dropdown-item");

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeText = document.getElementById("themeText");
const logoBtn = document.getElementById("logoBtn");

const countryModal = document.getElementById("countryModal");
const modalBody = document.getElementById("modalBody");
const closeModalBtn = document.getElementById("closeModalBtn");

let currentRegion = "All";
let currentSearch = "";

function formatNumber(num) {
  return num.toLocaleString("en-US");
}

function renderCountries(list) {
  countriesGrid.innerHTML = "";

  if (list.length === 0) {
    countriesGrid.innerHTML = '<div class="empty-message">No countries found.</div>';
    return;
  }

  for (let i = 0; i < list.length; i++) {
    const country = list[i];

    const card = document.createElement("div");
    card.className = "country-card";

    let flagHTML = "";
    if (country.flag) {
      flagHTML = `<img class="card-flag" src="${country.flag}" alt="${country.name}" />`;
    } else {
      flagHTML = `<span style="font-size: 13px; opacity: 0.6;">${country.code}</span>`;
    }

    card.innerHTML = `
      <div class="card-flag-box">
        ${flagHTML}
      </div>
      <div class="card-body">
        <h2 class="card-title">${country.name}</h2>
        <p class="card-info"><span>Population:</span> ${formatNumber(country.population)}</p>
        <p class="card-info"><span>Region:</span> ${country.region}</p>
        <p class="card-info"><span>Capital:</span> ${country.capital}</p>
      </div>
    `;

    card.addEventListener("click", function () {
      openCountryModal(country);
    });

    countriesGrid.appendChild(card);
  }
}

function applyFilters() {
  const filtered = [];

  for (let i = 0; i < countries.length; i++) {
    const item = countries[i];
    const matchesRegion = currentRegion === "All" || item.region === currentRegion;
    const matchesSearch = item.name.toLowerCase().includes(currentSearch.toLowerCase().trim());

    if (matchesRegion && matchesSearch) {
      filtered.push(item);
    }
  }

  renderCountries(filtered);
}

function openCountryModal(country) {
  let currencyNames = "";
  for (let i = 0; i < country.currencies.length; i++) {
    currencyNames += country.currencies[i].name;
    if (i < country.currencies.length - 1) {
      currencyNames += ", ";
    }
  }

  let languageNames = "";
  for (let i = 0; i < country.languages.length; i++) {
    languageNames += country.languages[i];
    if (i < country.languages.length - 1) {
      languageNames += ", ";
    }
  }

  let bordersHTML = "";
  if (country.borders && country.borders.length > 0) {
    for (let i = 0; i < country.borders.length; i++) {
      bordersHTML += `<span class="border-tag">${country.borders[i]}</span>`;
    }
  } else {
    bordersHTML = "<span>None</span>";
  }

  let modalFlagHTML = "";
  if (country.flag) {
    modalFlagHTML = `<img class="modal-flag" src="${country.flag}" alt="${country.name}" />`;
  } else {
    modalFlagHTML = `<span style="font-size: 16px; opacity: 0.6;">${country.name}</span>`;
  }

  modalBody.innerHTML = `
    <div class="modal-flag-box">
      ${modalFlagHTML}
    </div>
    <div>
      <h2 class="modal-title">${country.name}</h2>
      <div class="modal-columns">
        <div>
          <p class="card-info"><span>Native Name:</span> ${country.nativeName}</p>
          <p class="card-info"><span>Population:</span> ${formatNumber(country.population)}</p>
          <p class="card-info"><span>Region:</span> ${country.region}</p>
          <p class="card-info"><span>Sub Region:</span> ${country.subregion}</p>
          <p class="card-info"><span>Capital:</span> ${country.capital}</p>
        </div>
        <div>
          <p class="card-info"><span>Area:</span> ${formatNumber(country.area)} km²</p>
          <p class="card-info"><span>Currencies:</span> ${currencyNames}</p>
          <p class="card-info"><span>Languages:</span> ${languageNames}</p>
        </div>
      </div>
      <div class="borders-wrap">
        <span style="font-weight: 600; font-size: 14px;">Border Countries:</span>
        ${bordersHTML}
      </div>
    </div>
  `;

  countryModal.classList.add("active");
}

closeModalBtn.addEventListener("click", function () {
  countryModal.classList.remove("active");
});

searchInput.addEventListener("input", function (e) {
  currentSearch = e.target.value;
  applyFilters();
});

dropdownBtn.addEventListener("click", function () {
  regionDropdown.classList.toggle("open");
});

for (let i = 0; i < dropdownItems.length; i++) {
  dropdownItems[i].addEventListener("click", function () {
    currentRegion = this.getAttribute("data-region");
    selectedRegionText.textContent = currentRegion === "All" ? "Filter by Region" : this.textContent;
    regionDropdown.classList.remove("open");
    applyFilters();
  });
}

document.addEventListener("click", function (e) {
  if (!regionDropdown.contains(e.target)) {
    regionDropdown.classList.remove("open");
  }
});

themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");

  if (isDark) {
    themeIcon.textContent = "☀️";
    themeText.textContent = "Light Mode";
  } else {
    themeIcon.textContent = "🌙";
    themeText.textContent = "Dark Mode";
  }
});

logoBtn.addEventListener("click", function () {
  currentRegion = "All";
  currentSearch = "";
  searchInput.value = "";
  selectedRegionText.textContent = "Filter by Region";
  countryModal.classList.remove("active");
  applyFilters();
});

renderCountries(countries);