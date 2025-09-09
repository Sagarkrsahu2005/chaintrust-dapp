export function Footer() {
  return (
    <footer className="border-t border-border bg-background/50 glass">
      <div className="container mx-auto px-6 py-4">
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
             Made by{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-medium hover:from-accent hover:to-primary transition-all duration-300">
              Sagar
            </span>
          </p>
        </div>
      </div>
    </footer>
  )
}
