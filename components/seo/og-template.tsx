import { firm } from "@/lib/site-config";

export function OgTemplate({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        backgroundColor: "#E8E1D0",
        color: "#1C1A15",
      }}
    >
      <div
        style={{
          fontSize: 26,
          letterSpacing: 4,
          textTransform: "uppercase",
          color: "#B8873D",
          display: "flex",
        }}
      >
        {eyebrow}
      </div>
      <div
        style={{
          fontSize: 64,
          fontWeight: 600,
          marginTop: 24,
          lineHeight: 1.1,
          display: "flex",
          maxWidth: 980,
        }}
      >
        {title}
      </div>
      {subtitle ? (
        <div
          style={{
            fontSize: 28,
            marginTop: 24,
            color: "#4A3826",
            display: "flex",
            maxWidth: 900,
          }}
        >
          {subtitle}
        </div>
      ) : null}
      <div
        style={{
          width: 96,
          height: 4,
          backgroundColor: "#B8873D",
          marginTop: 40,
          display: "flex",
        }}
      />
      <div
        style={{
          fontSize: 24,
          marginTop: 32,
          color: "#26362B",
          display: "flex",
        }}
      >
        {firm.name}
      </div>
    </div>
  );
}
