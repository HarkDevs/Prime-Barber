const PREFIX = 'primebarber_'

export const storage = {
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(PREFIX + key)
      if (raw === null) return fallback
      return JSON.parse(raw)
    } catch {
      return fallback
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value))
      return true
    } catch {
      return false
    }
  },
  remove(key) {
    try {
      localStorage.removeItem(PREFIX + key)
    } catch {
      /* noop */
    }
  },
}

/* ---- Orders helpers ---- */
export const ordersDB = {
  getAll() {
    return storage.get('orders', [])
  },
  save(order) {
    const orders = ordersDB.getAll()
    const newOrder = {
      id: 'ORD-' + Date.now().toString(36).toUpperCase(),
      createdAt: new Date().toISOString(),
      status: 'yangi',
      ...order,
    }
    orders.unshift(newOrder)
    storage.set('orders', orders)
    return newOrder
  },
  updateStatus(id, status) {
    const orders = ordersDB.getAll()
    const idx = orders.findIndex((o) => o.id === id)
    if (idx !== -1) {
      orders[idx].status = status
      orders[idx].updatedAt = new Date().toISOString()
      storage.set('orders', orders)
      return orders[idx]
    }
    return null
  },
  remove(id) {
    const orders = ordersDB.getAll().filter((o) => o.id !== id)
    storage.set('orders', orders)
  },
  clear() {
    storage.set('orders', [])
  },
}

/* ---- Customers derived from orders ---- */
export const customersDB = {
  getAll() {
    const orders = ordersDB.getAll()
    const map = new Map()
    orders.forEach((o) => {
      const key = (o.phone || o.name || 'unknown').trim()
      if (!map.has(key)) {
        map.set(key, {
          id: key,
          name: o.name,
          phone: o.phone,
          email: o.email || '',
          totalOrders: 0,
          totalSpent: 0,
          lastOrder: o.createdAt,
          firstOrder: o.createdAt,
        })
      }
      const c = map.get(key)
      c.totalOrders += 1
      c.totalSpent += Number(o.price) || 0
      if (new Date(o.createdAt) > new Date(c.lastOrder)) c.lastOrder = o.createdAt
      if (new Date(o.createdAt) < new Date(c.firstOrder)) c.firstOrder = o.createdAt
    })
    return Array.from(map.values()).sort(
      (a, b) => new Date(b.lastOrder) - new Date(a.lastOrder),
    )
  },
}