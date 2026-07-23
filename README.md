# 🚀 Ritesh Portfolio — React.js

A production-ready, fully animated frontend developer portfolio built with React.js + Vite.

---

## ⚡ Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open http://localhost:5173
```

---

## ✏️ Step 1 — Customize Your Data

Open `src/data.js` and fill in **all your real information**:

```js
export const personal = {
  name:     "Your Real Name",
  role:     "Frontend Developer",
  tagline:  "Your tagline here",
  bio:      "Your bio...",
  location: "Your City, Country",
  email:    "you@email.com",
  available: true,
  avatar:   null,  // or "/your-photo.jpg" (put photo in /public)
};

export const social = {
  github:    "https://github.com/yourusername",
  linkedin:  "https://linkedin.com/in/yourusername",
  twitter:   "https://twitter.com/yourusername",
  instagram: "https://instagram.com/yourusername",
};
```

Then update `skills`, `experiences`, `projects`, and `education` arrays with your real content.

---

## 📧 Step 2 — Set Up Contact Form Emails (EmailJS)

The contact form sends emails directly from the browser — **no backend needed**.

1. Go to **https://www.emailjs.com** and create a free account
2. Click **Add New Service** → connect your Gmail or Outlook
3. Copy your **Service ID**
4. Go to **Email Templates** → Create Template
   - Use these variables in your template body:
     ```
     From: {{from_name}} ({{from_email}})
     Subject: {{subject}}
     
     {{message}}
     ```
5. Copy your **Template ID**
6. Go to **Account → API Keys** → copy your **Public Key**
7. Open `src/components/Contact.jsx` and replace:

```js
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';   // ← paste here
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // ← paste here
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';   // ← paste here
```

**Free tier:** 200 emails/month — plenty for a portfolio.

---


---

## 🌐 Step 3 — Deploy (Free)

### Option A: Vercel (recommended — fastest)
```bash
npm install -g vercel
vercel
```

### Option B: Netlify
```bash
npm run build
# Drag the /dist folder to https://app.netlify.com/drop
```

### Option C: GitHub Pages
```bash
npm install --save-dev gh-pages
# Add to package.json scripts: "deploy": "gh-pages -d dist"
npm run build && npm run deploy
```

---

## 📦 Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI framework |
| Vite 5 | Build tool (blazing fast) |
| EmailJS | Contact form emails (no backend) |
| CSS Modules + CSS Variables | Styling |
| IntersectionObserver | Scroll-reveal animations |
| localStorage | Visitor counter |

---