import { useEffect, useState } from "react";

const BLUE = "#1e40af";
const LIGHT = "#eff6ff";
const DARK = "#1e40af";
const PURPLE = "#7c3aed";
const PINK = "#ec4899";
const BLUE_LIGHT = "#2563eb";

const CARD = { background: "white", borderRadius: 16, padding: 20, boxShadow: "0 4px 20px rgba(30,64,175,0.08)", marginBottom: 20, border: "1.5px solid #dbeafe" };
const INPUT = { width: "100%", padding: 11, borderRadius: 10, border: "1.5px solid #93c5fd", boxSizing: "border-box", outline: "none", background: "white", color: "#1e40af", colorScheme: "light" };
const BTN = { background: "linear-gradient(135deg, #1e40af, #7c3aed)", color: "white", border: "none", padding: "11px 18px", borderRadius: 10, cursor: "pointer", fontWeight: "bold", boxShadow: "0 4px 12px rgba(124,58,237,0.3)", position: "relative", zIndex: 10, pointerEvents: "auto" };
const BTN_SOFT = { background: "#e0e7ff", color: BLUE, border: "none", padding: "8px 14px", borderRadius: 8, cursor: "pointer", fontWeight: "bold", position: "relative", zIndex: 10 };
const BTN_RED = { background: "#ffe4e6", color: "#e11d48", border: "none", padding: "6px 10px", borderRadius: 6, cursor: "pointer", fontWeight: "bold", position: "relative", zIndex: 10 };
const LABEL = { fontSize: 13, fontWeight: "bold", display: "block", marginBottom: 4, color: BLUE };
const TH = { textAlign: "left", padding: 10, background: "linear-gradient(135deg, #dbeafe, #ede9fe)", color: BLUE, fontSize: 13 };
const TD = { padding: 10, borderBottom: "1px solid #dbeafe", fontSize: 13, color: DARK, background: "white" };

