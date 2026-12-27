import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { CatalogKind } from './data'

export type CartLine = {
  id: string
  name: string
  price: number
  image: string
  kind: CatalogKind
  qty: number
}

type CartContextValue = {
  items: CartLine[]
  count: number
  total: number
  open: boolean
  setOpen: (open: boolean) => void
  add: (item: Omit<CartLine, 'qty'>, qty?: number) => void
  remove: (id: string) => void
  setQty: (id: string, qty: number) => void
  clear: () => void
  has: (id: string) => boolean
}

const STORAGE_KEY = 'bueno-beauty-cart'
const CartContext = createContext<CartContextValue | null>(null)

function readStored(): CartLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as CartLine[]
    if (!Array.isArray(parsed)) return []
    return parsed.filter((item) => item && typeof item.id === 'string' && item.qty > 0)
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>(readStored)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // O carrinho em memória continua utilizável quando o navegador bloqueia o armazenamento.
    }
  }, [items])

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, item) => sum + item.qty, 0)
    const total = items.reduce((sum, item) => sum + item.price * item.qty, 0)
    return {
      items,
      count,
      total,
      open,
      setOpen,
      add(item, qty = 1) {
        setItems((current) => {
          const existing = current.find((line) => line.id === item.id)
          if (existing) {
            return current.map((line) =>
              line.id === item.id ? { ...line, qty: line.qty + qty } : line,
            )
          }
          return [...current, { ...item, qty }]
        })
        setOpen(true)
      },
      remove(id) {
        setItems((current) => current.filter((line) => line.id !== id))
      },
      setQty(id, qty) {
        setItems((current) =>
          qty <= 0
            ? current.filter((line) => line.id !== id)
            : current.map((line) => (line.id === id ? { ...line, qty } : line)),
        )
      },
      clear() {
        setItems([])
      },
      has(id) {
        return items.some((line) => line.id === id)
      },
    }
  }, [items, open])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart precisa estar dentro de CartProvider')
  }
  return context
}
