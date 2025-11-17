import { useState } from "react";

export default function AddWisata({ add }) {
  const [nama, setNama] = useState("");
  const [lokasi, setLokasi] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [gambar, setGambar] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nama || !lokasi || !deskripsi || !gambar) {
      alert("Semua field wajib diisi!");
      return;
    }

    const newWisata = {
      id: Date.now(),
      nama,
      lokasi,
      deskripsi,
      gambar: preview, // simpan base64 ke localStorage
    };

    add(newWisata);

    // reset form
    setNama("");
    setLokasi("");
    setDeskripsi("");
    setGambar(null);
    setPreview(null);

    alert("Wisata berhasil ditambahkan!");
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setGambar(file);

    // generate preview
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "0 auto",
        padding: "30px",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        Tambah Wisata
      </h1>

      <form
        onSubmit={handleSubmit}
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "16px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        {/* INPUT NAMA */}
        <input
          type="text"
          placeholder="Nama Wisata"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          style={inputStyle}
        />

        {/* INPUT LOKASI */}
        <input
          type="text"
          placeholder="Lokasi"
          value={lokasi}
          onChange={(e) => setLokasi(e.target.value)}
          style={inputStyle}
        />

        {/* INPUT DESKRIPSI */}
        <textarea
          placeholder="Deskripsi"
          value={deskripsi}
          onChange={(e) => setDeskripsi(e.target.value)}
          rows="3"
          style={{ ...inputStyle, height: "100px", resize: "none" }}
        ></textarea>

        {/* INPUT GAMBAR */}
        <div>
          <label style={{ fontWeight: "600" }}>Upload Gambar:</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImage}
            style={{ marginTop: "8px" }}
          />

          {/* PREVIEW GAMBAR */}
          {preview && (
            <img
              src={preview}
              alt="preview"
              style={{
                width: "100%",
                marginTop: "15px",
                borderRadius: "12px",
                boxShadow: "0 3px 8px rgba(0,0,0,0.2)",
              }}
            />
          )}
        </div>

        {/* TOMBOL */}
        <button
          type="submit"
          style={{
            padding: "14px",
            background: "#1976ff",
            color: "white",
            fontSize: "16px",
            fontWeight: "600",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            transition: "0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          Tambah
        </button>
      </form>
    </div>
  );
}

const inputStyle = {
  padding: "14px",
  fontSize: "16px",
  borderRadius: "10px",
  border: "1px solid #ddd",
  outline: "none",
  transition: "0.2s",
};
