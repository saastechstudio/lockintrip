import type { Viewport } from "next";
import "./lockin.css";

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function LockinLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Avant le premier rendu : masque les éléments de l'intro, révélés ensuite par GSAP (filet de sécurité à 4 s). */}
      <script
        dangerouslySetInnerHTML={{
          __html:
            "document.documentElement.classList.add('js');setTimeout(function(){document.documentElement.classList.add('lk-ready')},4000);",
        }}
      />
      {children}
    </>
  );
}
