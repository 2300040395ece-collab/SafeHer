import { useEffect, useState } from "react";
import { FaHospital, FaShieldAlt, FaPrescriptionBottleAlt, FaAmbulance } from "react-icons/fa";

function NearbyServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!navigator.geolocation) {
      setServices([]);
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      const query = `
      [out:json];
      (
        node["amenity"="hospital"](around:5000,${lat},${lon});
        node["amenity"="police"](around:5000,${lat},${lon});
        node["amenity"="pharmacy"](around:5000,${lat},${lon});
      );
      out center;
      `;

      try {
        const response = await fetch("https://overpass-api.de/api/interpreter", { method: "POST", body: query });
        const data = await response.json();
        setServices(data.elements.slice(0, 6));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    });
  }, []);

  const iconMap = {
    hospital: <FaHospital className="text-rose-300" />,
    police: <FaShieldAlt className="text-sky-300" />,
    pharmacy: <FaPrescriptionBottleAlt className="text-emerald-300" />,
  };

  return (
    <div className="space-y-3">
      {loading ? (
        <div className="rounded-[20px] border border-dashed border-white/10 bg-white/6 p-8 text-sm text-[var(--text-secondary)]">Discovering nearby services…</div>
      ) : services.length === 0 ? (
        <div className="rounded-[20px] border border-dashed border-white/10 bg-white/6 p-8 text-sm text-[var(--text-secondary)]">No nearby services found yet.</div>
      ) : (
        services.map((service) => {
          const type = service.tags.amenity;
          return (
            <div key={service.id} className="rounded-[22px] border border-white/10 bg-white/6 p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/8 text-xl">
                    {iconMap[type] || <FaAmbulance className="text-violet-300" />}
                  </div>
                  <div>
                    <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">{service.tags.name || type}</h3>
                    <p className="text-sm text-[var(--text-secondary)]">{type} service</p>
                  </div>
                </div>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${service.lat},${service.lon}`}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-2xl border border-white/10 bg-white/6 px-3.5 py-2 text-sm font-semibold text-[var(--text-primary)]"
                >
                  Navigate
                </a>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

export default NearbyServices;
