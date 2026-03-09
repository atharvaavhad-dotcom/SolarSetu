import { Sun } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-muted/30 py-12">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg solar-gradient flex items-center justify-center">
            <Sun className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-foreground">SolarSetu</span>
        </div>
        <p className="text-sm text-muted-foreground">© 2026 SolarSetu. Empowering communities with solar energy.</p>
      </div>
    </footer>
  );
}
