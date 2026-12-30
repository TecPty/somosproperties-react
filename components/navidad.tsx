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

type SnowVariant = "hero" | "page"

// hero: nevada densa sobre el video de portada.
// page: nevada más ligera, fija sobre todo el sitio (todas las páginas).
const SNOW_CONFIG: Record<SnowVariant, { count: number; minSize: number; maxSize: number; minDur: number; maxDur: number; salt: number }> = {
  hero: { count: 150, minSize: 2, maxSize: 9, minDur: 7, maxDur: 16, salt: 0 },
  page: { count: 60, minSize: 3, maxSize: 7, minDur: 12, maxDur: 22, salt: 50 },
}

/**
 * Nieve navideña. Se oculta si el usuario prefiere menos movimiento.
 * - variant "hero": dentro del hero de la portada.
 * - variant "page": capa fija en toda la web (se monta en el layout).
 */
export function NavidadSnow({ variant = "hero" }: { variant?: SnowVariant }) {
  const active = useNavidad()
  if (!active) return null

  const c = SNOW_CONFIG[variant]
  return (
    <div className={variant === "page" ? `${styles.snow} ${styles.snowPage}` : styles.snow} aria-hidden="true">
      {Array.from({ length: c.count }, (_, i) => {
        const r = seeded(i, 2 + c.salt)
        const size = c.minSize + r * (c.maxSize - c.minSize)
        // Copos grandes = más cerca: caen más rápido y un poco desenfocados.
        const dur = c.maxDur - r * (c.maxDur - c.minDur) + seeded(i, 5 + c.salt) * 3
        return (
          <span
            key={i}
            className={styles.flake}
            style={{
              left: `${(seeded(i, 3 + c.salt) * 100).toFixed(2)}%`,
              width: size,
              height: size,
              opacity: 0.5 + seeded(i, 4 + c.salt) * 0.45,
              filter: size > 6.5 ? "blur(1px)" : undefined,
              animationDuration: `${dur.toFixed(2)}s`,
              animationDelay: `-${(seeded(i, 6 + c.salt) * dur).toFixed(2)}s`,
              ["--drift" as string]: `${Math.round(seeded(i, 7 + c.salt) * 80 - 40)}px`,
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
