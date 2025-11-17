export default function Navbar({ currentPage, navigate }) {
  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        padding: "15px 40px",
        background: "white",
        borderBottom: "1px solid #eee",
        boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
        position: "sticky",
        top: 0,
        zIndex: 10,
        gap: "30px",
      }}
    >
      {/* LOGO */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <img
          src="/images/logo.png"
          alt="Logo"
          style={{
            width: "45px",
            height: "45px",
            borderRadius: "12px",
            objectFit: "cover",
          }}
        />
        <h3 style={{ margin: 0, fontWeight: "700" }}>WisataKu</h3>
      </div>

      {/* NAV MENU — sejajar samping logo */}
      <div style={{ display: "flex", gap: "20px", marginLeft: "20px" }}>
        {[
          { p: "home", label: "Home" },
          { p: "list", label: "Wisata" },
          { p: "add", label: "Tambah Wisata" },
          { p: "profile", label: "Profil" },
        ].map((btn) => (
          <button
            key={btn.p}
            onClick={() => navigate(btn.p)}
            style={{
              padding: "10px 20px",
              borderRadius: "20px",
              border: "1px solid #ddd",
              background: currentPage === btn.p ? "#1976ff" : "white",
              color: currentPage === btn.p ? "white" : "#333",
              cursor: "pointer",
              fontWeight: "600",
              transition: "0.2s",
            }}
            onMouseEnter={(e) =>
              (e.target.style.transform = "scale(1.05)")
            }
            onMouseLeave={(e) =>
              (e.target.style.transform = "scale(1)")
            }
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
}
