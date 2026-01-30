"use client";
import { useEffect } from "react";

export default function Home() {

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/service-worker.js")
        .then(() => console.log("✅ Service Worker registered"))
        .catch((err) =>
          console.error("❌ Service Worker registration failed:", err)
        );
    }
  }, []);

  return (
    <main style={styles.main}>
      <h1 style={styles.title}>My First PWA 🚀</h1>
      <p style={styles.text}>This is a simple Next.js PWA demo.</p>
      <h3>CHAYAN DAS - softa</h3>
      <button style={styles.button}>Hello PWA</button>
    </main>
  );
}

const styles = {
  main: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    fontSize: "2.5rem",
    marginBottom: "10px",
  },
  text: {
    fontSize: "1.1rem",
    marginBottom: "20px",
  },
  button: {
    padding: "12px 24px",
    fontSize: "16px",
    cursor: "pointer",
  },
};
