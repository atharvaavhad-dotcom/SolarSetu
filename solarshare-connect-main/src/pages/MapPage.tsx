import SolarMap from "@/components/SolarMap";
import Footer from "@/components/Footer";

export default function MapPage() {
  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container mx-auto px-4 py-8">
        <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">
          Explore <span className="text-gradient-solar">Solar Producers</span>
        </h1>
        <p className="text-muted-foreground mb-8">Find nearby solar energy producers and request clean energy.</p>
        <SolarMap height="70vh" />
      </div>
      <Footer />
    </div>
  );
}
