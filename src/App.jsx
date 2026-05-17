import { useEffect, useState } from "react";
import "./App.css";

function App() {

  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {

    fetchCountries();

  }, []);

  const fetchCountries = async () => {

    try {

      const response = await fetch(
        "https://countries-search-data-prod-812920491762.asia-south1.run.app/countries"
      );

      const data = await response.json();

      setCountries(data);

    } catch (error) {

      console.error(error);

    }
  };

  const filteredCountries = countries.filter((country) =>
    country.common.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">

      <input
        type="text"
        placeholder="Search for countries..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="countriesContainer">

        {filteredCountries.map((country, index) => (

          <div className="countryCard" key={index}>

            <img
              src={country.png}
              alt={country.common}
            />

            <p>{country.common}</p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default App;