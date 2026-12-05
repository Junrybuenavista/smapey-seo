"use client"

import { useEffect, useState } from "react"

/** The app's payment switches (Admin › Billing), as GET /api/billing/payment-methods returns them. */
interface PaymentMethods {
  paymongo: boolean
  /** Set when QR code payments are on and set up; null otherwise. */
  manualGcash: unknown | null
}

export interface PhPayOption {
  title: string
  subtitle: string
}

// PayMongo checkout: what every pricing modal offered before the switch.
const PAYMONGO: PhPayOption = { title: "QR Ph / GCash / Card", subtitle: "Philippine payment methods" }
// PayMongo off: the customer pays the platform's QR in the app and an admin approves it.
const QR_CODE: PhPayOption = { title: "QR Code", subtitle: "Scan with GCash, Maya or your bank app" }

// One request per page, shared by every modal on it.
let request: Promise<PaymentMethods | null> | null = null
const loadPaymentMethods = () =>
  (request ??= fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/billing/payment-methods`)
    .then((r) => (r.ok ? (r.json() as Promise<PaymentMethods>) : null))
    .catch(() => null))

/**
 * The Philippine option for a pricing modal: PayMongo when it's on, the QR code
 * when it's off, or null when neither is available (hide the option).
 *
 * Both keep calling checkout("paymongo"): with PayMongo off, the backend answers
 * with a link to the app's QR payment for the chosen plan instead of a PayMongo
 * checkout. Until the switches load (or if they can't), this shows the PayMongo
 * option, which still ends up in the right place.
 */
export function usePhPayOption(): PhPayOption | null {
  const [methods, setMethods] = useState<PaymentMethods | null>(null)

  useEffect(() => {
    let live = true
    loadPaymentMethods().then((m) => {
      if (live) setMethods(m)
    })
    return () => {
      live = false
    }
  }, [])

  if (!methods || methods.paymongo) return PAYMONGO
  return methods.manualGcash ? QR_CODE : null
}
