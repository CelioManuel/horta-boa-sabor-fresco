import { logoUrl } from "@/lib/brand-assets";

export function LoadingScreen({ fullScreen = true }: { fullScreen?: boolean }) {
  return (
    <main role="status" aria-label="A carregar" className={`hb-loading flex ${fullScreen ? "min-h-screen" : "min-h-[70vh]"} flex-col items-center justify-center gap-6 bg-background`}>
      <div className="relative flex h-64 w-64 max-w-[80vw] items-center justify-center sm:h-80 sm:w-80">
        <span className="hb-ring absolute inset-0 rounded-full border-4 border-primary/20 border-t-primary" />
        <span className="hb-pulse absolute inset-3 rounded-full bg-primary/10" />
        <img src={logoUrl} alt="Horta Boa" className="hb-logo relative h-auto w-4/5 object-contain" />
      </div>
      <div className="flex gap-1.5" aria-hidden>
        {[0, 1, 2].map((i) => <span key={i} className="hb-dot h-2 w-2 rounded-full bg-primary" style={{ animationDelay: `${i * 0.18}s` }} />)}
      </div>
    </main>
  );
}
