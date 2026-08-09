import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { FaMapMarkerAlt } from "react-icons/fa";

function LiveMap() {
  const [position, setPosition] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (location) => {
        setPosition([location.coords.latitude, location.coords.longitude]);
      },
      () => {
        setError("Location permission denied");
      }
    );
  }, []);

  return (
    <div className="rounded-[24px] border border-white/10 bg-[rgba(2,6,23,0.72)] p-3 sm:p-4">
      {error ? (
        <div className="rounded-[20px] border border-rose-400/20 bg-rose-500/10 p-8 text-sm text-rose-200">{error}</div>
      ) : (
        <div className="relative h-[560px] overflow-hidden rounded-[24px] border border-white/10">
          {position ? (
            <>
              <div className="absolute left-4 top-4 z-[1000] max-w-[220px] rounded-2xl border border-white/10 bg-[rgba(3,7,18,0.84)] px-3 py-3 shadow-lg backdrop-blur">
                <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                  <FaMapMarkerAlt className="text-sky-300" /> GPS active
                </div>
                <div className="mt-2 space-y-1 text-xs leading-5 text-[var(--text-secondary)]">
                  <div>Latitude {position[0].toFixed(5)}</div>
                  <div>Longitude {position[1].toFixed(5)}</div>
                  <div>Last updated just now</div>
                </div>
              </div>
              <MapContainer center={position} zoom={15} scrollWheelZoom={false} style={{ height: "100%", width: "100%" }}>
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <Marker position={position}>
                  <Popup>You are here</Popup>
                </Marker>
              </MapContainer>
            </>
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-[var(--text-secondary)]">Loading map...</div>
          )}
        </div>
      )}
    </div>
  );
}

export default LiveMap;
