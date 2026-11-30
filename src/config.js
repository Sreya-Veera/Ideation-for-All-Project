// Address of your backend (Render). Uses the .env value when it exists.
export const API = (
  import.meta.env.VITE_SERVER_URL ||
  "https://ideation-for-all-project-4.onrender.com"
).replace(/\/$/, "");