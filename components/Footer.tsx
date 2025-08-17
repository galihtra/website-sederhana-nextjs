export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 text-sm text-slate-600 flex flex-col md:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} Next Sederhana. All rights reserved.</p>
        <p className="opacity-80">Dibuat dengan Next.js & Tailwind.</p>
      </div>
    </footer>
  );
}
