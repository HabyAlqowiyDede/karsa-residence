const MAPS_URL =
  "https://www.google.com/maps/place/0%C2%B037'37.7%22S+100%C2%B007'40.9%22E/@-0.627625,100.1275205,311m/data=!3m1!1e3!4m5!3m4!4b1!8m2!3d-0.627127!4d100.128037?hl=en&entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D";

export default function FloatingMaps() {
  return (
    <a
      href={MAPS_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Buka lokasi perumahan di Google Maps"
      className="fixed bottom-[4.75rem] right-5 z-40 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-bold text-zinc-900 shadow-md ring-2 ring-zinc-200 transition-all hover:bg-zinc-50 active:scale-95 focus:outline-none"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0 scale-125"
        aria-hidden="true"
      >
        <path
          fill="#4285F4"
          d="M12 2C8.13 2 5 5.13 5 9c0 1.74.63 3.34 1.69 4.58L12 22l5.31-8.42A6.96 6.96 0 0 0 19 9c0-3.87-3.13-7-7-7z"
        />
        <path
          fill="#EA4335"
          d="M12 2a7 7 0 0 1 7 7c0 1.74-.63 3.34-1.69 4.58L12 13V2z"
        />
        <path
          fill="#FBBC05"
          d="M6.69 13.58A6.96 6.96 0 0 1 5 9c0-1.61.55-3.09 1.47-4.27L12 9l-5.31 4.58z"
        />
        <path fill="#34A853" d="M12 22l-5.31-8.42L12 9l5.31 4.58L12 22z" />
        <circle cx="12" cy="9" r="2.6" fill="#FFFFFF" />
      </svg>
      <span className="hidden sm:inline">Lokasi Maps</span>
    </a>
  );
}
