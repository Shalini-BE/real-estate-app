import { useState } from "react";
import Header from "../components/Header";
import properties from "../data/properties";

function Search() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProperties = properties.filter((property) =>
    property.location
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />

      <div className="max-w-5xl mx-auto p-6">
        <h1 className="text-4xl font-bold mb-6">
          Search Properties
        </h1>

        <input
          type="text"
          placeholder="Search by location..."
          className="border p-3 rounded-lg w-full mb-6"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="grid md:grid-cols-2 gap-4">
          {filteredProperties.map((property) => (
            <div
              key={property.id}
              className="bg-white p-4 rounded-lg shadow"
            >
              <h2 className="text-xl font-bold">
                {property.name}
              </h2>

              <p>📍 {property.location}</p>

              <p className="text-green-600 font-semibold">
                💰 {property.price}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Search;