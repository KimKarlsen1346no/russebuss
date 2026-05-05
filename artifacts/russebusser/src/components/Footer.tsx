export default function Footer() {
  return (
    <footer className="py-8 bg-card border-t border-border">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <p className="text-muted-foreground text-sm">
          Copyright © {new Date().getFullYear()} Russebusser.no – Utleie av russebusser
        </p>
        <p className="text-muted-foreground/40 text-xs mt-2">
          Created by{" "}
          <a
            href="https://1346.no"
            target="_blank"
            rel="noreferrer"
            className="hover:text-muted-foreground transition-colors"
            data-testid="link-created-by"
          >
            1346.no
          </a>
        </p>
      </div>
    </footer>
  );
}
