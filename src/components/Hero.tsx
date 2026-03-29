import { Github, Twitter, Mail } from "lucide-react";

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 py-20">
      <div className="max-w-4xl mx-auto w-full">
        <p className="text-blue-400 font-mono text-sm md:text-base mb-4">
          Hi, my name is
        </p>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-zinc-100 mb-4">
          アル
        </h1>
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-zinc-400 mb-6">
          Backend Engineer
        </h2>
        <p className="text-zinc-400 text-base md:text-lg max-w-xl mb-8 leading-relaxed">
          バックエンドを中心に、Webアプリケーションの設計・開発を行っています。
          シンプルで堅牢なシステムを作ることが好きです。
        </p>
        <div className="flex gap-6">
          <a
            href="https://github.com/arunbababa"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-blue-400 transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-6 h-6" />
          </a>
          <a
            href="https://twitter.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-blue-400 transition-colors"
            aria-label="Twitter"
          >
            <Twitter className="w-6 h-6" />
          </a>
          <a
            href="mailto:contact@example.com"
            className="text-zinc-400 hover:text-blue-400 transition-colors"
            aria-label="Email"
          >
            <Mail className="w-6 h-6" />
          </a>
        </div>
      </div>
    </section>
  );
}
