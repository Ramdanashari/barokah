import React, { useEffect, useState } from "react";
import "../components/styles/Dashboard.css";

const Dashboard = () => {
  const [packages, setPackages] = useState([]);
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    city_id: "",
    trip_code: "",
    description: "",
    price: "",
    imageUrl: "",
    duration: "",
    max_participants: "",
    is_active: 1
  });
  const [editId, setEditId] = useState(null);

  // 🔹 Fetch data packages
  const fetchPackages = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/packages");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setPackages(Array.isArray(data) ? data : []);
    } catch (e) {
      setError("Gagal memuat data paket.");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Fetch data cities
  const fetchCities = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/cities");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setCities(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error("Gagal memuat data kota:", e);
    }
  };

  useEffect(() => {
    fetchPackages();
    fetchCities();
  }, []);

  // 🔹 Handle input form
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ 
      ...form, 
      [name]: type === 'checkbox' ? (checked ? 1 : 0) : value 
    });
  };

  // 🔹 Tambah / Update data
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const method = editId ? "PUT" : "POST";
      const url = editId
        ? `http://localhost:5000/api/packages/${editId}`
        : "http://localhost:5000/api/packages";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Gagal simpan data");

      setForm({ 
        name: "", 
        city_id: "", 
        trip_code: "", 
        description: "", 
        price: "", 
        imageUrl: "", 
        duration: "", 
        max_participants: "", 
        is_active: 1 
      });
      setEditId(null);
      fetchPackages();
    } catch (err) {
      console.error(err);
      setError("Gagal menyimpan data.");
    }
  };

  // 🔹 Hapus data
  const handleDelete = async (id) => {
    if (!window.confirm("Yakin mau hapus paket ini?")) return;
    try {
      await fetch(`http://localhost:5000/api/packages/${id}`, { method: "DELETE" });
      fetchPackages();
    } catch (err) {
      console.error(err);
      setError("Gagal menghapus data.");
    }
  };

  // 🔹 Edit data
  const handleEdit = (pkg) => {
    setForm({
      name: pkg.name || "",
      city_id: pkg.city_id || "",
      trip_code: pkg.trip_code || "",
      description: pkg.description || "",
      price: pkg.price || "",
      imageUrl: pkg.imageUrl || "",
      duration: pkg.duration || "",
      max_participants: pkg.max_participants || "",
      is_active: pkg.is_active || 1
    });
    setEditId(pkg.id);
  };

  return (
    <div className="dashboard-container">
      <h1>Dashboard — Packages</h1>

      {/* Form tambah/edit */}
      <form className="dashboard-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Nama Paket"
          required
        />
        
        <select
          name="city_id"
          value={form.city_id}
          onChange={handleChange}
          required
        >
          <option value="">Pilih Kota</option>
          {cities.map(city => (
            <option key={city.id} value={city.id}>
              {city.city_name} ({city.city_code})
            </option>
          ))}
        </select>
        
        <input
          type="text"
          name="trip_code"
          value={form.trip_code}
          onChange={handleChange}
          placeholder="Kode Perjalanan"
        />
        
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Deskripsi Paket"
        />
        
        <input
          type="number"
          name="price"
          value={form.price}
          onChange={handleChange}
          placeholder="Harga"
          required
        />
        
        <input
          type="text"
          name="imageUrl"
          value={form.imageUrl}
          onChange={handleChange}
          placeholder="URL Gambar"
        />
        
        <input
          type="text"
          name="duration"
          value={form.duration}
          onChange={handleChange}
          placeholder="Durasi (contoh: 3 Hari 2 Malam)"
        />
        
        <input
          type="number"
          name="max_participants"
          value={form.max_participants}
          onChange={handleChange}
          placeholder="Jumlah Peserta Maksimal"
        />
        
        <label>
          <input
            type="checkbox"
            name="is_active"
            checked={form.is_active === 1}
            onChange={handleChange}
          />
          Aktif
        </label>
        
        <button type="submit">{editId ? "Update" : "Tambah"}</button>
      </form>

      {loading && <div className="dash-status">Memuat data…</div>}
      {error && <div className="dash-status error">{error}</div>}

      {/* Tabel */}
      {!loading && !error && (
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Package</th>
              <th>City</th>
              <th>Trip Code</th>
              <th>Price</th>
              <th>Duration</th>
              <th>Max Participants</th>
              <th>Status</th>
              <th>Image</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {packages.length === 0 ? (
              <tr>
                <td colSpan="10" style={{ textAlign: "center" }}>
                  Belum ada data.
                </td>
              </tr>
            ) : (
              packages.map((pkg) => (
                <tr key={pkg.id}>
                  <td>{pkg.id}</td>
                  <td>{pkg.name}</td>
                  <td>{pkg.city_name} ({pkg.city_code})</td>
                  <td>{pkg.trip_code || "-"}</td>
                  <td>Rp {Number(pkg.price).toLocaleString("id-ID")}</td>
                  <td>{pkg.duration || "-"}</td>
                  <td>{pkg.max_participants || "-"}</td>
                  <td>{pkg.is_active ? "Aktif" : "Nonaktif"}</td>
                  <td>
                    {pkg.imageUrl ? (
                      <img src={pkg.imageUrl} alt={pkg.name} className="dash-thumb" />
                    ) : (
                      "-"
                    )}
                  </td>
                  <td>
                    <button onClick={() => handleEdit(pkg)}>Edit</button>
                    <button onClick={() => handleDelete(pkg.id)} className="btn-danger">
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Dashboard; 