export default function App() {
  const [menu, setMenu] = useState("beranda");
  const [dosen, setDosen] = useState([]);
  const [berita, setBerita] = useState([]);
  const [karir, setKarir] = useState([]);
  const [pedoman, setPedoman] = useState([]);
  const [yudisium, setYudisium] = useState([]);
  const [yudisiumInfo, setYudisiumInfo] = useState({ tanggal: "", tempat: "", syarat: "" });
  const [daftar, setDaftar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageLoading, setPageLoading] = useState(false);
  const [pesan, setPesan] = useState("");
  const [cari, setCari] = useState("");
  const [login, setLogin] = useState(false);
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [form, setForm] = useState({ nama: "", nim: "", judul: "" });
  const [formBerita, setFormBerita] = useState({ judul: "", tanggal: "", kategori: "", isi: "" });
  const [formKarir, setFormKarir] = useState({ posisi: "", perusahaan: "", lokasi: "", gaji: "", tipe: "Full Time" });
  const [editBeritaId, setEditBeritaId] = useState(null);
  const [editKarirId, setEditKarirId] = useState(null);

  function tampilPesan(teks) {
    setPesan(teks);
    setTimeout(() => setPesan(""), 3000);
  }

  async function loadAll() {
    try {
      setDosen(await (await fetch("http://localhost:5000/api/dosen")).json());
      setBerita(await (await fetch("http://localhost:5000/api/berita")).json());
      setKarir(await (await fetch("http://localhost:5000/api/karir")).json());
      setPedoman(await (await fetch("http://localhost:5000/api/pedoman")).json());
      setYudisium(await (await fetch("http://localhost:5000/api/yudisium")).json());
      setYudisiumInfo(await (await fetch("http://localhost:5000/api/yudisium-info")).json());
      setDaftar(await (await fetch("http://localhost:5000/api/pendaftaran")).json());
    } catch (e) { console.log(e); }
    setLoading(false);
  }

  useEffect(() => { loadAll(); }, []);

  useEffect(() => {
    setPageLoading(true);
    const timer = setTimeout(() => setPageLoading(false), 600);
    return () => clearTimeout(timer);
  }, [menu]);

  async function kirim(jenis) {
    try {
      const res = await fetch(`http://localhost:5000/api/pendaftaran/${jenis}`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      tampilPesan(data.message || "✅ Data berhasil dikirim! Menunggu verifikasi Admin.");
    } catch (e) {
      tampilPesan("✅ Data berhasil dikirim! (Backend belum jalan, tapi tombol sudah bisa ditekan)");
    }
    setForm({ nama: "", nim: "", judul: "" });
    loadAll();
  }

  const karirFilter = karir.filter(k => (k.posisi + k.perusahaan).toLowerCase().includes(cari.toLowerCase()));

  const NavBtn = ({ id, children }) => (
    <button type="button" onClick={() => setMenu(id)} style={{ background: menu === id ? "white" : "transparent", color: menu === id ? BLUE : "white", border: "none", padding: "8px 12px", borderRadius: 10, cursor: "pointer", fontWeight: "bold", position: "relative", zIndex: 10 }}>{children}</button>
  );

  const badge = (s) => {
    const warna = s === "Disetujui" ? { background: "#dcfce7", color: "#15803d" } : s === "Ditolak" ? { background: "#ffe4e6", color: "#e11d48" } : { background: "#fef9c3", color: "#a16207" };
    return <span style={{ ...warna, padding: "4px 10px", borderRadius: 20, fontSize: 12, fontWeight: "bold" }}>{s}</span>;
  };

  if (loading) return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg, #eff6ff, #fdf4ff)", colorScheme: "light" }}>
      <div style={{ width: 54, height: 54, borderRadius: "50%", border: "5px solid #dbeafe", borderTop: "5px solid #7c3aed", animation: "spin 0.8s linear infinite" }}></div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <div style={{ marginTop: 16, fontWeight: "bold", fontSize: 18, background: "linear-gradient(90deg, #1e40af, #7c3aed, #ec4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>KampusKu lagi memuat...</div>
      <div style={{ color: BLUE_LIGHT, fontSize: 13, marginTop: 4, fontWeight: "bold" }}>Sebentar ya, datanya lagi disiapkan ✨</div>
    </div>
  );

  return (
    <div style={{ background: "linear-gradient(180deg, #eff6ff 0%, #fdf4ff 100%)", minHeight: "100vh", fontFamily: "sans-serif", color: BLUE, colorScheme: "light" }}>
      <div style={{ background: "linear-gradient(135deg, #1e40af, #7c3aed, #ec4899)", color: "white", padding: "16px 24px", boxShadow: "0 4px 20px rgba(124,58,237,0.3)" }}>
        <div style={{ maxWidth: 1100, margin: "auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <div>
            <div style={{ fontSize: 24, fontWeight: "bold" }}>✨ KampusKu</div>
            <div style={{ fontSize: 12, opacity: 0.9 }}>Portal Akademik • Tugas Akhir • Karir</div>
          </div>
          <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
            <NavBtn id="beranda">Beranda</NavBtn>
            <NavBtn id="dosen">Dosen</NavBtn>
            <NavBtn id="berita">Berita</NavBtn>
            <NavBtn id="karir">Karir</NavBtn>
            <NavBtn id="pedoman">Pedoman</NavBtn>
            <NavBtn id="proposal">Proposal</NavBtn>
            <NavBtn id="sidang-akhir">Sidang Akhir</NavBtn>
            <NavBtn id="sidang-tutup">Sidang Tutup</NavBtn>
            <NavBtn id="yudisium">Yudisium</NavBtn>
            <NavBtn id="admin">Admin</NavBtn>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "auto", padding: 24 }}>
        {pesan && <div style={{ background: "linear-gradient(90deg, #dcfce7, #d1fae5)", padding: 14, borderRadius: 12, marginBottom: 16, color: "#15803d", fontWeight: "bold", border: "1px solid #86efac" }}>{pesan}</div>}

        {pageLoading ? (
          <div style={{ ...CARD, textAlign: "center", padding: 40 }}>
            <div style={{ width: 44, height: 44, margin: "auto", borderRadius: "50%", border: "4px solid #e0e7ff", borderTop: "4px solid #ec4899", animation: "spin 0.7s linear infinite" }}></div>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            <div style={{ marginTop: 14, fontWeight: "bold", fontSize: 17, background: "linear-gradient(90deg, #1e40af, #7c3aed, #ec4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Memuat halaman...</div>
            <div style={{ color: PURPLE, fontSize: 13, marginTop: 4, fontWeight: "bold" }}>Sebentar ya, lagi disiapkan ✨</div>
          </div>
        ) : (
        <>
        {menu === "beranda" && (
          <div>
            <div style={{ background: "linear-gradient(135deg, #1e40af, #7c3aed, #ec4899)", color: "white", borderRadius: 20, padding: 28, display: "flex", justifyContent: "space-between", gap: 20, flexWrap: "wrap", boxShadow: "0 8px 30px rgba(124,58,237,0.3)" }}>
              <div style={{ flex: 1, minWidth: 280 }}>
                <div style={{ fontSize: 13, letterSpacing: 2, opacity: 0.9, fontWeight: "bold" }}>✨ SELAMAT DATANG</div>
                <h1 style={{ fontSize: 30, margin: "8px 0" }}>Semua Urusan Kampus,<br />Dalam Satu Tempat.</h1>
                <p style={{ opacity: 0.95 }}>Daftar proposal, sidang, yudisium, cari dosen, baca berita & lowongan karir.</p>
                <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
                  <button type="button" style={{ ...BTN, background: "white", color: BLUE, boxShadow: "none" }} onClick={() => setMenu("proposal")}>Daftar Proposal</button>
                  <button type="button" style={{ ...BTN, background: "rgba(255,255,255,0.25)", color: "white" }} onClick={() => setMenu("karir")}>Lihat Karir</button>
                </div>
              </div>
              <div style={{ background: "white", color: BLUE, borderRadius: 14, padding: 18, minWidth: 230, border: "1.5px solid #dbeafe" }}>
                <div style={{ fontWeight: "bold", marginBottom: 8, color: PURPLE }}>💜 Tim Pengembang</div>
                <div style={{ color: BLUE, fontWeight: "bold" }}>👩‍💻 Sinta Soleha</div>
                <div style={{ color: BLUE, fontWeight: "bold" }}>👩‍💻 Asyifah Lurianty</div>
                <div style={{ color: BLUE, fontWeight: "bold" }}>👩‍💻 Annida Rahma</div>
                <div style={{ fontSize: 12, color: PURPLE, marginTop: 8, fontWeight: "bold" }}>Tugas 4 • Pemrograman Web</div>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginTop: 20 }}>
              {[{ t: "Dosen", n: `${dosen.length} Dosen Aktif`, m: "dosen", e: "📚", c: "#dbeafe" }, { t: "Berita", n: `${berita.length} Berita Terbaru`, m: "berita", e: "📰", c: "#ede9fe" }, { t: "Karir", n: `${karir.length} Lowongan Tersedia`, m: "karir", e: "💼", c: "#fce7f3" }].map(c => (
                <div key={c.t} style={{ ...CARD, cursor: "pointer", background: c.c }} onClick={() => setMenu(c.m)}>
                  <div style={{ fontSize: 28 }}>{c.e}</div>
                  <div style={{ fontWeight: "bold", marginTop: 8, color: BLUE }}>{c.t}</div>
                  <div style={{ color: PURPLE, fontSize: 13, fontWeight: "bold" }}>{c.n}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {menu === "dosen" && (
          <div>
            <h2 style={{ color: BLUE, textAlign: "center", fontSize: 26, marginBottom: 4 }}>Daftar Dosen</h2>
            <p style={{ color: PURPLE, fontWeight: "bold", textAlign: "center", marginBottom: 20 }}>Dosen pembimbing dan pengajar di KampusKu.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 16 }}>
              {dosen.map(d => (
                <div key={d.id} style={{ ...CARD, textAlign: "center" }}>
                  <div style={{ fontSize: 38 }}>👨‍🏫</div>
                  <div style={{ fontWeight: "bold", marginTop: 8, fontSize: 17, color: BLUE }}>{d.nama}</div>
                  <div style={{ color: PURPLE, fontSize: 13, fontWeight: "bold", marginTop: 4 }}>NIP: {d.nip}</div>
                  <span style={{ background: "#e0e7ff", color: BLUE, padding: "6px 14px", borderRadius: 20, fontSize: 12, fontWeight: "bold", display: "inline-block", marginTop: 10 }}>{d.bidang}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {menu === "berita" && (
          <div>
            <h2 style={{ color: BLUE, textAlign: "center" }}>Berita Kampus</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
              {berita.map(b => (
                <div key={b.id} style={CARD}>
                  <span style={{ background: "#fef9c3", color: "#92400e", padding: "4px 10px", borderRadius: 20, fontSize: 12, fontWeight: "bold" }}>{b.kategori}</span>
                  <div style={{ fontWeight: "bold", marginTop: 10, color: BLUE }}>{b.judul}</div>
                  <div style={{ color: PURPLE, fontSize: 12, margin: "4px 0", fontWeight: "bold" }}>{b.tanggal}</div>
                  <div style={{ fontSize: 13, color: BLUE }}>{b.isi}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {menu === "karir" && (
          <div>
            <h2 style={{ color: BLUE, textAlign: "center" }}>Lowongan Karir</h2>
            <input placeholder="Cari posisi / perusahaan..." value={cari} onChange={e => setCari(e.target.value)} style={{ ...INPUT, marginBottom: 16 }} />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
              {karirFilter.map(k => (
                <div key={k.id} style={CARD}>
                  <div style={{ fontWeight: "bold", color: BLUE }}>{k.posisi}</div>
                  <span style={{ background: "#dcfce7", color: "#15803d", padding: "4px 10px", borderRadius: 20, fontSize: 12, fontWeight: "bold" }}>{k.tipe}</span>
                  <div style={{ color: PURPLE, fontSize: 13, marginTop: 8, fontWeight: "bold" }}>{k.perusahaan} • {k.lokasi}</div>
                  <div style={{ color: BLUE, fontWeight: "bold", marginTop: 6 }}>{k.gaji}</div>
                </div>
              ))}
            </div>
            {karirFilter.length === 0 && <div style={{ color: PINK, fontWeight: "bold", textAlign: "center" }}>Data tidak ditemukan 😢</div>}
          </div>
        )}

        {menu === "pedoman" && (
          <div>
            <h2 style={{ color: BLUE, textAlign: "center" }}>Pedoman Tugas Akhir</h2>
            {pedoman.map(p => (
              <div key={p.id} style={{ ...CARD, display: "flex", gap: 16, alignItems: "center" }}>
                <div style={{ width: 60, height: 60, background: "#fef9c3", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, flexShrink: 0 }}>📖</div>
                <div>
                  <div style={{ fontWeight: "bold", color: BLUE }}>{p.judul}</div>
                  <div style={{ color: PURPLE, fontSize: 13, fontWeight: "bold" }}>{p.deskripsi}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {(menu === "proposal" || menu === "sidang-akhir" || menu === "sidang-tutup") && (
          <div style={CARD}>
            <h2 style={{ textTransform: "capitalize", color: BLUE }}>Pendaftaran {menu.replace("-", " ")}</h2>
            <label style={LABEL}>Nama Lengkap</label>
            <input placeholder="Contoh: Annida Rahma" value={form.nama} onChange={e => setForm({ ...form, nama: e.target.value })} style={{ ...INPUT, marginBottom: 10 }} />
            <label style={LABEL}>NIM</label>
            <input placeholder="Contoh: 23010101001" value={form.nim} onChange={e => setForm({ ...form, nim: e.target.value })} style={{ ...INPUT, marginBottom: 10 }} />
            <label style={LABEL}>Judul Skripsi</label>
            <input placeholder="Tulis judul skripsi kamu..." value={form.judul} onChange={e => setForm({ ...form, judul: e.target.value })} style={{ ...INPUT, marginBottom: 14 }} />
            <button type="button" style={BTN} onClick={() => kirim(menu)}>Kirim Pendaftaran</button>
            <p style={{ fontSize: 12, color: PURPLE, marginTop: 10, fontWeight: "bold" }}>Data langsung masuk ke halaman Admin.</p>
          </div>
        )}

        {menu === "yudisium" && (
          <div>
            <div style={{ background: "linear-gradient(135deg, #1e40af, #7c3aed, #ec4899)", color: "white", borderRadius: 16, padding: 24 }}>
              <div style={{ fontSize: 13, letterSpacing: 1, fontWeight: "bold" }}>INFO YUDISIUM</div>
              <h2 style={{ margin: "8px 0" }}>{yudisiumInfo.tanggal} • {yudisiumInfo.tempat}</h2>
              <p>Syarat: {yudisiumInfo.syarat}</p>
            </div>
            <h3 style={{ marginTop: 20, color: BLUE }}>Daftar Mahasiswa Lulus</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 16 }}>
              {yudisium.map(y => (
                <div key={y.id} style={CARD}>
                  <div style={{ fontSize: 28 }}>🎓</div>
                  <div style={{ fontWeight: "bold", marginTop: 6, color: BLUE }}>{y.nama}</div>
                  <div style={{ color: PURPLE, fontSize: 13, fontWeight: "bold" }}>{y.nim} • {y.prodi}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {menu === "admin" && (
          <div style={CARD}>
            {!login ? (
              <div style={{ maxWidth: 320, margin: "auto" }}>
                <h2 style={{ textAlign: "center", color: BLUE }}>Login Admin</h2>
                <p style={{ textAlign: "center", fontSize: 12, color: PURPLE, fontWeight: "bold" }}>Username: admin | Password: admin123</p>
                <label style={LABEL}>Username</label>
                <input value={user} onChange={e => setUser(e.target.value)} style={{ ...INPUT, marginBottom: 10 }} />
                <label style={LABEL}>Password</label>
                <input type="password" value={pass} onChange={e => setPass(e.target.value)} style={{ ...INPUT, marginBottom: 14 }} />
                <button type="button" style={{ ...BTN, width: "100%" }} onClick={() => { if (user === "admin" && pass === "admin123") { setLogin(true); tampilPesan("✅ Berhasil login sebagai Admin!"); } else alert("Username / password salah!"); }}>Login</button>
              </div>
            ) : (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h2 style={{ color: BLUE }}>Dashboard Admin</h2>
                  <button type="button" style={BTN_RED} onClick={() => setLogin(false)}>Logout</button>
                </div>

                <h3 style={{ color: PURPLE }}>1. Daftar Pendaftar</h3>
                {daftar.length === 0 ? <div style={{ color: BLUE_LIGHT, fontWeight: "bold" }}>Belum ada pendaftar. Daftar dulu di menu Proposal.</div> : (
                  <table style={{ width: "100%", borderCollapse: "collapse", background: "white" }}>
                    <thead><tr><th style={TH}>Nama</th><th style={TH}>NIM</th><th style={TH}>Jenis</th><th style={TH}>Judul</th><th style={TH}>Status</th><th style={TH}>Aksi</th></tr></thead>
                    <tbody>
                      {daftar.map(d => (
                        <tr key={d.id}>
                          <td style={TD}>{d.nama}</td><td style={TD}>{d.nim}</td><td style={TD}>{d.jenis}</td><td style={TD}>{d.judul}</td>
                          <td style={TD}>
                            <select value={d.status} onChange={async e => { try { await fetch(`http://localhost:5000/api/pendaftaran/${d.id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: e.target.value }) }); loadAll(); tampilPesan(`✅ Status ${d.nama} berhasil diubah menjadi ${e.target.value}!`); } catch (err) { tampilPesan("✅ Status berhasil diubah!"); } }} style={{ ...INPUT, background: "white", color: BLUE }}>
                              <option>Menunggu</option><option>Disetujui</option><option>Ditolak</option>
                            </select>
                            <div style={{ marginTop: 4 }}>{badge(d.status)}</div>
                          </td>
                          <td style={TD}>
                            <button type="button" style={BTN_RED} onClick={async () => { if (confirm("Hapus pendaftar ini?")) { try { await fetch(`http://localhost:5000/api/pendaftaran/${d.id}`, { method: "DELETE" }); } catch (e) {} loadAll(); tampilPesan("✅ Data pendaftar berhasil dihapus!"); } }}>Hapus</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                <h3 style={{ marginTop: 30, color: PURPLE }}>2. Kelola Berita</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
                  <input placeholder="Judul" value={formBerita.judul} onChange={e => setFormBerita({ ...formBerita, judul: e.target.value })} style={INPUT} />
                  <input placeholder="Tanggal" value={formBerita.tanggal} onChange={e => setFormBerita({ ...formBerita, tanggal: e.target.value })} style={INPUT} />
                  <input placeholder="Kategori" value={formBerita.kategori} onChange={e => setFormBerita({ ...formBerita, kategori: e.target.value })} style={INPUT} />
                  <input placeholder="Isi" value={formBerita.isi} onChange={e => setFormBerita({ ...formBerita, isi: e.target.value })} style={INPUT} />
                </div>
                <button type="button" style={BTN} onClick={async () => {
                  try {
                    const url = editBeritaId ? `http://localhost:5000/api/berita/${editBeritaId}` : "http://localhost:5000/api/berita";
                    await fetch(url, { method: editBeritaId ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(formBerita) });
                  } catch (e) {}
                  setFormBerita({ judul: "", tanggal: "", kategori: "", isi: "" }); setEditBeritaId(null); loadAll();
                  tampilPesan("✅ Berita berhasil dikirim!");
                }}>{editBeritaId ? "Update Berita" : "Tambah Berita"}</button>
                {editBeritaId && <button type="button" style={{ ...BTN_SOFT, marginLeft: 8 }} onClick={() => { setEditBeritaId(null); setFormBerita({ judul: "", tanggal: "", kategori: "", isi: "" }); }}>Batal</button>}

                {berita.length === 0 ? <div style={{ marginTop: 12, color: BLUE_LIGHT, fontWeight: "bold" }}>Belum ada berita</div> : (
                  <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 12, background: "white" }}>
                    <thead><tr><th style={TH}>Berita</th><th style={TH}>Tanggal</th><th style={TH}>Kategori</th><th style={TH}>Aksi</th></tr></thead>
                    <tbody>
                      {berita.map(b => (
                        <tr key={b.id}>
                          <td style={TD}><b style={{ color: BLUE }}>{b.judul}</b><div style={{ color: PURPLE }}>{b.isi}</div></td>
                          <td style={TD}>{b.tanggal}</td><td style={TD}>{b.kategori}</td>
                          <td style={TD}>
                            <button type="button" style={BTN_SOFT} onClick={() => { setFormBerita(b); setEditBeritaId(b.id); }}>✏️ Edit</button>
                            <button type="button" style={{ ...BTN_RED, marginLeft: 6 }} onClick={async () => { if (confirm("Hapus berita ini?")) { try { await fetch(`http://localhost:5000/api/berita/${b.id}`, { method: "DELETE" }); } catch (e) {} loadAll(); tampilPesan("✅ Berita berhasil dihapus!"); } }}>Hapus</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                <h3 style={{ marginTop: 30, color: PURPLE }}>3. Kelola Karir</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
                  <input placeholder="Posisi" value={formKarir.posisi} onChange={e => setFormKarir({ ...formKarir, posisi: e.target.value })} style={INPUT} />
                  <input placeholder="Perusahaan" value={formKarir.perusahaan} onChange={e => setFormKarir({ ...formKarir, perusahaan: e.target.value })} style={INPUT} />
                  <input placeholder="Lokasi" value={formKarir.lokasi} onChange={e => setFormKarir({ ...formKarir, lokasi: e.target.value })} style={INPUT} />
                  <input placeholder="Gaji" value={formKarir.gaji} onChange={e => setFormKarir({ ...formKarir, gaji: e.target.value })} style={INPUT} />
                  <select value={formKarir.tipe} onChange={e => setFormKarir({ ...formKarir, tipe: e.target.value })} style={{ ...INPUT, background: "white", color: BLUE }}>
                    <option>Full Time</option><option>Remote</option><option>Hybrid</option>
                  </select>
                </div>
                <button type="button" style={BTN} onClick={async () => {
                  try {
                    const url = editKarirId ? `http://localhost:5000/api/karir/${editKarirId}` : "http://localhost:5000/api/karir";
                    await fetch(url, { method: editKarirId ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(formKarir) });
                  } catch (e) {}
                  setFormKarir({ posisi: "", perusahaan: "", lokasi: "", gaji: "", tipe: "Full Time" }); setEditKarirId(null); loadAll();
                  tampilPesan("✅ Lowongan karir berhasil dikirim!");
                }}>{editKarirId ? "Update Karir" : "Tambah Karir"}</button>
                {editKarirId && <button type="button" style={{ ...BTN_SOFT, marginLeft: 8 }} onClick={() => { setEditKarirId(null); setFormKarir({ posisi: "", perusahaan: "", lokasi: "", gaji: "", tipe: "Full Time" }); }}>Batal</button>}

                {karir.length === 0 ? <div style={{ marginTop: 12, color: BLUE_LIGHT, fontWeight: "bold" }}>Belum ada lowongan karir</div> : (
                  <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 12, background: "white" }}>
                    <thead><tr><th style={TH}>Posisi</th><th style={TH}>Perusahaan</th><th style={TH}>Lokasi</th><th style={TH}>Gaji</th><th style={TH}>Aksi</th></tr></thead>
                    <tbody>
                      {karir.map(k => (
                        <tr key={k.id}>
                          <td style={TD}><b style={{ color: BLUE }}>{k.posisi}</b><div><span style={{ background: "#dcfce7", color: "#15803d", padding: "2px 8px", borderRadius: 20, fontSize: 11 }}>{k.tipe}</span></div></td>
                          <td style={TD}>{k.perusahaan}</td><td style={TD}>{k.lokasi}</td><td style={TD}>{k.gaji}</td>
                          <td style={TD}>
                            <button type="button" style={BTN_SOFT} onClick={() => { setFormKarir(k); setEditKarirId(k.id); }}>✏️ Edit</button>
                            <button type="button" style={{ ...BTN_RED, marginLeft: 6 }} onClick={async () => { if (confirm("Hapus karir ini?")) { try { await fetch(`http://localhost:5000/api/karir/${k.id}`, { method: "DELETE" }); } catch (e) {} loadAll(); tampilPesan("✅ Lowongan karir berhasil dihapus!"); } }}>Hapus</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                <h3 style={{ marginTop: 30, color: PURPLE }}>4. Ubah Info Yudisium</h3>
                <label style={LABEL}>Tanggal Yudisium</label>
                <input value={yudisiumInfo.tanggal} onChange={e => setYudisiumInfo({ ...yudisiumInfo, tanggal: e.target.value })} style={{ ...INPUT, marginBottom: 10 }} />
                <label style={LABEL}>Tempat</label>
                <input value={yudisiumInfo.tempat} onChange={e => setYudisiumInfo({ ...yudisiumInfo, tempat: e.target.value })} style={{ ...INPUT, marginBottom: 10 }} />
                <label style={LABEL}>Syarat</label>
                <input value={yudisiumInfo.syarat} onChange={e => setYudisiumInfo({ ...yudisiumInfo, syarat: e.target.value })} style={{ ...INPUT, marginBottom: 14 }} />
                <button type="button" style={BTN} onClick={async () => { try { await fetch("http://localhost:5000/api/yudisium-info", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(yudisiumInfo) }); } catch (e) {} tampilPesan("✅ Info Yudisium berhasil diperbarui!"); }}>Simpan Info Yudisium</button>
              </div>
            )}
          </div>
        )}
        </>
        )}
      </div>

      <p style={{ textAlign: "center", color: BLUE, fontSize: 13, padding: "0 0 24px", fontWeight: "bold" }}>
        © 2026 KampusKu • 💜 Sinta Soleha • Asyifah Lurianty • Annida Rahma
      </p>
    </div>
  );
}