export function Footer() {
  return (
    <footer className="py-8 px-6 md:px-12 lg:px-24 border-t border-zinc-800">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-zinc-500 text-sm font-mono">
          Built with Next.js & Tailwind CSS
        </p>
        <p className="text-zinc-600 text-xs mt-2">
          &copy; {new Date().getFullYear()} アル
        </p>
      </div>
    </footer>
  );
}
