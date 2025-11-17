import { useEffect, useState } from "react";

export default function Profile() {
  const [foto, setFoto] = useState(null);

  // ambil foto dari localStorage (jika ada)
  useEffect(() => {
    const saved = localStorage.getItem("fotoProfile");
    if (saved) setFoto(saved);
  }, []);

  // handle upload foto
  const uploadFoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setFoto(reader.result);
      localStorage.setItem("fotoProfile", reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "40px auto",
        padding: "20px",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        Profil Mahasiswa
      </h1>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "20px",
          padding: "30px",
          background: "white",
          borderRadius: "16px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        }}
      >
        {/* FOTO PROFIL */}
        <img
          src={
            foto ||
            "https://cdn-icons-png.flaticon.com/512/847/847969.png"
          }
          alt="foto profil"
          style={{
            width: "150px",
            height: "150px",
            borderRadius: "50%",
            objectFit: "cover",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
          }}
        />

        {/* INPUT FILE */}
        <label
          htmlFor="fileUpload"
          style={{
            padding: "10px 20px",
            background: "#1976ff",
            color: "white",
            fontWeight: "600",
            borderRadius: "8px",
            cursor: "pointer",
            transition: "0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          Ganti Foto Profil
        </label>

        <input
          id="fileUpload"
          type="file"
          accept="image/*"
          onChange={uploadFoto}
          style={{ display: "none" }}
        />

        {/* DATA PROFIL */}
        <div style={{ marginTop: "20px", textAlign: "left", width: "100%" }}>
          <p><strong>Nama:</strong> Revo Risky</p>
          <p><strong>NIM:</strong> 21120123120015</p>
          <p><strong>Kelompok:</strong> 3</p>
        </div>
      </div>
    </div>
  );
}
