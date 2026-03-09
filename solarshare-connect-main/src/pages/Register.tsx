import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { registerUser } from "@/lib/auth";
import { toast } from "sonner";
import { Sun, User, Zap, Navigation, MapPin } from "lucide-react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

function LocationPicker({ position, setPosition }: { position: [number, number]; setPosition: (p: [number, number]) => void }) {
  useMapEvents({
    click(e) {
      setPosition([e.latlng.lat, e.latlng.lng]);
    },
  });
  return <Marker position={position} />;
}

export default function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"producer" | "consumer">("consumer");
  const [capacity, setCapacity] = useState("");
  const [position, setPosition] = useState<[number, number]>([28.6139, 77.2090]);
  const [showMap, setShowMap] = useState(false);
  const [locating, setLocating] = useState(false);

  const detectLocation = () => {
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition([pos.coords.latitude, pos.coords.longitude]);
        setLocating(false);
        toast.success("Location detected!");
      },
      () => { setLocating(false); toast.error("Could not detect location."); }
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      toast.error("Please fill all fields.");
      return;
    }
    registerUser({
      name,
      email,
      role,
      lat: position[0],
      lng: position[1],
      ...(role === "producer" ? { capacity: parseFloat(capacity) || 10 } : {}),
    });
    toast.success("Registration successful!");
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background pt-20 pb-12">
      <div className="container mx-auto px-4 max-w-lg">
        <div className="glass-card rounded-3xl p-8">
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl solar-gradient flex items-center justify-center mx-auto mb-4">
              <Sun className="w-7 h-7 text-primary-foreground" />
            </div>
            <h1 className="font-display text-3xl font-bold">Join SolarSetu</h1>
            <p className="text-muted-foreground text-sm mt-2">Start sharing solar energy today</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Label>Full Name</Label>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="rounded-xl mt-1" />
            </div>
            <div>
              <Label>Email</Label>
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" className="rounded-xl mt-1" />
            </div>
            <div>
              <Label>Password</Label>
              <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="rounded-xl mt-1" />
            </div>

            {/* Role Selection */}
            <div>
              <Label>I am a...</Label>
              <div className="grid grid-cols-2 gap-3 mt-2">
                <button
                  type="button"
                  onClick={() => setRole("producer")}
                  className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${role === "producer" ? "border-primary bg-primary/10" : "border-border hover:border-primary/40"}`}
                >
                  <Zap className={`w-6 h-6 ${role === "producer" ? "text-primary" : "text-muted-foreground"}`} />
                  <span className="text-sm font-medium">Producer</span>
                  <span className="text-xs text-muted-foreground">I share solar energy</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole("consumer")}
                  className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${role === "consumer" ? "border-primary bg-primary/10" : "border-border hover:border-primary/40"}`}
                >
                  <User className={`w-6 h-6 ${role === "consumer" ? "text-primary" : "text-muted-foreground"}`} />
                  <span className="text-sm font-medium">Consumer</span>
                  <span className="text-xs text-muted-foreground">I need solar energy</span>
                </button>
              </div>
            </div>

            {role === "producer" && (
              <div>
                <Label>Solar Capacity (kWh)</Label>
                <Input type="number" value={capacity} onChange={(e) => setCapacity(e.target.value)} placeholder="e.g. 10" className="rounded-xl mt-1" />
              </div>
            )}

            {/* Location */}
            <div>
              <Label>Your Location</Label>
              <div className="flex gap-2 mt-2">
                <Button type="button" variant="outline" onClick={detectLocation} disabled={locating} className="gap-2 rounded-xl flex-1">
                  <Navigation className="w-4 h-4" />
                  {locating ? "Detecting..." : "Use GPS"}
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowMap(!showMap)} className="gap-2 rounded-xl flex-1">
                  <MapPin className="w-4 h-4" />
                  Pin on Map
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                📍 {position[0].toFixed(4)}, {position[1].toFixed(4)}
              </p>
            </div>

            {showMap && (
              <div className="rounded-2xl overflow-hidden border h-[250px]">
                <MapContainer center={position} zoom={13} style={{ height: "100%", width: "100%" }}>
                  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                  <LocationPicker position={position} setPosition={setPosition} />
                </MapContainer>
              </div>
            )}

            <Button type="submit" className="w-full solar-gradient text-primary-foreground border-0 hover:opacity-90 h-12 rounded-2xl text-base">
              Create Account
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
