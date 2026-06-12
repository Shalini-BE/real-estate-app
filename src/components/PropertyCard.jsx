import { Link } from "react-router-dom";

function PropertyCard({
  id,
  name,
  location,
  price,
  image,
  bedrooms,
  bathrooms,
  area,
  type,
}) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
      <img
        src={image}
        alt={name}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <h3 className="text-xl font-bold mb-2">
          {name}
        </h3>

        <p className="text-gray-600">
          📍 {location}
        </p>

        <p className="mt-2 text-sm bg-blue-100 inline-block px-2 py-1 rounded">
          {type || "Property"}
        </p>

        <p className="mt-2">
          🛏️ {bedrooms || 3} Bedrooms
        </p>

        <p>
          🚿 {bathrooms || 2} Bathrooms
        </p>

        <p>
          📐 {area || "1500 sq.ft"}
        </p>

        <p className="text-green-600 font-semibold mt-2">
          💰 {price}
        </p>

        <Link
          to={`/listing/${id}`}
          className="block mt-3 bg-slate-700 text-white text-center p-2 rounded hover:bg-slate-800"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default PropertyCard;