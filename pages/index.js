import { useEffect, useState } from "react";
import styles from "@/styles/Home.module.css";

export default function Home() {
  // "idle" | "active"
  const [mode, setMode] = useState("idle");

  useEffect(() => {
    // 사용자의 인터랙션이 있을 때 idle → active 로 전환
    const handleActivate = () => {
      setMode((prev) => (prev === "idle" ? "active" : prev));
    };

    window.addEventListener("click", handleActivate);
    window.addEventListener("keydown", handleActivate);
    window.addEventListener("mousemove", handleActivate);
    window.addEventListener("touchstart", handleActivate);

    return () => {
      window.removeEventListener("click", handleActivate);
      window.removeEventListener("keydown", handleActivate);
      window.removeEventListener("mousemove", handleActivate);
      window.removeEventListener("touchstart", handleActivate);
    };
  }, []);

  return (
    <main className={styles.container}>
      <div className={styles.videoWrapper}>
        {mode === "idle" && (
          <video
            className={styles.video}
            src="/videos/idle.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
        )}
        {mode === "active" && (
          <video
            className={styles.video}
            src="/videos/active.mp4"
            autoPlay
            muted
            playsInline
            onEnded={() => setMode("idle")}
          />
        )}
      </div>
    </main>
  );
}



