import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { createRegistration } from "../axios/apiCall";

const DogRegistration = () => {
  const navigate = useNavigate();
  const today = new Date().toISOString().split("T")[0];

  const [formData, setFormData] = useState({
    DogName: "",
    DogBreed: "",
    DogColor1: "",
    DogColor2: "",
    DogDob: "",
    DogGender: "",
    neutered: "",
    spayed: "",
    ownerName: "",
    email: "",
    phone: "",
    address: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleBooleanSelect = (name, value) => {
    setFormData({
      ...formData,
      [name]: value === "" ? "" : value === "yes",
    });
  };

  const validateForm = () => {
    const requiredFields = [
      "DogName",
      "DogBreed",
      "DogColor1",
      "DogColor2",
      "DogDob",
      "DogGender",
      "neutered",
      "spayed",
      "ownerName",
      "email",
      "phone",
      "address",
    ];

    for (const field of requiredFields) {
      if (!String(formData[field]).trim()) {
        toast.error(`${field} is required`);
        return false;
      }
    }

    const selectedDob = new Date(formData.DogDob);
    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);
    if (selectedDob >= currentDate) {
      toast.error("Dog date of birth must be in the past");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(formData.phone)) {
      toast.error("Invalid phone number");
      return false;
    }
    if (!emailRegex.test(formData.email)) {
      toast.error("Invalid email address");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setIsSubmitting(true);
      await createRegistration(formData);
      toast.success("Dog registration successful");
      navigate("/dashboard");
    } catch (error) {
      console.log(error);
      const message = error?.response?.data?.message || "Registration failed";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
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

          <select
            name="DogBreed"
            value={formData.DogBreed}
            onChange={handleChange}
            className="border p-3 rounded"
          >
            <option value="">Select Breed</option>
            <option value="Labrador Retriever">Labrador Retriever</option>
            <option value="German Shepherd">German Shepherd</option>
            <option value="Golden Retriever">Golden Retriever</option>
            <option value="Poodle">Poodle</option>
            <option value="Bulldog">Bulldog</option>
            <option value="Beagle">Beagle</option>
            <option value="Rottweiler">Rottweiler</option>
            <option value="Dachshund">Dachshund</option>
            <option value="Pug">Pug</option>
            <option value="Mixed">Mixed</option>
          </select>

          <select
            name="DogColor1"
            value={formData.DogColor1}
            onChange={handleChange}
            className="border p-3 rounded"
          >
            <option value="">Primary Color</option>
            <option value="Black">Black</option>
            <option value="White">White</option>
            <option value="Brown">Brown</option>
            <option value="Golden">Golden</option>
            <option value="Yellow">Yellow</option>
            <option value="Cream">Cream</option>
            <option value="Grey">Grey</option>
            <option value="Brindle">Brindle</option>
          </select>

          <select
            name="DogColor2"
            value={formData.DogColor2}
            onChange={handleChange}
            className="border p-3 rounded"
          >
            <option value="">Secondary Color (optional)</option>
            <option value="Black">Black</option>
            <option value="White">White</option>
            <option value="Brown">Brown</option>
            <option value="Golden">Golden</option>
            <option value="Yellow">Yellow</option>
            <option value="Cream">Cream</option>
            <option value="Grey">Grey</option>
            <option value="Brindle">Brindle</option>
            <option value="None">None</option>
          </select>

          <input
            type="date"
            name="DogDob"
            value={formData.DogDob}
            onChange={handleChange}
            max={today}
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

          <select
            name="neutered"
            value={
              formData.neutered === ""
                ? ""
                : formData.neutered
                  ? "yes"
                  : "no"
            }
            onChange={(e) => handleBooleanSelect("neutered", e.target.value)}
            className="border p-3 rounded"
          >
            <option value="">Select Neutered Status</option>
            <option value="no">Neutered: No</option>
            <option value="yes">Neutered: Yes</option>
          </select>

          <select
            name="spayed"
            value={
              formData.spayed === ""
                ? ""
                : formData.spayed
                  ? "yes"
                  : "no"
            }
            onChange={(e) => handleBooleanSelect("spayed", e.target.value)}
            className="border p-3 rounded"
          >
            <option value="">Select Spayed Status</option>
            <option value="no">Spayed: No</option>
            <option value="yes">Spayed: Yes</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full mt-6 bg-blue-500 text-white p-3 rounded"
        >
          {isSubmitting ? "Registering..." : "Register Dog"}
        </button>
      </form>
    </div>
  );
};

export default DogRegistration;