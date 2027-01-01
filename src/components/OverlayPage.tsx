export default function OverlayPage() {
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-900/80 backdrop-blur-sm">
        <div className="relative transform -rotate-12 md:-rotate-6">
            <p className="text-6xl md:text-8xl lg:text-9xl font-extrabold text-white drop-shadow-2xl tracking-wider select-none">Em breve</p>
        </div>
    </div>
  )
}