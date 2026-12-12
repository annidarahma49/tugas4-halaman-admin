import { useState, useEffect } from "react"

const BLUE = "#1e40af"
const LIGHT = "#eff6ff"
const DARK = "#1e293b"
const GREY = "#64748b"
const CARD = { background: "white", padding: 20, borderRadius: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.06)", marginBottom: 16, color: DARK }
const INPUT = { width: "100%", padding: "12px 14px", borderRadius: 10, border: "1px solid #dbeafe", outline: "none", marginBottom: 12, fontSize: 14, boxSizing: "border-box", background: "white", color: DARK }
const BTN = { padding: "11px 18px", borderRadius: 10, border: "none", background: BLUE, color: "white", fontWeight: 600, cursor: "pointer" }
const BTN_SOFT = { ...BTN, background: "#dbeafe", color: BLUE }
const BTN_RED = { ...BTN, background: "#fee2e2", color: "#991b1b", padding: "7px 10px" }
const H2 = { margin: "0 0 8px", color: DARK }
const LABEL = { fontSize: 12, fontWeight: 700, color: DARK, display: "block", marginBottom: 4 }
const TH = { padding: 12, textAlign: "left", color: DARK }
const TD = { padding: 12, color: DARK }

export default function App(){
  const [menu, setMenu] = useState("beranda")
  const [dosen, setDosen] = useState([])
  const [berita, setBerita] = useState([])
  const [karir, setKarir] = useState([])
  const [pedoman, setPedoman] = useState([])
  const [yudisium, setYudisium] = useState([])
  const [yudisiumInfo, setYudisiumInfo] = useState({})
  const [loading, setLoading] = useState(true)
  const [pesan, setPesan] = useState("")
  const [cari, setCari] = useState("")
  const [form, setForm] = useState({ nama:"", nim:"", judul:"" })
  const [login, setLogin] = useState(false)
  const [user, setUser] = useState("")
  const [pass, setPass] = useState("")
  const [daftar, setDaftar] = useState([])
  const [formBerita, setFormBerita] = useState({ judul:"", tanggal:"", isi:"", kategori:"Pengumuman" })
  const [formKarir, setFormKarir] = useState({ posisi:"", perusahaan:"", lokasi:"", gaji:"", tipe:"Full Time" })
  const [editBeritaId, setEditBeritaId] = useState(null)
  const [editKarirId, setEditKarirId] = useState(null)

  const loadAll = async()=>{
    setLoading(true)
    setDosen(await fetch("http://localhost:5000/api/dosen").then(r=>r.json()))
    setBerita(await fetch("http://localhost:5000/api/berita").then(r=>r.json()))
    setKarir(await fetch("http://localhost:5000/api/karir").then(r=>r.json()))
    setPedoman(await fetch("http://localhost:5000/api/pedoman").then(r=>r.json()))
    setYudisium(await fetch("http://localhost:5000/api/yudisium").then(r=>r.json()))
    setYudisiumInfo(await fetch("http://localhost:5000/api/yudisium-info").then(r=>r.json()))
    setDaftar(await fetch("http://localhost:5000/api/pendaftaran").then(r=>r.json()))
    setLoading(false)
  }
  useEffect(()=>{ loadAll() },[])

  const kirim = async(jenis)=>{
    const res = await fetch(`http://localhost:5000/api/pendaftaran/${jenis}`, {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify(form)})
    const data = await res.json(); setPesan(data.message); setForm({nama:"", nim:"", judul:""}); loadAll()
    setTimeout(()=> setPesan(""), 3000)
  }

  const karirFilter = karir.filter(k=> (k.posisi+k.perusahaan).toLowerCase().includes(cari.toLowerCase()))
  const NavBtn = ({id, label}) => (
    <button onClick={()=>{ setMenu(id); setPesan("") }} style={{ padding:"9px 14px", borderRadius:999, border:"none", cursor:"pointer", fontWeight:600, fontSize:13, background: menu===id ? "white" : "rgba(255,255,255,0.18)", color: menu===id ? BLUE : "white" }}>{label}</button>
  )
  const badge = (status) => {
    const warna = status==="Disetujui" ? "#dcfce7" : status==="Ditolak" ? "#fee2e2" : "#fef9c3"
    const teks = status==="Disetujui" ? "#166534" : status==="Ditolak" ? "#991b1b" : "#854d0e"
    return <span style={{background:warna, color:teks, padding:"5px 10px", borderRadius:999, fontSize:12, fontWeight:700}}>{status}</span>
  }

  if(loading) return <div style={{minHeight:"100vh", display:"grid", placeItems:"center", fontFamily:"sans-serif", background:"#f8fafc", color:DARK}}><div style={{textAlign:"center"}}><div style={{fontSize:40}}>🎓</div><p style={{fontWeight:700, color:DARK}}>Memuat KampusKu...</p><p style={{color:GREY}}>Mohon tunggu sebentar ya</p></div></div>

  return (
    <div style={{fontFamily:"'Segoe UI', sans-serif", background:"#f8fafc", minHeight:"100vh", color:DARK}}>
      <div style={{background:"linear-gradient(135deg, #1e40af, #3b82f6)", color:"white", padding:"18px 24px"}}>
        <div style={{maxWidth:1100, margin:"auto", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12}}>
          <div style={{display:"flex", gap:12, alignItems:"center"}}>
            <div style={{width:48, height:48, background:"white", borderRadius:14, display:"grid", placeItems:"center", fontSize:24}}>🎓</div>
            <div><div style={{fontSize:22, fontWeight:800, lineHeight:1, color:"white"}}>KampusKu</div><div style={{fontSize:12, opacity:0.85, color:"white"}}>Portal Akademik • Tugas Akhir • Karir</div></div>
          </div>
          <div style={{background:"rgba(255,255,255,0.15)", padding:"8px 14px", borderRadius:999, fontSize:12, fontWeight:600, color:"white"}}>✨ Tahun Akademik 2026</div>
        </div>
        <div style={{maxWidth:1100, margin:"16px auto 0", display:"flex", gap:8, flexWrap:"wrap"}}>
          <NavBtn id="beranda" label="🏠 Beranda" />
          <NavBtn id="dosen" label="👨‍🏫 Dosen" />
          <NavBtn id="berita" label="📰 Berita" />
          <NavBtn id="karir" label="💼 Karir" />
          <NavBtn id="pedoman" label="📖 Pedoman" />
          <NavBtn id="proposal" label="📝 Proposal" />
          <NavBtn id="sidang-akhir" label="🎤 Sidang Akhir" />
          <NavBtn id="sidang-tutup" label="🎓 Sidang Tutup" />
          <NavBtn id="yudisium" label="🏅 Yudisium" />
          <button onClick={()=>{ setMenu("admin"); setPesan("") }} style={{padding:"9px 14px", borderRadius:999, border:"none", cursor:"pointer", fontWeight:700, fontSize:13, background: menu==="admin" ? "#fbbf24" : "#f59e0b", color:"#1e293b"}}>🔐 Admin</button>
        </div>
      </div>

      <div style={{maxWidth:1100, margin:"auto", padding:24, color:DARK}}>
        {pesan && <div style={{background:"#dcfce7", color:"#166534", padding:"14px 16px", borderRadius:12, fontWeight:600, marginBottom:16}}>✅ {pesan}</div>}

        {menu==="beranda" && (
          <div>
            <div style={{background:"linear-gradient(135deg, #1e40af, #60a5fa)", color:"white", padding:28, borderRadius:20, marginBottom:20, display:"flex", justifyContent:"space-between", gap:20, flexWrap:"wrap"}}>
              <div style={{maxWidth:600}}>
                <div style={{background:"rgba(255,255,255,0.2)", display:"inline-block", padding:"6px 12px", borderRadius:999, fontSize:12, fontWeight:700, marginBottom:12, color:"white"}}>👋 SELAMAT DATANG</div>
                <h1 style={{margin:0, fontSize:34, lineHeight:1.1, color:"white"}}>Semua Urusan Kampus,<br/>Dalam Satu Tempat.</h1>
                <p style={{opacity:0.9, lineHeight:1.6, color:"white"}}>Cek dosen, baca berita, cari lowongan karir, sampai daftar Tugas Akhir. Cepat, rapi, dan gampang dipakai.</p>
                <div style={{display:"flex", gap:10, flexWrap:"wrap"}}>
                  <button onClick={()=>{ setMenu("proposal"); setPesan("") }} style={{...BTN, background:"white", color:BLUE}}>Daftar Proposal →</button>
                  <button onClick={()=>{ setMenu("karir"); setPesan("") }} style={{...BTN, background:"rgba(255,255,255,0.15)", border:"1px solid rgba(255,255,255,0.4)", color:"white"}}>Lihat Karir 💼</button>
                </div>
              </div>
              <div style={{background:"white", color:DARK, borderRadius:16, padding:18, minWidth:230}}>
                <b style={{color:DARK}}>👥 Tim Pengembang</b>
                <p style={{margin:"10px 0 4px", color:DARK}}>🌸 Sinta Soleha</p>
                <p style={{margin:"4px 0", color:DARK}}>🌸 Asyifah Lurianty</p>
                <p style={{margin:"4px 0 0", color:DARK}}>🌸 Annida Rahma</p>
                <p style={{fontSize:12, color:GREY, marginTop:12, borderTop:"1px solid #e2e8f0", paddingTop:10}}>Tugas 4 • Pemrograman Web</p>
              </div>
            </div>
            <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))", gap:14}}>
              {[{e:"👨‍🏫", t:"Dosen", d:`${dosen.length} Dosen Aktif`, m:"dosen"}, {e:"📰", t:"Berita", d:`${berita.length} Berita Terbaru`, m:"berita"}, {e:"💼", t:"Karir", d:`${karir.length} Lowongan Tersedia`, m:"karir"}, {e:"🎓", t:"Yudisium", d:`${yudisium.length} Mahasiswa Lulus`, m:"yudisium"}].map(c=>(
                <div key={c.t} onClick={()=>{ setMenu(c.m); setPesan("") }} style={{...CARD, cursor:"pointer", textAlign:"center"}}>
                  <div style={{fontSize:34}}>{c.e}</div><h3 style={{margin:"8px 0 4px", color:DARK}}>{c.t}</h3><p style={{margin:0, color:GREY, fontSize:13}}>{c.d}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {menu==="dosen" && (
          <div>
            <h2 style={H2}>👨‍🏫 Daftar Dosen</h2>
            <p style={{color:GREY, marginTop:-4}}>Dosen pembimbing dan pengajar di KampusKu.</p>
            <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(250px, 1fr))", gap:14}}>
              {dosen.map(d=>(
                <div key={d.id} style={CARD}>
                  <div style={{fontSize:40, background:LIGHT, width:60, height:60, display:"grid", placeItems:"center", borderRadius:14}}>{d.foto}</div>
                  <h3 style={{margin:"12px 0 4px", color:DARK}}>{d.nama}</h3>
                  <p style={{margin:0, color:GREY, fontSize:13}}>NIP: {d.nip}</p>
                  <span style={{display:"inline-block", marginTop:10, background:LIGHT, color:BLUE, padding:"6px 10px", borderRadius:999, fontSize:12, fontWeight:700}}>{d.bidang}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {menu==="berita" && (
          <div>
            <h2 style={H2}>📰 Berita Kampus</h2>
            <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(280px, 1fr))", gap:14}}>
              {berita.map(b=>(
                <div key={b.id} style={CARD}>
                  <span style={{background:"#fef3c7", color:"#92400e", padding:"5px 10px", borderRadius:999, fontSize:11, fontWeight:700}}>{b.kategori}</span>
                  <h3 style={{margin:"12px 0 6px", lineHeight:1.3, color:DARK}}>{b.judul}</h3>
                  <p style={{fontSize:12, color:"#94a3b8", margin:"0 0 8px"}}>📅 {b.tanggal}</p>
                  <p style={{color:"#475569", lineHeight:1.6, margin:0}}>{b.isi}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {menu==="karir" && (
          <div>
            <h2 style={H2}>💼 Lowongan Karir</h2>
            <input placeholder="🔍 Cari posisi / perusahaan..." value={cari} onChange={e=>setCari(e.target.value)} style={{...INPUT, background:"white"}} />
            <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(280px, 1fr))", gap:14}}>
              {karirFilter.map(k=>(
                <div key={k.id} style={CARD}>
                  <div style={{display:"flex", justifyContent:"space-between"}}><b style={{fontSize:17, color:DARK}}>{k.posisi}</b><span style={{background:"#dcfce7", color:"#166534", padding:"5px 10px", borderRadius:999, fontSize:11, fontWeight:700}}>{k.tipe}</span></div>
                  <p style={{color:GREY, margin:"6px 0"}}>{k.perusahaan} • {k.lokasi}</p>
                  <p style={{fontWeight:800, color:BLUE, margin:0}}>{k.gaji}</p>
                </div>
              ))}
            </div>
            {karirFilter.length===0 && <div style={CARD}>Data tidak ditemukan 😢</div>}
          </div>
        )}

        {menu==="pedoman" && (
          <div>
            <h2 style={H2}>📖 Pedoman Tugas Akhir</h2>
            {pedoman.map(p=>(
              <div key={p.id} style={{...CARD, display:"flex", gap:14, alignItems:"center"}}>
                <div style={{fontSize:32, background:"#fef3c7", width:60, height:60, display:"grid", placeItems:"center", borderRadius:12, flexShrink:0}}>📄</div>
                <div style={{flex:1}}><b style={{color:DARK}}>{p.judul}</b><p style={{margin:"4px 0 0", color:GREY, fontSize:13}}>{p.deskripsi}</p></div>
                <span style={{background:LIGHT, color:BLUE, padding:"6px 10px", borderRadius:999, fontSize:12, fontWeight:700, whiteSpace:"nowrap"}}>{p.halaman}</span>
              </div>
            ))}
          </div>
        )}

        {(menu==="proposal"||menu==="sidang-akhir"||menu==="sidang-tutup") && (
          <div style={{maxWidth:560, margin:"auto"}}>
            <div style={CARD}>
              <div style={{fontSize:34}}>📝</div>
              <h2 style={{margin:"8px 0 4px", textTransform:"capitalize", color:DARK}}>Pendaftaran {menu.replace("-"," ")}</h2>
              <p style={{color:GREY, marginTop:0}}>Isi data dengan benar, admin akan memeriksa pendaftaranmu.</p>
              <label style={LABEL}>Nama Lengkap</label>
              <input placeholder="Contoh: Annida Rahma" value={form.nama} onChange={e=>setForm({...form, nama:e.target.value})} style={INPUT} />
              <label style={LABEL}>NIM</label>
              <input placeholder="Contoh: 230101001" value={form.nim} onChange={e=>setForm({...form, nim:e.target.value})} style={INPUT} />
              <label style={LABEL}>Judul Skripsi / Tugas Akhir</label>
              <input placeholder="Contoh: Sistem Informasi Pendaftaran Sidang Berbasis Web" value={form.judul} onChange={e=>setForm({...form, judul:e.target.value})} style={INPUT} />
              <button onClick={()=>kirim(menu)} style={{...BTN, width:"100%", padding:13}}>Kirim Pendaftaran 🚀</button>
              <p style={{fontSize:12, color:"#94a3b8", textAlign:"center", marginBottom:0}}>Data langsung masuk ke halaman Admin.</p>
            </div>
          </div>
        )}

        {menu==="yudisium" && (
          <div>
            <div style={{...CARD, background:"linear-gradient(135deg, #1e40af, #3b82f6)", color:"white"}}>
              <h2 style={{margin:"0 0 6px", color:"white"}}>🎓 Info Yudisium</h2>
              <p style={{margin:4, color:"white"}}>📅 <b>{yudisiumInfo.tanggal}</b> &nbsp; 📍 {yudisiumInfo.tempat}</p>
              <p style={{margin:4, opacity:0.9, color:"white"}}>📋 {yudisiumInfo.syarat}</p>
            </div>
            <h3 style={{color:DARK}}>Daftar Mahasiswa Lulus</h3>
            <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(240px, 1fr))", gap:14}}>
              {yudisium.map(y=>(
                <div key={y.id} style={CARD}><div style={{fontSize:28}}>🏅</div><b style={{color:DARK}}>{y.nama}</b><p style={{margin:"4px 0", color:GREY, fontSize:13}}>{y.nim} • {y.prodi}</p><div style={{display:"flex", justifyContent:"space-between"}}><span style={{fontWeight:800, color:DARK}}>IPK {y.ipk}</span>{badge(y.status)}</div></div>
              ))}
            </div>
          </div>
        )}

        {menu==="admin" && (
          <div style={CARD}>
            {!login ? (
              <div style={{maxWidth:380, margin:"20px auto", textAlign:"center"}}>
                <div style={{fontSize:44}}>🔐</div>
                <h2 style={{margin:"8px 0 4px", color:DARK}}>Login Admin</h2>
                <p style={{color:GREY, marginTop:0}}>Username: <b style={{color:DARK}}>admin</b> • Password: <b style={{color:DARK}}>admin123</b></p>
                <input placeholder="Username" value={user} onChange={e=>setUser(e.target.value)} style={INPUT} />
                <input type="password" placeholder="Password" value={pass} onChange={e=>setPass(e.target.value)} style={INPUT} />
                <button onClick={()=>{ if(user==="admin" && pass==="admin123") setLogin(true); else alert("Username / password salah!") }} style={{...BTN, width:"100%", padding:13}}>Masuk ke Dashboard →</button>
              </div>
            ) : (
              <div>
                <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:10}}>
                  <h2 style={{margin:0, color:DARK}}>📋 Dashboard Admin</h2>
                  <button onClick={()=>setLogin(false)} style={{...BTN_SOFT}}>Logout</button>
                </div>

                <h3 style={{marginTop:24, color:DARK}}>1. Daftar Pendaftar</h3>
                <div style={{overflowX:"auto", border:"1px solid #e2e8f0", borderRadius:12}}>
                <table style={{width:"100%", borderCollapse:"collapse", fontSize:13, color:DARK, background:"white"}}>
                  <thead><tr style={{background:LIGHT}}><th style={TH}>Nama</th><th style={TH}>Jenis</th><th style={TH}>Judul</th><th style={TH}>Status</th><th style={{...TH, textAlign:"center"}}>Aksi</th></tr></thead>
                  <tbody>
                    {daftar.length===0 && <tr><td colSpan="5" style={{padding:14, textAlign:"center", color:"#94a3b8"}}>Belum ada pendaftar. Daftar dulu di menu Proposal.</td></tr>}
                    {daftar.map(d=>(
                      <tr key={d.id} style={{borderTop:"1px solid #f1f5f9"}}><td style={TD}><b>{d.nama}</b><br/><span style={{color:"#94a3b8"}}>{d.nim}</span></td><td style={TD}>{d.jenis}</td><td style={TD}>{d.judul}</td>
                      <td style={TD}><select value={d.status} onChange={async e=>{ await fetch(`http://localhost:5000/api/pendaftaran/${d.id}`, {method:"PUT", headers:{"Content-Type":"application/json"}, body: JSON.stringify({status:e.target.value})}); loadAll() }} style={{padding:"7px 10px", borderRadius:8, border:"1px solid #e2e8f0", color:DARK, background:"white"}}><option>Menunggu</option><option>Disetujui</option><option>Ditolak</option></select></td>
                      <td style={{...TD, textAlign:"center"}}><button onClick={async()=>{ if(confirm("Hapus pendaftar ini?")){ await fetch(`http://localhost:5000/api/pendaftaran/${d.id}`, {method:"DELETE"}); loadAll() } }} style={BTN_RED}>🗑 Hapus</button></td></tr>
                    ))}
                  </tbody>
                </table>
                </div>

                <h3 style={{marginTop:28, color:DARK}}>2. Kelola Berita</h3>
                <div style={{background:"#f8fafc", padding:16, borderRadius:12, marginBottom:14}}>
                  <label style={LABEL}>Judul Berita</label>
                  <input placeholder="Contoh: Seminar Nasional Teknologi & AI" value={formBerita.judul} onChange={e=>setFormBerita({...formBerita, judul:e.target.value})} style={INPUT} />
                  <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:10}}>
                    <div><label style={LABEL}>Tanggal</label><input placeholder="Contoh: 15 Feb 2026" value={formBerita.tanggal} onChange={e=>setFormBerita({...formBerita, tanggal:e.target.value})} style={INPUT} /></div>
                    <div><label style={LABEL}>Kategori</label><select value={formBerita.kategori} onChange={e=>setFormBerita({...formBerita, kategori:e.target.value})} style={{...INPUT, background:"white"}}><option>Pengumuman</option><option>Acara</option><option>Prestasi</option></select></div>
                  </div>
                  <label style={LABEL}>Isi Berita</label>
                  <input placeholder="Tulis isi beritanya..." value={formBerita.isi} onChange={e=>setFormBerita({...formBerita, isi:e.target.value})} style={INPUT} />
                  <div style={{display:"flex", gap:8}}>
                    <button onClick={async()=>{ const url = editBeritaId ? `http://localhost:5000/api/berita/${editBeritaId}` : "http://localhost:5000/api/berita"; await fetch(url, {method: editBeritaId?"PUT":"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify(formBerita)}); setFormBerita({judul:"", tanggal:"", isi:"", kategori:"Pengumuman"}); setEditBeritaId(null); loadAll() }} style={{...BTN, background: editBeritaId ? "#f59e0b" : BLUE, color: editBeritaId ? DARK : "white"}}>{editBeritaId ? "💾 Update Berita" : "➕ Tambah Berita"}</button>
                    {editBeritaId && <button onClick={()=>{ setFormBerita({judul:"", tanggal:"", isi:"", kategori:"Pengumuman"}); setEditBeritaId(null) }} style={BTN_SOFT}>Batal</button>}
                  </div>
                </div>
                <div style={{overflowX:"auto", border:"1px solid #e2e8f0", borderRadius:12}}>
                  <table style={{width:"100%", borderCollapse:"collapse", fontSize:13, color:DARK, background:"white"}}>
                    <thead><tr style={{background:LIGHT}}><th style={TH}>Judul</th><th style={TH}>Tanggal</th><th style={TH}>Kategori</th><th style={{...TH, textAlign:"center"}}>Aksi</th></tr></thead>
                    <tbody>
                      {berita.length===0 && <tr><td colSpan="4" style={{padding:14, textAlign:"center", color:"#94a3b8"}}>Belum ada berita</td></tr>}
                      {berita.map(b=>(
                        <tr key={b.id} style={{borderTop:"1px solid #f1f5f9"}}><td style={TD}><b>{b.judul}</b><br/><span style={{color:GREY, fontSize:12}}>{b.isi}</span></td><td style={TD}>{b.tanggal}</td><td style={TD}><span style={{background:"#fef3c7", color:"#92400e", padding:"4px 8px", borderRadius:999, fontSize:11, fontWeight:700}}>{b.kategori}</span></td>
                        <td style={{...TD, textAlign:"center", whiteSpace:"nowrap"}}><button onClick={()=>{ setFormBerita(b); setEditBeritaId(b.id) }} style={{...BTN_SOFT, padding:"7px 10px", marginRight:6}}>✏️ Edit</button><button onClick={async()=>{ if(confirm("Hapus berita ini?")){ await fetch(`http://localhost:5000/api/berita/${b.id}`, {method:"DELETE"}); loadAll() } }} style={BTN_RED}>🗑 Hapus</button></td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h3 style={{marginTop:30, color:DARK}}>3. Kelola Karir</h3>
                <div style={{background:"#f8fafc", padding:16, borderRadius:12, marginBottom:14}}>
                  <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:10}}>
                    <div><label style={LABEL}>Posisi</label><input placeholder="Contoh: Web Developer" value={formKarir.posisi} onChange={e=>setFormKarir({...formKarir, posisi:e.target.value})} style={INPUT} /></div>
                    <div><label style={LABEL}>Perusahaan</label><input placeholder="Contoh: PT Teknologi Nusantara" value={formKarir.perusahaan} onChange={e=>setFormKarir({...formKarir, perusahaan:e.target.value})} style={INPUT} /></div>
                    <div><label style={LABEL}>Lokasi</label><input placeholder="Contoh: Jakarta" value={formKarir.lokasi} onChange={e=>setFormKarir({...formKarir, lokasi:e.target.value})} style={INPUT} /></div>
                    <div><label style={LABEL}>Gaji</label><input placeholder="Contoh: Rp 7 - 10 Jt" value={formKarir.gaji} onChange={e=>setFormKarir({...formKarir, gaji:e.target.value})} style={INPUT} /></div>
                  </div>
                  <label style={LABEL}>Tipe</label>
                  <select value={formKarir.tipe} onChange={e=>setFormKarir({...formKarir, tipe:e.target.value})} style={{...INPUT, background:"white"}}><option>Full Time</option><option>Remote</option><option>Hybrid</option><option>Magang</option></select>
                  <div style={{display:"flex", gap:8}}>
                    <button onClick={async()=>{ const url = editKarirId ? `http://localhost:5000/api/karir/${editKarirId}` : "http://localhost:5000/api/karir"; await fetch(url, {method: editKarirId?"PUT":"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify(formKarir)}); setFormKarir({posisi:"", perusahaan:"", lokasi:"", gaji:"", tipe:"Full Time"}); setEditKarirId(null); loadAll() }} style={{...BTN, background: editKarirId ? "#f59e0b" : BLUE, color: editKarirId ? DARK : "white"}}>{editKarirId ? "💾 Update Karir" : "➕ Tambah Karir"}</button>
                    {editKarirId && <button onClick={()=>{ setFormKarir({posisi:"", perusahaan:"", lokasi:"", gaji:"", tipe:"Full Time"}); setEditKarirId(null) }} style={BTN_SOFT}>Batal</button>}
                  </div>
                </div>
                <div style={{overflowX:"auto", border:"1px solid #e2e8f0", borderRadius:12}}>
                  <table style={{width:"100%", borderCollapse:"collapse", fontSize:13, color:DARK, background:"white"}}>
                    <thead><tr style={{background:LIGHT}}><th style={TH}>Posisi</th><th style={TH}>Perusahaan</th><th style={TH}>Lokasi</th><th style={TH}>Gaji</th><th style={{...TH, textAlign:"center"}}>Aksi</th></tr></thead>
                    <tbody>
                      {karir.length===0 && <tr><td colSpan="5" style={{padding:14, textAlign:"center", color:"#94a3b8"}}>Belum ada lowongan karir</td></tr>}
                      {karir.map(k=>(
                        <tr key={k.id} style={{borderTop:"1px solid #f1f5f9"}}><td style={TD}><b>{k.posisi}</b><br/><span style={{background:"#dcfce7", color:"#166534", padding:"3px 8px", borderRadius:999, fontSize:11, fontWeight:700}}>{k.tipe}</span></td><td style={TD}>{k.perusahaan}</td><td style={TD}>{k.lokasi}</td><td style={{...TD, fontWeight:700, color:BLUE}}>{k.gaji}</td>
                        <td style={{...TD, textAlign:"center", whiteSpace:"nowrap"}}><button onClick={()=>{ setFormKarir(k); setEditKarirId(k.id) }} style={{...BTN_SOFT, padding:"7px 10px", marginRight:6}}>✏️ Edit</button><button onClick={async()=>{ if(confirm("Hapus lowongan ini?")){ await fetch(`http://localhost:5000/api/karir/${k.id}`, {method:"DELETE"}); loadAll() } }} style={BTN_RED}>🗑 Hapus</button></td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h3 style={{marginTop:28, color:DARK}}>4. Ubah Info Yudisium</h3>
                <div style={{background:"#f8fafc", padding:16, borderRadius:12}}>
                  <label style={LABEL}>Tanggal Yudisium</label><input value={yudisiumInfo.tanggal||""} onChange={e=>setYudisiumInfo({...yudisiumInfo, tanggal:e.target.value})} style={INPUT} />
                  <label style={LABEL}>Tempat</label><input value={yudisiumInfo.tempat||""} onChange={e=>setYudisiumInfo({...yudisiumInfo, tempat:e.target.value})} style={INPUT} />
                  <label style={LABEL}>Syarat</label><input value={yudisiumInfo.syarat||""} onChange={e=>setYudisiumInfo({...yudisiumInfo, syarat:e.target.value})} style={INPUT} />
                  <button onClick={async()=>{ await fetch("http://localhost:5000/api/yudisium-info", {method:"PUT", headers:{"Content-Type":"application/json"}, body: JSON.stringify(yudisiumInfo)}); alert("Info Yudisium berhasil diubah!") }} style={{...BTN, background:"#16a34a"}}>Simpan Info Yudisium ✅</button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      <p style={{textAlign:"center", color:"#94a3b8", fontSize:13, padding:"0 0 24px"}}>© 2026 KampusKu • Sinta Soleha - Asyifah Lurianty - Annida Rahma</p>
    </div>
  )
}