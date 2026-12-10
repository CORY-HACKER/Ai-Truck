import { useEffect, useRef } from 'react';

export default function App() {
  const frameRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const focusFrame = () => {
      try {
        frameRef.current?.contentWindow?.focus();
      } catch {
        // Ignore cross-origin or unmounted focus edge cases
      }
    };
    window.addEventListener('focus', focusFrame);
    return () => window.removeEventListener('focus', focusFrame);
  }, []);

  return (
    <main className="h-screen w-screen overflow-hidden bg-black">
      <iframe
        ref={frameRef}
        src="/assets/aistudio/ai-truck-simulator_af0ba91f.html"
        title="AI Truck Simulator"
        onLoad={() => {
          try {
            frameRef.current?.contentWindow?.focus();
          } catch {
            // Ignore focus error
          }
        }}
        className="block h-full w-full border-0"
        allow="autoplay; fullscreen"
      />
    </main>
  );
}
