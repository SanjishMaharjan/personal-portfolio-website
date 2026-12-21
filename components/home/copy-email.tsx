"use client"

import { Copy } from "lucide-react"
import { copyText } from "@/components/toast"

export function CopyEmail({ email }: { email: string }) {
  return (
    <button type="button" className="btn btn-quiet min-h-10 px-4 text-sm" onClick={() => copyText(email, "Email address copied")}>
      <Copy size={15} aria-hidden />Copy email
    </button>
  )
}
