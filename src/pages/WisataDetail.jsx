export default function WisataDetail({ selected }) {
  if (!selected) return <p>Data tidak ditemukan.</p>;

  return (
    <div>
      <img
        src={selected.gambar}
        style={{
          width: "100%",
          borderRadius: "16px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
        }}
      />

      <h1>{selected.nama}</h1>
      <p><b>Lokasi:</b> {selected.lokasi}</p>
      <p>{selected.deskripsi}</p>
    </div>
  );
}
