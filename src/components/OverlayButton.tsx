export default function OverlayButton() {
    return(
    <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none opacity-0 group-hover/clan:opacity-100 transition-opacity">
    <div className="absolute inset-0 bg-slate-900/75 backdrop-blur-sm" />
    <div className="relative transform -rotate-12">
        <span className="text-[18px] md:text-[28px] lg:text-[36px] font-extrabold text-white/95 tracking-wider select-none drop-shadow">Em breve</span>
    </div>
    </div>
    )
}