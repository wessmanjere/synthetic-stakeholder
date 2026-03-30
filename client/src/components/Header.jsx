export default function Header() {
  return (
    <header className="text-center py-10 relative">
      <div className="absolute top-4 right-0 text-xs text-demola-muted font-body">
        Powered by <span className="font-semibold text-demola-purple">Demola</span>
      </div>
      <h1 className="font-heading font-bold text-4xl md:text-5xl text-demola-dark mb-3">
        Synthetic Stakeholder
      </h1>
      <p className="text-demola-body text-lg font-body">
        AI-powered user feedback for innovation teams
      </p>
    </header>
  );
}
