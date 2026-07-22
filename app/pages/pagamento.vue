<script setup lang="ts">
useHead({
  title: 'Pagamento • Mini App'
})

const { cart, subtotal, clearCart } = useCart()
const form = ref({
  name: '',
  phone: '',
  address: ''
})
const paymentMethod = ref('PIX')
const orderPlaced = ref(false)
const orderNumber = ref<string | null>(null)
const lastOrder = ref<{ name: string; address: string; total: number } | null>(null)
const deliveryFee = computed(() => (subtotal.value > 0 ? 4.9 : 0))
const total = computed(() => subtotal.value + deliveryFee.value)

const submitOrder = () => {
  if (cart.value.length === 0) return

  orderNumber.value = `#${Math.floor(1000 + Math.random() * 9000)}`
  lastOrder.value = {
    name: form.value.name,
    address: form.value.address,
    total: total.value
  }
  clearCart()
  orderPlaced.value = true
}
</script>

<template>
  <main class="page">
    <section class="card">
      <div class="page-header">
        <div>
          <p class="eyebrow">Última etapa</p>
          <h1>Pagamento</h1>
        </div>
        <NuxtLink to="/" class="ghost-link">Voltar</NuxtLink>
      </div>

      <div v-if="orderPlaced && lastOrder" class="success-card">
        <h2>Pedido confirmado!</h2>
        <p>Seu pedido {{ orderNumber }} foi recebido e será preparado com carinho.</p>
        <p><strong>Cliente:</strong> {{ lastOrder.name }}</p>
        <p><strong>Endereço:</strong> {{ lastOrder.address }}</p>
        <p><strong>Total pago:</strong> R$ {{ lastOrder.total.toFixed(2) }}</p>
        <NuxtLink to="/" class="primary-btn">Novo pedido</NuxtLink>
      </div>

      <form v-else @submit.prevent="submitOrder" class="payment-form">
        <label>
          Nome
          <input v-model="form.name" required placeholder="Seu nome" />
        </label>
        <label>
          WhatsApp
          <input v-model="form.phone" required placeholder="(11) 99999-9999" />
        </label>
        <label>
          Endereço
          <input v-model="form.address" required placeholder="Rua, número e complemento" />
        </label>

        <label>
          Forma de pagamento
          <select v-model="paymentMethod">
            <option value="PIX">PIX</option>
            <option value="Cartão">Cartão</option>
            <option value="Dinheiro">Dinheiro</option>
          </select>
        </label>

        <div class="summary-box">
          <div class="summary-row">
            <span>Subtotal</span>
            <strong>R$ {{ subtotal.toFixed(2) }}</strong>
          </div>
          <div class="summary-row">
            <span>Entrega</span>
            <strong>R$ {{ deliveryFee.toFixed(2) }}</strong>
          </div>
          <div class="summary-row total">
            <span>Total</span>
            <strong>R$ {{ total.toFixed(2) }}</strong>
          </div>
        </div>

        <button class="primary-btn" type="submit">Confirmar pedido</button>
      </form>
    </section>
  </main>
</template>

<style scoped>
.page {
  min-height: 100vh;
  background: linear-gradient(135deg, #eef9ff, #fdf2f8);
  padding: 24px 16px;
  color: #1f2937;
}
.card {
  max-width: 860px;
  margin: 0 auto;
  background: white;
  border-radius: 24px;
  padding: 24px;
  box-shadow: 0 14px 40px rgba(15, 23, 42, 0.08);
}
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: 20px;
}
.eyebrow {
  margin: 0 0 4px;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  font-size: 0.78rem;
  color: #db2777;
  font-weight: 700;
}
.ghost-link {
  color: #6b7280;
  text-decoration: none;
  font-weight: 700;
}
.payment-form {
  display: grid;
  gap: 14px;
}
label {
  display: grid;
  gap: 6px;
  font-weight: 600;
}
input, select {
  border: 1px solid #d1d5db;
  border-radius: 12px;
  padding: 10px 12px;
  font-size: 1rem;
}
.summary-box {
  border: 1px solid #f3e8ff;
  background: #fdfbff;
  border-radius: 16px;
  padding: 14px;
  display: grid;
  gap: 8px;
}
.summary-row {
  display: flex;
  justify-content: space-between;
}
.total {
  padding-top: 8px;
  border-top: 1px solid #e5e7eb;
}
.primary-btn {
  display: inline-flex;
  justify-content: center;
  width: fit-content;
  text-decoration: none;
  border: 0;
  background: linear-gradient(135deg, #7c3aed, #2563eb);
  color: white;
  padding: 10px 16px;
  border-radius: 999px;
  cursor: pointer;
  font-weight: 700;
}
.success-card {
  border: 1px solid #dcfce7;
  background: #f0fdf4;
  border-radius: 16px;
  padding: 18px;
  display: grid;
  gap: 6px;
}
</style>
