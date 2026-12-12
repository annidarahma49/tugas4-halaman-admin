import express from "express"
import cors from "cors"
const app = express()
app.use(cors())
app.use(express.json())
app.use((req,res,next)=> setTimeout(next, 1000))

let dosen = [
  { id: 1, nama: "Farzan Irham Argani", nip: "198001011234", bidang: "Informatika", foto: "👨‍🏫" },
  { id: 2, nama: "Yuliana", nip: "198502021234", bidang: "Sistem Informasi", foto: "👩‍🏫" },
  { id: 3, nama: "Dhafin Arbani", nip: "197803031234", bidang: "Data Science", foto: "👨‍🏫" },
  { id: 4, nama: "Lusia Girek", nip: "199001041234", bidang: "Desain UI/UX", foto: "👩‍🏫" }
]
let berita = [
  { id: 1, judul: "Penerimaan Mahasiswa Baru 2026 Dibuka", tanggal: "10 Jan 2026", isi: "Pendaftaran gelombang pertama sudah dibuka.", kategori: "Pengumuman" },
  { id: 2, judul: "Seminar Nasional Teknologi & AI", tanggal: "15 Feb 2026", isi: "Hadirkan pembicara dari industri teknologi.", kategori: "Acara" },
  { id: 3, judul: "Mahasiswa Raih Juara Lomba Web Nasional", tanggal: "20 Feb 2026", isi: "Tim KampusKu berhasil meraih juara 1.", kategori: "Prestasi" }
]
let karir = [
  { id: 1, posisi: "Web Developer", perusahaan: "PT Teknologi Nusantara", lokasi: "Jakarta", gaji: "Rp 7 - 10 Jt", tipe: "Full Time" },
  { id: 2, posisi: "Data Analyst", perusahaan: "PT Data Jaya", lokasi: "Surabaya", gaji: "Rp 6 - 9 Jt", tipe: "Full Time" },
  { id: 3, posisi: "UI Designer", perusahaan: "PT Kreatif Indonesia", lokasi: "Bandung", gaji: "Rp 5 - 8 Jt", tipe: "Remote" }
]
let pedoman = [
  { id: 1, judul: "Pedoman Skripsi 2026", deskripsi: "Panduan lengkap penulisan skripsi.", file: "pedoman-skripsi.pdf", halaman: "120 Halaman" },
  { id: 2, judul: "Pedoman PKL / Magang", deskripsi: "Aturan, format laporan, dan penilaian PKL.", file: "pedoman-pkl.pdf", halaman: "45 Halaman" },
  { id: 3, judul: "Pedoman Akademik", deskripsi: "Kalender akademik, SKS, nilai, dan aturan kampus.", file: "pedoman-akademik.pdf", halaman: "80 Halaman" }
]
let yudisiumInfo = { tanggal: "20 Desember 2026", tempat: "Aula KampusKu", syarat: "Sudah lulus sidang tutup, bawa KTM, pakaian hitam putih" }
let yudisium = [
  { id: 1, nama: "Sri Sulfa", nim: "230101001", prodi: "Informatika", status: "Lulus", ipk: "3.85" },
  { id: 2, nama: "Muhammad Ibrahim", nim: "230101002", prodi: "Sistem Informasi", status: "Lulus", ipk: "3.72" },
  { id: 3, nama: "Muhammad Habib", nim: "230101003", prodi: "Informatika", status: "Lulus", ipk: "3.90" },
  { id: 4, nama: "Delima", nim: "230101004", prodi: "Sistem Informasi", status: "Lulus", ipk: "3.78" }
]

let pendaftaran = []
let nextId = 1

app.get("/api/dosen", (req,res)=> res.json(dosen))
app.get("/api/berita", (req,res)=> res.json(berita))
app.get("/api/karir", (req,res)=> res.json(karir))
app.get("/api/pedoman", (req,res)=> res.json(pedoman))
app.get("/api/yudisium", (req,res)=> res.json(yudisium))
app.get("/api/yudisium-info", (req,res)=> res.json(yudisiumInfo))
app.get("/api/pendaftaran", (req,res)=> res.json(pendaftaran))

app.post("/api/pendaftaran/proposal", (req,res)=> {
  const data = { id: nextId++, jenis: "Proposal", status: "Menunggu", ...req.body }
  pendaftaran.push(data); res.json({ message: "Pendaftaran Proposal berhasil!" })
})
app.post("/api/pendaftaran/sidang-akhir", (req,res)=> {
  const data = { id: nextId++, jenis: "Sidang Akhir", status: "Menunggu", ...req.body }
  pendaftaran.push(data); res.json({ message: "Pendaftaran Sidang Akhir berhasil!" })
})
app.post("/api/pendaftaran/sidang-tutup", (req,res)=> {
  const data = { id: nextId++, jenis: "Sidang Tutup", status: "Menunggu", ...req.body }
  pendaftaran.push(data); res.json({ message: "Pendaftaran Sidang Tutup berhasil!" })
})
app.put("/api/pendaftaran/:id", (req,res)=> {
  const item = pendaftaran.find(p=> p.id == req.params.id)
  if(item) item.status = req.body.status
  res.json(item)
})
app.delete("/api/pendaftaran/:id", (req,res)=> {
  pendaftaran = pendaftaran.filter(p=> p.id != req.params.id)
  res.json({ message: "Dihapus" })
})

app.post("/api/berita", (req,res)=> { const b={id:Date.now(), ...req.body}; berita.push(b); res.json(b) })
app.put("/api/berita/:id", (req,res)=> { berita = berita.map(b=> b.id==req.params.id ? {...b, ...req.body} : b); res.json({message:"Berita diupdate"}) })
app.delete("/api/berita/:id", (req,res)=> { berita = berita.filter(b=> b.id!=req.params.id); res.json({message:"Berita dihapus"}) })

app.post("/api/karir", (req,res)=> { const k={id:Date.now(), ...req.body}; karir.push(k); res.json(k) })
app.put("/api/karir/:id", (req,res)=> { karir = karir.map(k=> k.id==req.params.id ? {...k, ...req.body} : k); res.json({message:"Karir diupdate"}) })
app.delete("/api/karir/:id", (req,res)=> { karir = karir.filter(k=> k.id!=req.params.id); res.json({message:"Karir dihapus"}) })

app.put("/api/yudisium-info", (req,res)=> { yudisiumInfo = {...yudisiumInfo, ...req.body}; res.json(yudisiumInfo) })

app.listen(5000, ()=> console.log("Backend jalan di port 5000"))