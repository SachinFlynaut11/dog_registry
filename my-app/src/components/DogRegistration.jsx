import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createRegistration } from "../axios/apiCall";

const DogRegistration = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    DogName: "",
    DogBreed: "",
    DogColor1: "",
    DogColor2: "",
    DogDob: "",
    DogGender: "",
    neutered: false,
    spayed: false,
    ownerName: "",
    email: "",
    phone: "",
    address: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createRegistration(formData);

      alert("Dog Registration Successful");

      navigate("/dashboard");
    } catch (error) {
      console.log(error);
      alert("Registration Failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-md w-full max-w-3xl"
      >
        <h1 className="text-3xl font-bold text-center mb-6">
          Dog Registration
        </h1>

        <div className="grid grid-cols-2 gap-4">

          <input
            type="text"
            name="DogName"
            placeholder="Dog Name"
            value={formData.DogName}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          <input
            type="text"
            name="DogBreed"
            placeholder="Dog Breed"
            value={formData.DogBreed}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          <input
            type="text"
            name="DogColor1"
            placeholder="Dog Color 1"
            value={formData.DogColor1}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          <input
            type="text"
            name="DogColor2"
            placeholder="Dog Color 2"
            value={formData.DogColor2}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          <input
            type="date"
            name="DogDob"
            value={formData.DogDob}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          <select
            name="DogGender"
            value={formData.DogGender}
            onChange={handleChange}
            className="border p-3 rounded"
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>

          <input
            type="text"
            name="ownerName"
            placeholder="Owner Name"
            value={formData.ownerName}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          <input
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          <label className="flex gap-2 items-center">
            <input
              type="checkbox"
              name="neutered"
              checked={formData.neutered}
              onChange={handleChange}
            />
            Neutered
          </label>

          <label className="flex gap-2 items-center">
            <input
              type="checkbox"
              name="spayed"
              checked={formData.spayed}
              onChange={handleChange}
            />
            Spayed
          </label>
        </div>

        <button
          type="submit"
          className="w-full mt-6 bg-blue-500 text-white p-3 rounded"
        >
          Register Dog
        </button>
      </form>
    </div>
  );
};

export default DogRegistration;