import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";

const RISK_COLORS = {
  CRITICAL: "#FF3A3F",
  HIGH: "#F5B942",
  MEDIUM: "#D7834B",
  LOW: "#C5A56A",
};

export default function MapView({
  points = [],
  center,
  zoom = 13,
  height = 420,
  onMarkerClick,
}) {
  const mapCenter =
    center ||
    (points[0]
      ? [
          points[0].latitude,
          points[0].longitude,
        ]
      : [11.0055, 76.9528]);

  return (
    <div
      style={{
        height,
        borderRadius: 20,
        overflow: "hidden",
        border:
          "1px solid rgba(245,185,66,0.14)",
        boxShadow:
          "0 18px 45px rgba(0,0,0,0.30), 0 0 24px rgba(215,25,32,0.05)",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 400,
          boxShadow:
            "inset 0 0 40px rgba(215,25,32,0.08)",
        }}
      />

      <MapContainer
        center={mapCenter}
        zoom={zoom}
        style={{
          height: "100%",
          width: "100%",
          background: "#080808",
        }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors, &copy; CARTO"
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        {points.map((p) => {
          const color =
            RISK_COLORS[
              String(p.risk || "LOW").toUpperCase()
            ] || RISK_COLORS.LOW;

          const radius =
            8 +
            Math.min(
              10,
              (p.weight || 1) * 2
            );

          return (
            <CircleMarker
              key={p.id}
              center={[
                p.latitude,
                p.longitude,
              ]}
              radius={radius}
              pathOptions={{
                color,
                fillColor: color,
                fillOpacity: 0.48,
                weight: 2.5,
                opacity: 0.95,
              }}
              eventHandlers={
                onMarkerClick
                  ? {
                      click: () =>
                        onMarkerClick(p),
                    }
                  : undefined
              }
            >
              <Popup>
                <div
                  style={{
                    fontFamily:
                      "Inter, sans-serif",
                    minWidth: 180,
                  }}
                >
                  <div
                    style={{
                      fontSize: 10,
                      textTransform:
                        "uppercase",
                      letterSpacing:
                        "0.12em",
                      color: "#A48F73",
                      marginBottom: 5,
                    }}
                  >
                    Civic Intelligence
                  </div>

                  <strong
                    style={{
                      display: "block",
                      fontSize: 14,
                      color: "#1A1410",
                    }}
                  >
                    {p.label}
                  </strong>

                  {p.sublabel && (
                    <div
                      style={{
                        fontSize: 12,
                        marginTop: 5,
                        color: "#6E6254",
                      }}
                    >
                      {p.sublabel}
                    </div>
                  )}

                  <div
                    style={{
                      marginTop: 8,
                      display:
                        "inline-flex",
                      alignItems:
                        "center",
                      gap: 6,
                      fontSize: 10,
                      fontWeight: 600,
                      color,
                    }}
                  >
                    <span
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius:
                          "50%",
                        background: color,
                        display:
                          "inline-block",
                      }}
                    />

                    {String(
                      p.risk || "LOW"
                    ).toUpperCase()}
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>
    </div>
  );
}