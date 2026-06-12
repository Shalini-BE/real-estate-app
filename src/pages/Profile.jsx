import { useEffect, useState } from "react";
import Header from "../components/Header";
import { auth, db } from "../firebase";
import { signOut } from "firebase/auth";
import {
  collection,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { Link } from "react-router-dom";

function Profile() {
  const user = auth.currentUser;

  const [listings, setListings] = useState([]);

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const querySnapshot = await getDocs(
          collection(db, "listings")
        );

        const data = querySnapshot.docs.map((document) => ({
          id: document.id,
          ...document.data(),
        }));

        setListings(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchListings();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this listing?"
    );

    if (!confirmDelete) return;

    try {
      await deleteDoc(doc(db, "listings", id));

      setListings(
        listings.filter((listing) => listing.id !== id)
      );

      alert("Listing Deleted Successfully");
    } catch (error) {
      console.log(error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);

      alert("Logged Out Successfully");

      window.location.href = "/signin";
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />

      <div className="max-w-5xl mx-auto p-6">
        <h1 className="text-4xl font-bold text-center mb-8">
          My Profile
        </h1>

        <div className="bg-white shadow-lg rounded-lg p-6 mb-8">
          <img
            src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
            alt="profile"
            className="w-32 h-32 mx-auto mb-4"
          />

          <p className="text-lg mb-4">
            <strong>Email:</strong> {user?.email}
          </p>

          <Link to="/create-listing">
            <button
              className="w-full bg-green-600 text-white p-3 rounded-lg mb-3 hover:bg-green-700"
            >
              Create Listing
            </button>
          </Link>

          <button
            onClick={handleLogout}
            className="w-full bg-red-600 text-white p-3 rounded-lg hover:bg-red-700"
          >
            Sign Out
          </button>
        </div>

        <h2 className="text-3xl font-bold mb-6">
          My Listings
        </h2>

        {listings.length === 0 ? (
          <p className="text-gray-600">
            No listings found.
          </p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings.map((listing) => (
              <div
                key={listing.id}
                className="bg-white rounded-lg shadow-lg p-4"
              >
                <h3 className="text-xl font-bold mb-2">
                  {listing.name}
                </h3>

                <p className="text-gray-600 mb-2">
                  📍 {listing.address}
                </p>

                <p className="text-green-600 font-bold mb-2">
                  ₹{listing.price}
                </p>

                <p>
                  🛏️ {listing.bedrooms} Bedrooms
                </p>

                <p>
                  🚿 {listing.bathrooms} Bathrooms
                </p>

                <p className="mt-2 text-gray-700">
                  {listing.description}
                </p>

                <button
                  onClick={() => handleDelete(listing.id)}
                  className="mt-4 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                >
                  Delete Listing
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;