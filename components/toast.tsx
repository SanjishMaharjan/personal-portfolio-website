"use client"

import { useEffect, useState } from "react"

/** Show a short confirmation at the bottom of the screen. */
export function toast(text: string) {
  window.dispatchEvent(new CustomEvent("toast", { detail: text }))
}

export function Toaster() {
  const [text, setText] = useState<string | null>(null)
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    const onToast = (e: Event) => {
      setText((e as CustomEvent<string>).detail)
      clearTimeout(timer)
      timer = setTimeout(() => setText(null), 2600)
    }
    window.addEventListener("toast", onToast)
    return () => { window.removeEventListener("toast", onToast); clearTimeout(timer) }
  }, [])
  return (
    <div role="status" aria-live="polite" className="toast" data-show={text ? "" : undefined}>
      {text}
    </div>
  )
}

export async function copyText(value: string, done: string) {
  try {
    await navigator.clipboard.writeText(value)
    toast(done)
  } catch {
    toast("Copying is blocked in this browser. Select the text and copy it instead.")
  }
}
