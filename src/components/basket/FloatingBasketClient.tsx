'use client'
import dynamic from 'next/dynamic'

const FloatingBasket = dynamic(
  () => import('./FloatingBasket'),
  { ssr: false }
)

export default function FloatingBasketClient() {
  return <FloatingBasket />
}
