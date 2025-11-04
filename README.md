# 🍴 Fastor React PWA Assignment

This project is a **Progressive Web Application (PWA)** built using **React.js**.  
It demonstrates authentication simulation, API integration, image manipulation using the **HTML Canvas API**, and PWA features like offline capability.

---

## 🚀 Features

### 🔐 Authentication Flow
- **Login Screen:**  
  - Enter a mobile number (10 digits validation).  
  - Optional country code dropdown.  
  - On valid number → navigates to OTP screen.

- **OTP Screen:**  
  - Accepts a 6-digit OTP (`123456` hardcoded).  
  - On correct OTP → sets `isAuthenticated = true` in `localStorage` and navigates to `/list`.

---

### 🍽️ Restaurant Module
- **Restaurant List Page:**  
  - Displays 10 mock restaurants (from `src/api/mockData.js`).  
  - Each card shows name, cuisine, rating, and image.  
  - Clicking a card navigates to a detail page.

- **Restaurant Detail Page:**  
  - Displays restaurant image using **HTML Canvas**.  
  - Superimposes the **Fastor logo** (`/public/fastor-logo.svg`).  
  - Drag the logo anywhere on the image.  
  - Adjust logo size using a slider.  
  - **Share or Download** the composited image.

---

## 🧩 Tech Stack

| Technology | Purpose |
|-------------|----------|
| **React.js (Vite)** | Frontend Framework |
| **React Router DOM** | Navigation & Routing |
| **Tailwind CSS** | Styling & Responsiveness |
| **Canvas API** | Image drawing & manipulation |
| **LocalStorage** | Simulated authentication persistence |

---

## 📁 Folder Structure

fastor-app
├── /public
│ ├── fastor-logo.svg # Logo displayed on restaurant images
│ └── /images # Local restaurant images
│ ├── restaurant-01.jpg
│ ├── restaurant-02.jpg
│ └── ...restaurant-10.jpg
│
├── /src
│ ├── /api
│ │ ├── apiService.js # Mock fetch functions
│ │ └── mockData.js # Local restaurant data
│ │
│ ├── /components
│ │ ├── Header.jsx # Page header (optional)
│ │ ├── InputField.jsx # Reusable input component
│ │ ├── RestaurantCard.jsx # Card for restaurant list
│ │
│ ├── /pages
│ │ ├── Login.jsx # Mobile number input
│ │ ├── Otp.jsx # OTP verification (123456)
│ │ ├── RestaurantList.jsx # Shows restaurant cards
│ │ ├── RestaurantDetail.jsx # Canvas + logo overlay + share/download
│ │
│ ├── App.jsx # Main routing logic
│ ├── main.jsx # React entry point
│ └── index.css # Tailwind imports and global styles
│
├── package.json
├── tailwind.config.js
└── README.md


---

## ⚙️ Installation & Setup

### 1️⃣ Clone this repository
```bash
git clone https://github.com/GADDAMEEDIMANOJKUMAR/Foster-React-Assignment.git
cd fastor-react-pwa

2️⃣ Install dependencies
npm install

3️⃣ Run the app in development mode
npm run dev