import { useParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import properties from "../data/properties";

function Listing() {
  const { id } = useParams();

  const property = properties.find(
    (item) => item.id === Number(id)
  );

  if (!property) {
    return (
      <div>
        <Header />
        <h1 className="text-center text-3xl mt-10">
          Property Not Found
        </h1>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />

      <div className="max-w-5xl mx-auto p-6">
        <img
          src={property.image}
          alt={property.name}
          className="w-full h-[500px] object-cover rounded-xl shadow-lg"
        />

        <div className="bg-white p-6 rounded-xl shadow-lg mt-6">
          <h1 className="text-4xl font-bold mb-4">
            {property.name}
          </h1>

          <p className="text-lg text-gray-600 mb-2">
            📍 {property.location}
          </p>

          <p className="text-3xl text-green-600 font-bold mb-4">
            💰 {property.price}
          </p>

          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <p>
              🏠 Type: {property.type || "Property"}
            </p>

            <p>
              🛏️ Bedrooms: {property.bedrooms || 3}
            </p>

            <p>
              🚿 Bathrooms: {property.bathrooms || 2}
            </p>

            <p>
              📐 Area: {property.area || "1500 sq.ft"}
            </p>
          </div>

          <h2 className="text-2xl font-bold mb-3">
            Description
          </h2>

          <p className="text-gray-700 leading-7">
            This beautiful property is located in {property.location}.
            It offers excellent amenities, spacious rooms,
            modern design, and a comfortable lifestyle.
            Perfect for families looking for their dream home.
          </p>

          <button className="mt-6 bg-slate-800 text-white px-6 py-3 rounded-lg hover:bg-slate-900">
            Contact Owner
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Listing;