import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 text-center text-xs text-[#A1A1AA]/70">
      <div className="mx-auto max-w-5xl px-6">
        <p>
          © {new Date().getFullYear()} {siteConfig.brandName}. Todos los
          derechos reservados.
        </p>
      </div>
    </footer>
  );
}
