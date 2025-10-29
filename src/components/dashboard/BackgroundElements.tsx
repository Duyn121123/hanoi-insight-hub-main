export default function BackgroundElements() {
  return (
    <div className="fixed inset-0 pointer-events-none">
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-primary/8 via-secondary/5 to-primary/8 rounded-full blur-3xl opacity-60 animate-float"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-l from-secondary/8 via-primary/5 to-accent/8 rounded-full blur-2xl opacity-70 animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-gradient-to-br from-accent/8 to-success/8 rounded-full blur-2xl opacity-50 animate-float" style={{ animationDelay: '4s' }}></div>
    </div>
  );
}