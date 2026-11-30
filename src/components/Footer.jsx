export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-md bg-brand text-on-brand flex items-center justify-center text-xs font-extrabold">
            A
          </span>
          <span className="font-semibold text-white">Ajeya Classes</span>
        </div>
        <p className="text-sm">
          © 2026 Ajeya Classes. All rights reserved.
        </p>
        <div className="flex gap-6 text-sm">
          <a href="#programs" className="hover:text-white transition-colors">Programs</a>
          <a href="#schedule" className="hover:text-white transition-colors">Schedule</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  )
}
