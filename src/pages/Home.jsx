export default function Home() {
  return (
    <div>

      {/* HERO SECTION */}
      <div
        style={{
          width: "100%",
          backgroundImage: "url('/images/pantai.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderRadius: "16px",
          padding: "80px 30px",
          color: "white",
          textShadow: "0 3px 10px rgba(0,0,0,0.5)",
          marginBottom: "40px",
        }}
      >
        <h1 style={{ fontSize: "46px", fontWeight: "700", margin: 0 }}>
          Wisata Indonesia
        </h1>
        <p style={{ fontSize: "18px", marginTop: "10px", maxWidth: "500px" }}>
          Temukan berbagai destinasi wisata terbaik Nusantara.
        </p>

        <button
          style={{
            marginTop: "20px",
            padding: "12px 26px",
            fontSize: "16px",
            borderRadius: "30px",
            background: "#1976ff",
            color: "white",
            border: "none",
            cursor: "pointer",
            fontWeight: "600",
            transition: "0.2s",
          }}
          onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
        >
          Jelajahi Sekarang
        </button>
      </div>

      {/* KATEGORI POPULER */}
      <h2 style={{ marginBottom: "20px" }}>Kategori Populer</h2>
      <div
        style={{
          display: "flex",
          gap: "16px",
          overflowX: "auto",
          paddingBottom: "10px",
        }}
      >
        {[
          { nama: "Gunung", gambar: "/images/gunung.jpg" },
          { nama: "Pantai", gambar: "/images/pantai.jpg" },
          { nama: "Kota", gambar: "/images/kota.jpg" },
          { nama: "Budaya", gambar: "/images/budaya.jpg" },
        ].map((item) => (
          <div
            key={item.nama}
            style={{
              minWidth: "160px",
              background: "white",
              borderRadius: "12px",
              boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
              cursor: "pointer",
              transition: "0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
          >
            <img
              src={item.gambar}
              style={{
                width: "100%",
                height: "100px",
                objectFit: "cover",
                borderRadius: "12px 12px 0 0",
              }}
            />
            <div style={{ padding: "10px" }}>
              <strong>{item.nama}</strong>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
