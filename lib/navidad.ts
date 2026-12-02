// Tema navideño: activo del 1 de diciembre 2026 al 31 de diciembre 2026, hora Panamá (UTC-5).
// El 1 de enero de 2027 el sitio vuelve solo a su apariencia normal.
// Para verlo fuera de fecha: ?navidad=1 · para apagarlo en fecha: ?navidad=0
export const NAVIDAD_START = new Date("2026-12-01T00:00:00-05:00")
export const NAVIDAD_END = new Date("2027-01-01T00:00:00-05:00")

export function isNavidadActive(now: number = Date.now(), search = ""): boolean {
  const flag = new URLSearchParams(search).get("navidad")
  if (flag === "1") return true
  if (flag === "0") return false
  return now >= NAVIDAD_START.getTime() && now < NAVIDAD_END.getTime()
}
