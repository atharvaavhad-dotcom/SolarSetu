import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser } from "@/lib/auth";
import { mockProducers, mockRequests, mockConsumers, getDistance, type EnergyRequest } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Zap, Users, CheckCircle, XCircle, Clock, Sun, BatteryCharging, MapPin } from "lucide-react";
import SolarMap from "@/components/SolarMap";
import Footer from "@/components/Footer";

export default function Dashboard() {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [requests, setRequests] = useState<EnergyRequest[]>(mockRequests);

  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  if (!user) return null;

  const handleAccept = (id: string) => {
    setRequests((r) => r.map((req) => (req.id === id ? { ...req, status: "accepted" } : req)));
    toast.success("Request accepted!");
  };

  const handleReject = (id: string) => {
    setRequests((r) => r.map((req) => (req.id === id ? { ...req, status: "rejected" } : req)));
    toast.info("Request rejected.");
  };

  const isProducer = user.role === "producer";

  const myRequests = isProducer
    ? requests.filter((r) => mockProducers.some((p) => p.id === r.producerId))
    : requests.filter((r) => mockConsumers.some((c) => c.id === r.consumerId));

  const statusIcon = (status: string) => {
    if (status === "accepted") return <CheckCircle className="w-4 h-4 text-solar-green" />;
    if (status === "rejected") return <XCircle className="w-4 h-4 text-destructive" />;
    return <Clock className="w-4 h-4 text-solar-gold" />;
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-1">
            {isProducer ? "Producer" : "Consumer"}{" "}
            <span className="text-gradient-solar">Dashboard</span>
          </h1>
          <p className="text-muted-foreground">
            Welcome, {user.name} • {isProducer ? "Manage your solar energy sharing" : "Find and request solar energy"}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {isProducer ? (
            <>
              <StatCard icon={Sun} label="Capacity" value={`${user.capacity || 10} kWh`} />
              <StatCard icon={BatteryCharging} label="Available" value={`${((user.capacity || 10) * 0.65).toFixed(1)} kWh`} />
              <StatCard icon={Users} label="Requests" value={String(myRequests.filter((r) => r.status === "pending").length)} />
              <StatCard icon={Zap} label="Shared" value={`${myRequests.filter((r) => r.status === "accepted").reduce((a, r) => a + r.amount, 0).toFixed(1)} kWh`} />
            </>
          ) : (
            <>
              <StatCard icon={MapPin} label="Producers Nearby" value={String(mockProducers.filter((p) => getDistance(user.lat, user.lng, p.lat, p.lng) <= 10).length)} />
              <StatCard icon={Zap} label="Energy Available" value={`${mockProducers.reduce((a, p) => a + p.available, 0).toFixed(1)} kWh`} />
              <StatCard icon={Clock} label="Pending" value={String(myRequests.filter((r) => r.status === "pending").length)} />
              <StatCard icon={CheckCircle} label="Received" value={`${myRequests.filter((r) => r.status === "accepted").reduce((a, r) => a + r.amount, 0).toFixed(1)} kWh`} />
            </>
          )}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Requests */}
          <div className="glass-card rounded-3xl p-6">
            <h2 className="font-display text-xl font-bold mb-4">
              {isProducer ? "Energy Requests" : "My Requests"}
            </h2>
            {myRequests.length === 0 ? (
              <p className="text-muted-foreground text-sm">No requests yet.</p>
            ) : (
              <div className="space-y-3">
                {myRequests.map((req) => (
                  <div key={req.id} className="flex items-center justify-between p-4 rounded-2xl bg-muted/50 border">
                    <div className="flex items-center gap-3">
                      {statusIcon(req.status)}
                      <div>
                        <p className="text-sm font-medium">
                          {isProducer ? req.consumerName : req.producerName}
                        </p>
                        <p className="text-xs text-muted-foreground">{req.amount} kWh • {req.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {isProducer && req.status === "pending" && (
                        <>
                          <Button size="sm" onClick={() => handleAccept(req.id)} className="green-gradient text-secondary-foreground border-0 rounded-xl h-8">
                            Accept
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleReject(req.id)} className="rounded-xl h-8">
                            Reject
                          </Button>
                        </>
                      )}
                      {req.status !== "pending" && (
                        <span className={`text-xs font-medium px-2 py-1 rounded-lg ${req.status === "accepted" ? "bg-accent text-accent-foreground" : "bg-destructive/10 text-destructive"}`}>
                          {req.status}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Map */}
          <div className="glass-card rounded-3xl p-6">
            <h2 className="font-display text-xl font-bold mb-4">
              {isProducer ? "Nearby Consumers" : "Nearby Producers"}
            </h2>
            <SolarMap height="400px" showRequestButton={!isProducer} />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

function StatCard({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="glass-card rounded-2xl p-4 flex flex-col gap-2">
      <Icon className="w-5 h-5 text-solar-gold" />
      <span className="text-2xl font-display font-bold">{value}</span>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}
