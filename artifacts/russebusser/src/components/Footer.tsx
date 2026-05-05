export default function Footer() {
  return (
    <footer className="py-8 bg-card border-t border-border">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <p className="text-muted-foreground text-sm">
          Copyright © {new Date().getFullYear()} Russebusser.no – Utleie av russebusser
        </p>
      </div>
    </footer>
  );
}
