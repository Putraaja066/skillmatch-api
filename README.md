# Skillmatch API

REST API untuk lowongan kerja, pelamar, dan lamaran. Dibangun dengan Node.js ESM, Express, dan PostgreSQL (`pg`).

## Instalasi dan menjalankan

Persyaratan: Node.js 20+ dan PostgreSQL.

```bash
cd skillmatch-api
npm install
```

Salin `.env.example` menjadi `.env` (PowerShell: `Copy-Item .env.example .env`) lalu isi `DATABASE_URL`. Jalankan schema dan seed secara berurutan menggunakan koneksi PostgreSQL yang sama. Contoh PowerShell:

```powershell
$env:DATABASE_URL = "postgresql://USER:PASSWORD@localhost:5432/skillmatch"
psql $env:DATABASE_URL -f .\database\schema.sql
psql $env:DATABASE_URL -f .\database\seed.sql
```

Jalankan server pengembangan atau server biasa:

```bash
npm run dev
# atau
npm start
```

Server berjalan pada `http://localhost:3000` secara default. `GET /api/health` menguji koneksi PostgreSQL.

## Environment

| Variabel | Wajib | Default/contoh | Keterangan |
|---|---|---|---|
| `DATABASE_URL` | Ya | `postgresql://localhost:5432/skillmatch` | Connection string PostgreSQL. |
| `DB_SSL` | Tidak | `false` | Gunakan `true` untuk mengaktifkan SSL pada koneksi database. |
| `CORS_ORIGIN` | Tidak | `http://localhost:5173` | Origin frontend yang diizinkan. |
| `PORT` | Tidak | `3000` | Port HTTP server. |

Semua respons menggunakan format `{ "success": boolean, "data": ..., "message": "..." }`. Kesalahan validasi mengembalikan 400, data yang tidak ditemukan 404, duplikasi 409, dan kegagalan internal 500. Endpoint API dibatasi hingga 100 permintaan per 15 menit per alamat IP.

## Endpoint

Field lowongan: `title`, `company`, `type`, `salary_min`, `salary_max`, `description`, dan `skills`. Gaji menggunakan angka rupiah penuh. `skills` adalah array objek `{ "skill_name": string, "required_percent": number }`. Pada `PUT`, field lowongan utama wajib disertakan dan daftar `skills` diganti seluruhnya; jika tidak disertakan, nilainya menjadi kosong. Pada `POST`, field gaji, deskripsi, dan skills boleh tidak disertakan.

| Method dan path | Tujuan | Request / contoh |
|---|---|---|
| `GET /api/health` | Cek server dan database. | Tanpa body. |
| `GET /api/jobs?search=designer&type=Remote&page=1&limit=10` | Cari lowongan dengan pagination dan skills. | Query opsional: `search`, `type`, `page` (default 1), `limit` (default 10, maksimum 100). |
| `GET /api/jobs/:id` | Ambil detail lowongan beserta skills. | `GET /api/jobs/1` |
| `POST /api/jobs` | Buat lowongan beserta skills. | `{"title":"UX Designer","company":"Studio","type":"Remote","salary_min":6000000,"salary_max":8000000,"description":"Desain produk","skills":[{"skill_name":"Figma","required_percent":90}]}` |
| `PUT /api/jobs/:id` | Ganti data lowongan dan skills. | `PUT /api/jobs/1` dengan body seperti contoh `POST`. |
| `DELETE /api/jobs/:id` | Hapus lowongan (lamaran dan skills terkait mengikuti cascade database). | `DELETE /api/jobs/1` |
| `POST /api/applicants` | Daftarkan pelamar. Email duplikat menghasilkan 409. | `{"name":"Ayu","email":"ayu@example.com","main_field":"UI/UX Design"}` |
| `GET /api/applicants/:id` | Ambil data pelamar. | `GET /api/applicants/1` |
| `POST /api/applications` | Buat lamaran; lamaran duplikat menghasilkan 409. | `{"job_id":1,"applicant_id":1}` |
| `GET /api/applications?applicant_id=1` | Daftar lamaran pelamar beserta data lowongan dan skills. | Query `applicant_id` wajib. |
| `PATCH /api/applications/:id` | Ubah status lamaran. | `{"status":"reviewed"}` (`pending`, `reviewed`, `accepted`, `rejected`). |
| `DELETE /api/applications/:id` | Hapus lamaran. | `DELETE /api/applications/1` |

### Contoh response

Respons `GET /api/jobs?page=1&limit=10`:

```json
{
  "success": true,
  "data": {
    "jobs": [
      {
        "id": 1,
        "title": "UI/UX Designer",
        "company": "Creative Studio",
        "type": "Remote",
        "salary_min": 6000000,
        "salary_max": 8000000,
        "description": null,
        "created_at": "2026-12-17T08:00:00.000Z",
        "skills": [
          {
            "id": 1,
            "skill_name": "Figma",
            "required_percent": 100
          }
        ]
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 1,
      "total_pages": 1
    }
  },
  "message": "Daftar lowongan berhasil diambil."
}
```

Respons error duplikat:

```json
{
  "success": false,
  "data": null,
  "message": "Email sudah terdaftar."
}
```

Semua endpoint resource mengembalikan object atau array resource pada `data`; operasi hapus mengembalikan `data: null`.
