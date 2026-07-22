import type { MenuItem } from '~/utils/menu'

export interface CartItem extends MenuItem {
  quantity: number
}

export const useCart = () => {
  const cart = useState<CartItem[]>('cart', () => [])

  const totalItems = computed(() => cart.value.reduce((sum, item) => sum + item.quantity, 0))
  const subtotal = computed(() => cart.value.reduce((sum, item) => sum + item.price * item.quantity, 0))

  const addToCart = (item: MenuItem) => {
    const existing = cart.value.find((entry) => entry.id === item.id)

    if (existing) {
      existing.quantity += 1
      return
    }

    cart.value.push({ ...item, quantity: 1 })
  }

  const updateQuantity = (id: string, delta: number) => {
    const existing = cart.value.find((entry) => entry.id === id)

    if (!existing) return

    existing.quantity += delta

    if (existing.quantity <= 0) {
      cart.value = cart.value.filter((entry) => entry.id !== id)
    }
  }

  const removeFromCart = (id: string) => {
    cart.value = cart.value.filter((entry) => entry.id !== id)
  }

  const clearCart = () => {
    cart.value = []
  }

  return {
    cart,
    totalItems,
    subtotal,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart
  }
}
