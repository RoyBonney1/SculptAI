import { DumbbellIcon } from "lucide-react";

const Footer = () => {
  return (
    <footer className="fixed bottom-0 left-0 right-0 border-t border-border py-4 bg-background/60 backdrop-blur-md">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <DumbbellIcon className="w-4 h-4" style={{ color: "#2D6A4F" }} />
          <span className="text-xl font-bold font-mono">
            Sculpt<span style={{ color: "#2D6A4F" }}>AI</span>
          </span>
        </div>
        <span className="text-sm text-muted-foreground">
          Developed by Roy Bonney
        </span>
      </div>
    </footer>
  );
};

export default Footer;
