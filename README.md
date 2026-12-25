<div align="center">

<img src="public/logo.png" alt="Grootin Logo" width="160" />

# 🎵 Grootin – Music Release Submission

### A modern music distribution release submission platform.

![React](https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-Build_Tool-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

<img src="https://readme-typing-svg.demolab.com?font=Poppins&weight=500&size=20&pause=1000&color=FF642D&center=true&vCenter=true&width=600&lines=Submit+your+music+releases;Upload+your+cover+artwork;Manage+your+tracks;Distribute+music+across+platforms" alt="Animated introduction" />

</div>

---

## 📌 About the Project

Grootin is a music release submission interface developed as part of a Full-Stack Developer take-home assignment for Grootin Music Entertainment.

The application allows artists to create music releases, upload cover artwork, manage tracks, select digital streaming platforms, and view their submitted releases through a clean and responsive interface.

## ✨ Features

- **Release Information:** Add release title, primary artist, genre, release type, and release date.
- **Artwork Upload:** Upload JPG or PNG cover artwork with dimension validation and live preview.
- **Track Management:** Add and remove tracks based on Single or EP release type.
- **ISRC Validation:** Validate optional ISRC codes using the required format.
- **Explicit Content:** Specify whether individual tracks contain explicit content.
- **Platform Selection:** Select Spotify, Apple Music, JioSaavn, YouTube Music, and Amazon Music.
- **Select All:** Select or deselect all distribution platforms at once.
- **Form Validation:** Display field-level error messages and prevent invalid submissions.
- **Auto Save:** Preserve form progress using browser localStorage.
- **My Releases:** View submitted releases with artwork thumbnails and submission status.
- **Responsive UI:** Optimized for desktop and mobile devices.

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic |
| Vite | Development and build tool |
| Tailwind CSS | Styling and responsive design |
| Lucide React | Icons |
| LocalStorage | Browser-side data persistence |

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd grootin
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the application at:

```text
http://localhost:5173
```

### 5. Build for production

```bash
npm run build
```

## ✅ Validation Rules

| Field | Validation |
|---|---|
| Release Title | Required |
| Primary Artist | Required |
| Genre | Required |
| Release Date | Minimum 7 days from today |
| Cover Artwork | JPG/PNG, square, minimum 3000 × 3000 px |
| Single | Exactly 1 track |
| EP | 2–6 tracks |
| Track Title | Required |
| Explicit Content | Yes/No |
| ISRC | Optional, 12-character format |
| Music Platforms | At least one platform required |

## 💾 Data Persistence

The application uses browser localStorage to preserve information:

- `grootin_form` – Stores unfinished form data.
- `grootin_releases` – Stores submitted release information and artwork thumbnails.

**Note:** This implementation currently uses browser-side storage. Data is not synchronized between devices or users.

## 🚀 Future Enhancements

- Backend API integration.
- MongoDB database integration.
- Artist authentication and account management.
- Cloud-based artwork storage.
- Release editing and management.
- Automated testing.

## 👨‍💻 Author

**Yashraj Saini**

Developed as part of the Grootin Full-Stack Developer Take-Home Assignment.

---

<div align="center">

### Made with ❤️ and React

</div>