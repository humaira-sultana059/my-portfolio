import Link from "next/link"

export const metadata = {
  title: "404 - Page Not Found | Humaira Sultana",
}

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#060b14] flex items-center justify-center px-4 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-cyan-500/6 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/3 w-80 h-80 bg-violet-600/6 rounded-full blur-3xl pointer-events-none" />

      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,212,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.04) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="relative z-10 text-center max-w-lg">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500 to-violet-600 opacity-30 blur-lg" />
            <img src="/logo.png" alt="Logo" className="relative z-10 w-12 h-12 rounded-xl object-contain" />
          </div>
        </div>

        {/* 404 */}
        <div className="mb-6">
          <h1
            className="text-[120px] sm:text-[160px] font-black leading-none select-none"
            style={{
              background: "linear-gradient(135deg, #00d4ff 0%, #7c3aed 50%, #00d4ff 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              filter: "drop-shadow(0 0 40px rgba(0,212,255,0.25))",
            }}
          >
            404
          </h1>
        </div>

        {/* Message */}
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Page Not Found</h2>
        <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-10">
          Looks like this page took a wrong turn somewhere. The page you're looking for doesn't exist or has been moved.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 text-white font-semibold text-sm hover:from-cyan-400 hover:to-violet-500 transition-all duration-300 shadow-lg shadow-cyan-500/20 hover:-translate-y-0.5"
          >
            ← Back to Home
          </Link>
          <Link
            href="/#contact"
            className="px-6 py-3 rounded-xl border border-cyan-500/30 text-cyan-300 font-semibold text-sm hover:bg-cyan-500/10 transition-all duration-300 hover:-translate-y-0.5"
          >
            Contact Me
          </Link>
        </div>

        {/* Footer note */}
        <p className="mt-12 text-xs text-gray-700">
          © 2025 Humaira Sultana
        </p>
      </div>
    </div>
  )
}
