import { useEffect, useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";

function LocationCard() {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude.toFixed(6),
          longitude: position.coords.longitude.toFixed(6),
        });
      },
      () => {
        setError("Location permission denied");
      }
    );
  }, []);

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-xl">

      <div className="flex items-center gap-3 mb-4">
        <FaMapMarkerAlt className="text-pink-500 text-2xl" />

        <h2 className="text-2xl font-bold">
          Current Location
        </h2>
      </div>

      {error && (
        <p className="text-red-400">{error}</p>
      )}

      {location && (
        <>
          <p className="text-gray-300">
            Latitude:
          </p>

          <h3 className="text-xl font-bold mb-4">
            {location.latitude}
          </h3>

          <p className="text-gray-300">
            Longitude:
          </p>

          <h3 className="text-xl font-bold">
            {location.longitude}
          </h3>
        </>
      )}
    </div>
  );
}

export default LocationCard;