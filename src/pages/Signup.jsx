import { useState } from "react";
import Header from "../components/Header";
import OAuth from "../components/OAuth";

import { auth } from "../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";

function Signup() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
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
      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          formData.email,
          formData.password
        );

      alert("Account Created Successfully!");

      console.log(userCredential.user);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div>
      <Header />

      <div className="p-3 max-w-lg mx-auto">
        <h1 className="text-3xl text-center font-semibold my-7">
          Sign Up
        </h1>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4"
        >
          <input
            type="text"
            id="username"
            placeholder="Username"
            className="border p-3 rounded-lg"
            onChange={handleChange}
          />

          <input
            type="email"
            id="email"
            placeholder="Email"
            className="border p-3 rounded-lg"
            onChange={handleChange}
          />

          <input
            type="password"
            id="password"
            placeholder="Password"
            className="border p-3 rounded-lg"
            onChange={handleChange}
          />

          <button
            className="bg-slate-700 text-white p-3 rounded-lg uppercase hover:opacity-95"
          >
            Sign Up
          </button>

          <OAuth />
        </form>
      </div>
    </div>
  );
}

export default Signup;