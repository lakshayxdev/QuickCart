# 🛒 QuickCart

A Grocery Ecommerce frontend built with React, Tailwind CSS, Zustand, React Router, and Vite.  
Designed with a strong focus on **performance, responsive UI, and modern frontend architecture.
---

## ✨ Features

- ⚡ **Route-based code splitting** with React.lazy + Suspense
- 🖼️ **Lazy-loaded product images**
- 🛍️ **Category-based product browsing**
- 🛒 **Persistent cart management** using Zustand
- ➕ Increase / decrease quantity
- ❌ Remove items from cart
- 💳 Multi-step checkout flow
- ✅ Address and payment validation
- 🎉 Order success page
- 📱 Fully responsive (mobile + tablet + desktop)
- 🔔 Toast notifications
- 🚫 Empty cart and loading states
- 🛡️ Error-safe routing for SPA deployment

---


## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React | UI development |
| Tailwind CSS | Styling |
| Zustand | State management |
| React Router | Routing |
| Vite | Build tool |
| React Hot Toast | Notifications |
| Lucide React | Icons |

---

## 📊 Performance

Lighthouse results (production build):

- ⚡ **Performance:** 93
- ♿ **Accessibility:** 91
- 🛡️ **Best Practices:** 100
- 🔍 **SEO:** 92

Core Web Vitals:

- **LCP:** 0.63s
- **CLS:** 0
- **INP:** ~80ms

---

## 📂 Project Structure

```bash
QuickCart/
├── public/
├── src/
│   ├── Components/
│   ├── Pages/
│   ├── Routes/
│   ├── Global_State/
│   └── data/
├── package.json
├── vite.config.js
└── vercel.json
```

---

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/your-username/quickcart.git
cd quickcart
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

---

## 🌐 Deployment

Deployed on **Vercel**.

For React Router SPA support:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

---

## 💡 What I Learned

- Route-based code splitting
- Image optimization and lazy loading
- State management with Zustand
- Responsive UI design
- Lighthouse performance optimization
- SPA deployment with Vercel
- UX patterns (loading, empty, success, validation states)

---


⭐ If you found this project interesting, consider giving it a star!
