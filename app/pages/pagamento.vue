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
  <main class="min-h-screen bg-gradient-to-br from-blue-50 to-pink-50 p-4 text-gray-800">
    <section class="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-6">
      <div class="flex justify-between items-center gap-4 mb-5">
        <div>
          <p class="uppercase tracking-widest text-xs font-bold text-pink-600 mb-1">Última etapa</p>
          <h1 class="text-3xl font-bold text-gray-900">Pagamento</h1>
        </div>
        <NuxtLink to="/" class="text-gray-600 hover:text-gray-800 font-bold text-sm">Voltar</NuxtLink>
      </div>

      <div v-if="orderPlaced && lastOrder" class="border border-green-200 bg-green-50 rounded-2xl p-4 grid gap-2">
        <h2 class="text-xl font-bold text-green-700">Pedido confirmado!</h2>
        <p class="text-gray-700">Seu pedido {{ orderNumber }} foi recebido e será preparado com carinho.</p>
        <p class="text-gray-700"><strong>Cliente:</strong> {{ lastOrder.name }}</p>
        <p class="text-gray-700"><strong>Endereço:</strong> {{ lastOrder.address }}</p>
        <p class="text-gray-700"><strong>Total pago:</strong> R$ {{ lastOrder.total.toFixed(2) }}</p>
        <NuxtLink to="/" class="mt-3 bg-purple-600 text-white px-4 py-2 rounded-full text-center text-sm font-semibold hover:bg-purple-700 transition-colors">Novo pedido</NuxtLink>
      </div>

      <form v-else @submit.prevent="submitOrder" class="grid gap-4">
        <label class="grid gap-1 font-semibold">
          Nome
          <input v-model="form.name" required placeholder="Seu nome" class="border border-gray-300 rounded-xl p-3 text-base focus:ring-2 focus:ring-purple-400 focus:border-transparent outline-none" />
        </label>
        <label class="grid gap-1 font-semibold">
          WhatsApp
          <input v-model="form.phone" required placeholder="(11) 99999-9999" class="border border-gray-300 rounded-xl p-3 text-base focus:ring-2 focus:ring-purple-400 focus:border-transparent outline-none" />
        </label>
        <label class="grid gap-1 font-semibold">
          Endereço
          <input v-model="form.address" required placeholder="Rua, número e complemento" class="border border-gray-300 rounded-xl p-3 text-base focus:ring-2 focus:ring-purple-400 focus:border-transparent outline-none" />
        </label>

        <label class="grid gap-1 font-semibold">
          Forma de pagamento
          <select v-model="paymentMethod" class="border border-gray-300 rounded-xl p-3 text-base focus:ring-2 focus:ring-purple-400 focus:border-transparent outline-none">
            <option value="PIX">PIX</option>
            <option value="Cartão">Cartão</option>
            <option value="Dinheiro">Dinheiro</option>
          </select>
        </label>

        <div class="border border-purple-200 bg-purple-50 rounded-2xl p-4 grid gap-2">
          <div class="flex justify-between text-gray-700">
            <span>Subtotal</span>
            <strong>R$ {{ subtotal.toFixed(2) }}</strong>
          </div>
          <div class="flex justify-between text-gray-700">
            <span>Entrega</span>
            <strong>R$ {{ deliveryFee.toFixed(2) }}</strong>
          </div>
          <div class="flex justify-between text-lg font-bold text-gray-900 pt-2 border-t border-gray-200">
            <span>Total</span>
            <strong>R$ {{ total.toFixed(2) }}</strong>
          </div>
        </div>

        <button class="bg-purple-600 text-white px-4 py-3 rounded-full text-center text-lg font-semibold hover:bg-purple-700 transition-colors" type="submit">Confirmar pedido</button>
      </form>
    </section>
  </main>
</template>
