"use client"

import { useEffect, useState } from "react"
import { isNavidadActive } from "@/lib/navidad"

// Se decide en el navegador (no en el build) para que el tema se encienda
// y se apague solo por fecha, aunque la página esté pre-renderizada.
export function useNavidad(): boolean {
  const [active, setActive] = useState(false)
  useEffect(() => {
    setActive(isNavidadActive(Date.now(), window.location.search))
  }, [])
  return active
}
