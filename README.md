# Kavya Fragrances | Premium Perfume & Air Freshener Store

Kavya Fragrances is a premier full-stack luxury fragrance boutique application. It blends 15+ years of traditional aromatic wisdom with modern craftsmanship and **cutting-edge AI technology**. Based in Mumbai and Palghar, Kavya Fragrances specializes in premium apparel perfumes and home air fresheners designed for long-lasting elegance and regional climate resilience.

---

## 🚀 Key Features

- **AI Scent Expert**: An interactive AI-driven sommelier that provides personalized fragrance recommendations.
- **Advanced SEO Suite**: Fully optimized for search engines with dynamic meta tags, Open Graph support, and JSON-LD structured data.
- **Premium UX/UI**: A "Luxury Boutique" aesthetic featuring smooth animations, gold-themed design, and responsive layouts.
- **Smart Scent Library**: Detailed product catalog with "Scent Pyramid" (Top, Heart, and Base notes) education.
- **Automated Lead Management**: Integrated contact system with instant owner notifications and user auto-replies via Nodemailer.

---

## 🤖 AI Integration (Scent Expert)

The application features a specialized **AI Scent Consultant** powered by the **Groq Llama 3.1 8B** model. 

- **Personalized Recommendations**: Analyzes user queries (e.g., "I need a woody scent for a Mumbai summer wedding") to suggest the perfect match from the Kavya catalog.
- **Context-Aware**: The AI is "trained" on the specific product catalog, including notes, vibes, and ideal occasions for every perfume and air freshener.
- **Climate-Specific Logic**: Specifically programmed to consider Mumbai's humid climate when recommending long-lasting scents.
- **Tech Stack**: Uses `groq-sdk` on the Node.js backend to provide near-instantaneous, high-quality responses.

---

## 🔍 SEO & Digital Presence Strategy

Kavya Fragrances implements a comprehensive SEO strategy using `react-helmet-async` and semantic HTML to ensure high visibility in search results.

### 1. Dynamic Meta Management
Every page (Home, Perfumes, Air Fresheners, Contact) features unique:
- **Titles & Descriptions**: Targeted keywords like "Premium Perfume Store in Mumbai," "Long-lasting Air Fresheners," and "IFRA-certified fragrances."
- **Canonical Tags**: Prevents duplicate content issues and consolidates link equity.

### 2. Social Media Optimization (Open Graph)
- **OG Tags**: Custom `og:title`, `og:description`, and `og:image` tags for rich link previews on WhatsApp, Facebook, and LinkedIn.
- **Visual Branding**: Shared links automatically display high-quality banner images.

### 3. JSON-LD Structured Data (Schema.org)
- **PerfumeStore Schema**: Helps Google understand the business location (Mumbai/Palghar), geo-coordinates, and contact details.
- **ItemList Schema**: Enhances the display of product collections (Air Fresheners) in search results.
- **FAQ Schema**: Structured data for the FAQ section to earn "rich snippets" in Google Search.

---

## 📁 Project Structure

```text
Kavya Fragrances/
├── Kavya Fragrance/          # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/       # Reusable UI (Header, Footer)
│   │   ├── pages/            # Page-level components (Home, SEO-ready)
│   │   ├── assets/           # High-resolution product & banner images
│   │   └── App.jsx           # Routing & Global State
├── kavya-backend/            # Backend (Node.js + Express)
│   ├── server.js             # API routes (AI, Contact, Nodemailer)
│   └── .env                  # Secrets (API Keys, Email SMTP)
└── README.md                 # Project Documentation
```

---

## 🛠️ Tech Stack Summary

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite, React Router 7, React Helmet Async |
| **Backend** | Node.js, Express.js, Groq SDK (AI), Nodemailer |
| **Database/AI** | Llama 3.1 8B (via Groq Cloud) |
| **Design** | Vanilla CSS3, Custom Keyframe Animations, Glassmorphism |
| **SEO** | JSON-LD, Open Graph, Semantic HTML5 |

---

## ⚙️ Setup & Installation

### Prerequisites
- **Node.js** (v18+)
- **NPM** or **Yarn**
- **Groq API Key** (Get it from [Groq Cloud](https://console.groq.com/))

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd "Kavya Fragrances"
   ```

2. **Backend Configuration**:
   ```bash
   cd kavya-backend
   npm install
   ```
   Create a `.env` file in the `kavya-backend` directory:
   ```env
   PORT=5000
   GROQ_API_KEY=your_groq_api_key_here
   EMAIL_USER=your_gmail@gmail.com
   EMAIL_PASS=your_app_password_here
   ```

3. **Frontend Configuration**:
   ```bash
   cd "../Kavya Fragrance"
   npm install
   npm run dev
   ```

4. **Run the Backend**:
   ```bash
   cd ../kavya-backend
   node server.js
   ```

---

## 📜 Company Vision
**Kavya Fragrances** aims to redefine luxury by making world-class, long-lasting fragrances accessible. By blending traditional Indian aromatic wisdom with modern AI-driven personalization, we provide a bespoke shopping experience for every customer in the Mumbai Metropolitan Region.

## License
This project is licensed under the ISC License.
