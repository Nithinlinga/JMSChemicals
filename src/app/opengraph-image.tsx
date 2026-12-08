import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name} - ${site.tagline}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "72px 82px",
          backgroundColor: "#f7f9fb",
          color: "#1e3a6d",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 82,
              height: 82,
              borderRadius: 18,
              backgroundColor: "#1e3a6d",
              color: "#ffffff",
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            JMS
          </div>
          <div style={{ fontSize: 27, fontWeight: 700 }}>{site.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 58, fontWeight: 800, lineHeight: 1.12 }}>
            Quality people. Quality chemicals. Trusted service.
          </div>
          <div style={{ fontSize: 25, color: "#526278" }}>
            Manpower · Housekeeping · Security · Chemicals · Medical Uniforms
          </div>
        </div>
        <div
          style={{
            display: "flex",
            paddingTop: 22,
            borderTop: "5px solid #3b873e",
            fontSize: 22,
            color: "#526278",
          }}
        >
          Serving businesses across Telangana
        </div>
      </div>
    ),
    size,
  );
}
