export default function WisataList({ data, openDetail }) {
  return (
    <div>
      <h1>Daftar Wisata</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {data.map((w) => (
          <div
            key={w.id}
            className="card"
            style={{
              background: "white",
              borderRadius: "12px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              cursor: "pointer",
            }}
            onClick={() => openDetail(w.id)}
          >
            <img
              src={w.gambar}
              style={{
                width: "100%",
                height: "150px",
                objectFit: "cover",
                borderRadius: "12px 12px 0 0",
              }}
            />
            <div style={{ padding: "12px" }}>
              <h3>{w.nama}</h3>
              <p style={{ color: "#777" }}>{w.lokasi}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
