import React, { useState } from "react";
import axiosClient from "../api/axiosClient";

const AdminPanel = () => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleAddMaster = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const res = await axiosClient.post(
        "/users/create-master",
        { email, name, password }
      );

      setMessage("✅ Master ajouté avec succès !");
      setEmail("");
      setName("");
      setPassword("");
    } catch (err) {
      console.error(err);
      const msg =
        err.response?.data?.message || "❌ Erreur lors de l’ajout du Master.";
      setError(msg);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-4 text-center text-gray-800">
        Ajouter un Master
      </h2>

      {message && <p className="mb-4 text-center text-green-600">{message}</p>}
      {error && <p className="mb-4 text-center text-red-600">{error}</p>}

      <form onSubmit={handleAddMaster}>
        <input
          className="w-full p-2 mb-2 border rounded"
          placeholder="Nom"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          className="w-full p-2 mb-2 border rounded"
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          className="w-full p-2 mb-4 border rounded"
          placeholder="Mot de passe"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Ajouter
        </button>
      </form>
    </div>
  );
};

export default AdminPanel;
