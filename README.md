# ✨ Nivo

A modern, high-performance web platform built with Next.js, TypeScript, and Firebase. Engineered for dynamic interactions, seamless document generation, and responsive animations.

---

## 🚀 Key Features

- ⚡ **Next.js & TypeScript**: Blazing fast server-side rendering and static generation with strict type safety.
- 🔥 **Firebase Powered**: Complete backend architecture utilizing Firestore rules, Cloud Storage, and Firebase Admin SDK.
- 🎨 **Fluid Animations & UI**: Polished interfaces built with Tailwind CSS, Radix UI primitives, Framer Motion, and Lottie.
- 📄 **Document Generation**: Integrated client-side PDF export powered by jsPDF.
- 🛡️ **Schema Validation**: End-to-end data integrity validation using Zod.
- 🎉 **Interactive Feedback**: Built-in micro-interactions and celebration states via `canvas-confetti`.

---

## 🛠️ Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Tatz21/nivo.git
   cd nivo
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env.local` file in the root directory and add your Firebase credentials:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```

---

## 💻 Usage

### Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build for Production
```bash
npm run build
npm run start
```

### Run Tests & Linting
```bash
npm run lint
npm test
```

---

## 📄 License

This project is currently unlicensed. All rights reserved by [Tatz21](https://github.com/Tatz21).
