"use client"

// Tema navideño de SOMOS Properties.
// Usa solo la paleta de la marca (azul #3898EC, dorado #E1C26A, navy #1A2131 y blanco):
// nada de rojo/verde, para que se vea navideño sin perder la línea gráfica.
// Fechas y vista previa (?navidad=1): ver lib/navidad.ts

import { useTranslations } from "next-intl"
import { useNavidad } from "@/hooks/use-navidad"
import styles from "./navidad.module.css"

const BULB_COLORS = ["#E1C26A", "#3898EC", "#F4E4B8", "#0082f3"]
const BULB_SPACING = 46
const BULB_COUNT = 64 // cubre pantallas de hasta ~2900 px; el resto se recorta

// Pseudoaleatorio con semilla: mismo resultado en cada render.
function seeded(i: number, salt: number) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453
  return x - Math.floor(x)
}

/** Guirnalda de luces que cuelga del borde inferior del menú. */
export function NavidadLights() {
  const active = useNavidad()
  if (!active) return null

  return (
    <div className={styles.lights} aria-hidden="true">
      {Array.from({ length: BULB_COUNT }, (_, i) => (
        <span
          key={i}
          className={styles.bulb}
          style={{
            left: i * BULB_SPACING + BULB_SPACING / 2 - 4.5,
            ["--bulb" as string]: BULB_COLORS[i % BULB_COLORS.length],
            animationDelay: `${(seeded(i, 1) * 2.4).toFixed(2)}s`,
          }}
        />
      ))}
    </div>
  )
}

const FLAKE_COUNT = 46

/** Nieve suave sobre el video del hero. Se oculta si el usuario prefiere menos movimiento. */
export function NavidadSnow() {
  const active = useNavidad()
  if (!active) return null

  return (
    <div className={styles.snow} aria-hidden="true">
      {Array.from({ length: FLAKE_COUNT }, (_, i) => {
        const size = 2 + seeded(i, 2) * 4
        return (
          <span
            key={i}
            className={styles.flake}
            style={{
              left: `${(seeded(i, 3) * 100).toFixed(2)}%`,
              width: size,
              height: size,
              opacity: 0.45 + seeded(i, 4) * 0.5,
              animationDuration: `${(9 + seeded(i, 5) * 9).toFixed(2)}s`,
              animationDelay: `-${(seeded(i, 6) * 18).toFixed(2)}s`,
              ["--drift" as string]: `${Math.round(seeded(i, 7) * 60 - 30)}px`,
            }}
          />
        )
      })}
    </div>
  )
}

function Star({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l2.4 7.2H22l-6.2 4.5 2.4 7.3L12 16.5 5.8 21l2.4-7.3L2 9.2h7.6z" />
    </svg>
  )
}

/** Sello "Felices fiestas" encima del título del hero. */
export function NavidadHeroBadge() {
  const active = useNavidad()
  const t = useTranslations("navidad")
  if (!active) return null

  return (
    <div className="mb-4 sm:mb-6 flex justify-center">
      <span className={`${styles.badge} inline-flex items-center gap-2 rounded-full border border-[#E1C26A]/70 bg-[#1A2131]/55 px-4 py-1.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#F4E4B8] backdrop-blur-sm shadow-lg`}>
        <Star className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#E1C26A]" />
        {t("heroBadge")}
        <Star className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#E1C26A]" />
      </span>
    </div>
  )
}

/** Saludo de fin de año en la barra de copyright del pie de página. */
export function NavidadFooterGreeting() {
  const active = useNavidad()
  const t = useTranslations("navidad")
  if (!active) return null

  return (
    <p className="mb-1 flex items-center justify-center gap-2 text-center text-sm font-medium text-[#E1C26A]">
      <Star className="h-3.5 w-3.5" />
      {t("footerGreeting")}
      <Star className="h-3.5 w-3.5" />
    </p>
  )
}
