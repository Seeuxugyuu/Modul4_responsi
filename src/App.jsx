import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import WisataList from "./pages/WisataList";
import WisataDetail from "./pages/WisataDetail";
import AddWisata from "./pages/AddWisata";
import Profile from "./pages/Profile";
import { wisataData } from "./data/wisata";

export default function App() {
  const [page, setPage] = useState("home");
  const [wisata, setWisata] = useState([]);
  const [selected, setSelected] = useState(null);

  // Load wisata dari localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("wisata"));
    setWisata(saved || wisataData);
  }, []);

  const saveLocal = (data) => {
    localStorage.setItem("wisata", JSON.stringify(data));
  };

  const addWisata = (newItem) => {
    const updated = [...wisata, newItem];
    setWisata(updated);
    saveLocal(updated);
  };

  const openDetail = (id) => {
    const item = wisata.find((w) => w.id === id);
    setSelected(item);
    setPage("detail");
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f5f5f5" }}>
      <Navbar currentPage={page} navigate={setPage} />

      <main
        style={{
          width: "100%",
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "30px 20px",
        }}
      >
        {page === "home" && <Home />}
        {page === "list" && <WisataList data={wisata} openDetail={openDetail} />}
        {page === "detail" && <WisataDetail selected={selected} />}
        {page === "add" && <AddWisata add={addWisata} />}
        {page === "profile" && <Profile />}
      </main>
    </div>
  );
}
