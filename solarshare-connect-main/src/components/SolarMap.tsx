import { useEffect, useState, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap, Circle } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { mockProducers, getDistance, type Producer } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { MapPin, Zap, Navigation } from "lucide-react";
import { toast } from "sonner";

// Fix default marker icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

const solarIcon = new L.Icon({
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

function RecenterMap({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  useEffect(() => { map.setView([lat, lng], 14); }, [lat, lng, map]);
  return null;
}

interface SolarMapProps {
  onRequestEnergy?: (producer: Producer) => void;
  showRequestButton?: boolean;
  height?: string;
}

export default function SolarMap({ onRequestEnergy, showRequestButton = true, height = "600px" }: SolarMapProps) {
  const [userPos, setUserPos] = useState<[number, number]>([28.6139, 77.2090]);
  const [radius, setRadius] = useState(5);
  const [locating, setLocating] = useState(false);

  const detectLocation = () => {
    setLocating(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserPos([pos.coords.latitude, pos.coords.longitude]);
          setLocating(false);
          toast.success("Location detected!");
        },
        () => {
          setLocating(false);
          toast.error("Could not detect location. Using default (New Delhi).");
        }
      );
    }
  };

  const nearbyProducers = mockProducers.filter(
    (p) => getDistance(userPos[0], userPos[1], p.lat, p.lng) <= radius
  );

  const handleRequest = (producer: Producer) => {
    if (onRequestEnergy) {
      onRequestEnergy(producer);
    } else {
      toast.success(`Energy request sent to ${producer.name}!`);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={detectLocation} disabled={locating} variant="outline" className="gap-2 rounded-xl">
          <Navigation className="w-4 h-4" />
          {locating ? "Detecting..." : "Use My Location"}
        </Button>
        <div className="flex items-center gap-2">
          <label className="text-sm text-muted-foreground">Radius:</label>
          <select
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
            className="rounded-lg border bg-background px-3 py-1.5 text-sm"
          >
            <option value={2}>2 km</option>
            <option value={5}>5 km</option>
            <option value={10}>10 km</option>
            <option value={20}>20 km</option>
          </select>
        </div>
        <span className="text-sm text-muted-foreground">
          {nearbyProducers.length} producer{nearbyProducers.length !== 1 ? "s" : ""} nearby
        </span>
      </div>

      <div className="rounded-2xl overflow-hidden border shadow-lg" style={{ height }}>
        <MapContainer center={userPos} zoom={14} style={{ height: "100%", width: "100%" }} scrollWheelZoom>
          <TileLayer
            attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <RecenterMap lat={userPos[0]} lng={userPos[1]} />

          <Circle center={userPos} radius={radius * 1000} pathOptions={{ color: "#22c55e", fillColor: "#22c55e", fillOpacity: 0.08 }} />

          <Marker position={userPos}>
            <Popup><strong>📍 Your Location</strong></Popup>
          </Marker>

          {nearbyProducers.map((p) => (
            <Marker key={p.id} position={[p.lat, p.lng]} icon={solarIcon}>
              <Popup>
                <div className="min-w-[200px] p-1">
                  <h3 className="font-bold text-base mb-1">{p.name}</h3>
                  <p className="text-sm text-gray-600">⚡ Available: {p.available} / {p.capacity} kWh</p>
                  <p className="text-sm text-gray-600">📏 {getDistance(userPos[0], userPos[1], p.lat, p.lng).toFixed(1)} km away</p>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2 mb-3">
                    <div
                      className="h-2 rounded-full"
                      style={{
                        width: `${(p.available / p.capacity) * 100}%`,
                        background: "linear-gradient(90deg, #22c55e, #eab308)",
                      }}
                    />
                  </div>
                  {showRequestButton && (
                    <button
                      onClick={() => handleRequest(p)}
                      className="w-full py-1.5 px-3 rounded-lg text-sm font-medium text-white"
                      style={{ background: "linear-gradient(135deg, #eab308, #f59e0b)" }}
                    >
                      ⚡ Request Energy
                    </button>
                  )}
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
