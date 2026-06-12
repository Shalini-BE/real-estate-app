import { useState } from "react";
import Header from "../components/Header";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import { auth } from "../firebase";

function CreateListing() {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    price: "",
    bedrooms: "",
    bathrooms: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
     await addDoc(collection(db, "listings"), {
  name: formData.name,
  description: formData.description,
  address: formData.address,
  price: formData.price,
  bedrooms: formData.bedrooms,
  bathrooms: formData.bathrooms,
  userEmail: auth.currentUser.email,
  userEmail: auth.currentUser.email,
  createdAt: new Date(),
});
     
    alert("Property Saved to Firebase!");

    setFormData({
      name: "",
      address: "",
      price: "",
      bedrooms: "",
      bathrooms: "",
      description: "",
    });
  } catch (error) {
    console.log(error);
    alert("Error Saving Property");
  }
};

  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />

      <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-4xl font-bold text-center mb-8">
          Create Property Listing
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-lg shadow-lg flex flex-col gap-4"
        >
          <input
            type="text"
            id="name"
            placeholder="Property Name"
            value={formData.name}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <textarea
            id="description"
            placeholder="Property Description"
            value={formData.description}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            rows="4"
          />

          <input
            type="text"
            id="address"
            placeholder="Property Address"
            value={formData.address}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="number"
            id="price"
            placeholder="Property Price"
            value={formData.price}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="number"
            id="bedrooms"
            placeholder="Number of Bedrooms"
            value={formData.bedrooms}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="number"
            id="bathrooms"
            placeholder="Number of Bathrooms"
            value={formData.bathrooms}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <button
            type="submit"
            className="bg-slate-700 text-white p-3 rounded-lg hover:bg-slate-800"
          >
            Create Listing
          </button>
        </form>

        <div className="bg-white mt-8 p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-4">
            Preview
          </h2>

          <p>
            <strong>Name:</strong> {formData.name}
          </p>

          <p>
            <strong>Description:</strong> {formData.description}
          </p>

          <p>
            <strong>Address:</strong> {formData.address}
          </p>

          <p>
            <strong>Price:</strong> ₹{formData.price}
          </p>

          <p>
            <strong>Bedrooms:</strong> {formData.bedrooms}
          </p>

          <p>
            <strong>Bathrooms:</strong> {formData.bathrooms}
          </p>
        </div>
      </div>
    </div>
  );
}

export default CreateListing;