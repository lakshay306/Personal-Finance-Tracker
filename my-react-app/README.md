# FinTrack Advisor — React App

A React + Vite + Tailwind recreation of the FinTrack Stitch design
(Dashboard, Add Transaction, Transaction History, Reports, About).

## Project structure

```
my-react-app/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/
    │   └── constants.js       # mock data shared across pages
    └── components/
        ├── TopNav.jsx
        ├── Footer.jsx
        ├── Card.jsx
        ├── Dashboard.jsx
        ├── AddTransaction.jsx
        ├── Transactions.jsx
        ├── Reports.jsx
        ├── About.jsx
        └── Contact.jsx
```

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```
