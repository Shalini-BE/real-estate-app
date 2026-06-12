import { useState } from "react";
import Header from "../components/Header";
import PropertyCard from "../components/PropertyCard";
import properties from "../data/properties";
import Footer from "../components/Footer";

function Home() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProperties = properties.filter(
    (property) =>
      property.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />

      <div className="max-w-6xl mx-auto p-6">
        {/* Hero Section */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold mb-4">
            Find Your Dream Home
          </h1>

          <p className="text-gray-600 text-lg">
            Search and explore the best properties available for sale and rent.
          </p>
        </div>

        {/* Search Bar */}
        <input
          type="text"
          placeholder="Search Properties..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border p-3 rounded-lg w-full mb-8 bg-white"
        />

        {/* Featured Properties */}
        <h2 className="text-3xl font-bold mb-6">
          Featured Properties
        </h2>

        {filteredProperties.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                id={property.id}
                name={property.name}
                location={property.location}
                price={property.price}
                image={property.image}
                bedrooms={property.bedrooms}
                bathrooms={property.bathrooms}
                area={property.area}
                type={property.type}
              />
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-500 text-xl">
            No properties found.
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}

export default Home;

