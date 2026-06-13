# OrangeHRM Automation Testing - Cypress POM & Intercept

## 📌 Deskripsi Project

Project ini dibuat untuk melakukan automation testing pada website OrangeHRM Demo menggunakan:

* Cypress
* JavaScript
* Page Object Model (POM)
* Cypress Intercept

Website yang digunakan:

https://opensource-demo.orangehrmlive.com/

---

## 🛠 Tools & Framework

* Cypress
* JavaScript
* Node.js
* Visual Studio Code
* GitHub

---

## 📂 Struktur Project

```text
cypress
│
├── e2e
│   ├── login.cy.js
│   ├── directory.cy.js
│   └── recruitment.cy.js
│
├── pages
│   ├── LoginPage.js
│   ├── DirectoryPage.js
│   └── RecruitmentPage.js
│
├── fixtures
│
└── support

cypress.config.js
package.json
README.md
```

---

# ✅ Feature Login

### TC01 - Login dengan Credential Valid

* Input username valid
* Input password valid
* Verifikasi berhasil login ke Dashboard

### TC02 - Username Kosong

* Input password saja
* Verifikasi pesan Required

### TC03 - Password Kosong

* Input username saja
* Verifikasi pesan Required

### TC04 - Username Salah

* Input username tidak valid
* Verifikasi login gagal

### TC05 - Password Salah

* Input password tidak valid
* Verifikasi login gagal

### TC06 - Username dan Password Salah

* Input username dan password tidak valid
* Verifikasi login gagal

### TC07 - Logout

* Login berhasil
* Klik Logout
* Verifikasi kembali ke halaman Login

### TC08 - Refresh Setelah Login

* Login berhasil
* Refresh halaman
* Verifikasi tetap berada di Dashboard

---

# ✅ Feature Directory

### TC01 - Open Directory Menu

* Membuka menu Directory
* Verifikasi halaman tampil

### TC02 - Search Employee Valid

* Cari employee valid
* Verifikasi data ditemukan

### TC03 - Search Employee Invalid

* Cari employee tidak valid
* Verifikasi No Records Found

### TC04 - Reset Search

* Klik tombol Reset
* Verifikasi field kembali kosong

### TC05 - Search by Job Title

* Filter berdasarkan Job Title
* Verifikasi data sesuai

### TC06 - Search by Location

* Filter berdasarkan Location
* Verifikasi data sesuai

### TC07 - Multiple Filter Search

* Kombinasi Employee dan Location
* Verifikasi hasil pencarian

### TC08 - Verify Directory API

* Menggunakan Cypress Intercept
* Verifikasi response API berhasil

---

# ✅ Feature Recruitment

### TC01 - Open Recruitment Menu

* Membuka menu Recruitment
* Verifikasi halaman tampil

### TC02 - Search Candidate

* Cari kandidat valid
* Verifikasi data ditemukan

### TC03 - Search Invalid Candidate

* Cari kandidat tidak valid
* Verifikasi No Records Found

### TC04 - Filter Vacancy

* Filter berdasarkan Vacancy
* Verifikasi data sesuai

### TC05 - Filter Hiring Manager

* Filter berdasarkan Hiring Manager
* Verifikasi data sesuai

### TC06 - Filter Status

* Filter berdasarkan Status
* Verifikasi data sesuai

### TC07 - Reset Filter

* Klik tombol Reset
* Verifikasi field kembali kosong

### TC08 - Verify Recruitment API

* Menggunakan Cypress Intercept
* Verifikasi response API berhasil

---

# 🔍 Implementasi Cypress Intercept

Contoh pada Login:

```javascript
cy.intercept('POST', '**/auth/validate').as('loginRequest')

cy.get('button[type="submit"]').click()

cy.wait('@loginRequest')
```

Contoh pada Directory:

```javascript
cy.intercept('GET', '**/directory/**').as('directoryAPI')

cy.wait('@directoryAPI')
```

Contoh pada Recruitment:

```javascript
cy.intercept('GET', '**/recruitment/**').as('recruitmentAPI')

cy.wait('@recruitmentAPI')
```

---

# ▶️ Cara Menjalankan Project

## Install Dependency

```bash
npm install
```

## Menjalankan Cypress GUI

```bash
npx cypress open
```

## Menjalankan Semua Test

```bash
npx cypress run
```

---

# 📊 Hasil Pengujian

Total Feature:

* Login
* Directory
* Recruitment

Total Test Case:

* Login : 8 Test Case
* Directory : 8 Test Case
* Recruitment : 8 Test Case

Total Keseluruhan:

* 24 Test Case

---

# 👨‍💻 Author

Nama: Dimas Hakim

Project: OrangeHRM Automation Testing Using Cypress POM & Intercept
