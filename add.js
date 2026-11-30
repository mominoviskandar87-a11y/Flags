import { countries } from "./data.js";

const themeButton = document.querySelector(".btn");
const searchInput = document.querySelector(".inputt");
const regionSelect = document.querySelector(".jadval");
const cardsContainer = document.querySelector(".sec2");

// To‘g‘ri filter qiymatlariga ega qilish
regionSelect.innerHTML = `
  <option value="">All Regions</option>
  <option value="Africa">Africa</option>
  <option value="Americas">America</option>
  <option value="Asia">Asia</option>
  <option value="Europe">Europe</option>
  <option value="Oceania">Oceania</option>
`;

const formatPopulation = (population) =>
  new Intl.NumberFormat("en-US").format(population);

function renderCountries() {
  const searchText = searchInput.value.trim().toLowerCase();
  const selectedRegion = regionSelect.value;

  const filteredCountries = countries.filter((country) => {
    const matchesSearch =
      country.name.toLowerCase().includes(searchText) ||
      country.nativeName.toLowerCase().includes(searchText) ||
      country.capital.toLowerCase().includes(searchText) ||
      country.alpha3Code.toLowerCase().includes(searchText);

    const matchesRegion =
      !selectedRegion || country.region === selectedRegion;

    return matchesSearch && matchesRegion;
  });

  cardsContainer.innerHTML = filteredCountries.length
    ? filteredCountries
        .map(
          (country) => `
            <article class="flag">
              <img src="${country.flag}" alt="${country.name} flag" class="bayro">
              <div class="teks">
                <h1 class="h11">${country.name}</h1>
                <p class="pp">
                  Population: ${formatPopulation(country.population)}
                  <br>
                  Region: ${country.region}
                  <br>
                  Capital: ${country.capital}
                </p>
              </div>
            </article>
          `
        )
        .join("")
    : '<p class="no-result">Davlat topilmadi</p>';
}

searchInput.addEventListener("input", renderCountries);
regionSelect.addEventListener("change", renderCountries);
renderCountries();

themeButton.addEventListener("click", () => {
	const isDarkMode = document.body.classList.toggle("dark-mode");
	themeButton.setAttribute("aria-pressed", isDarkMode);
});
