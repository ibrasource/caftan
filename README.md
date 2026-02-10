# Kaftan (Vue + Router + Pinia + Firebase)

Starter implementation for **Kaftan** using:
- Vue 3 + Vite
- Vue Router
- Pinia store
- Firebase Auth
- Firestore
- Tailwind CSS
- Imgur upload helper

## 1) Install

```bash
npm install
```

## 2) Run

```bash
npm run dev
```

## Firebase setup

Firebase is initialized in `src/firebase.js` with your project config.

## Imgur setup

Create a `.env` file:

```bash
VITE_IMGUR_CLIENT_ID=your_imgur_client_id
```

## Current flow

- `/register` creates user in Firebase Auth and writes a profile document to Firestore (`users/{uid}`).
- `/login` signs user in.
- `/` is a protected route.
- Home includes a basic Imgur image upload control.

## Upload to GitHub

```bash
git init
git add .
git commit -m "Initialize Kaftan app with auth"
git branch -M main
git remote add origin https://github.com/<your-user>/<your-repo>.git
git push -u origin main
```
