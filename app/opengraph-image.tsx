import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = "Raviranjan Kumar • Full Stack Developer";
export const size = { width: 1200, height: 630 };

export default function Image() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: 100, color: "white", background: "linear-gradient(120deg, #070b14, #172554)" }}>
      <div style={{ fontSize: 40, color: "#93c5fd" }}>Full Stack Developer</div>
      <div style={{ fontSize: 96, marginTop: 20 }}>{profile.name}</div>
      <div style={{ fontSize: 36, marginTop: 60 }}>React   /   Next.js   /   Node.js   /   MongoDB</div>
    </div>, size
  );
}
