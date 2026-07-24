<script setup lang="ts">
useHead({
  title: 'Carrinho • Mini App'
})

const { cart, subtotal, totalItems, updateQuantity, removeFromCart } = useCart()
const deliveryFee = computed(() => (subtotal.value > 0 ? 4.9 : 0))
const total = computed(() => subtotal.value + deliveryFee.value)
</script>

<template>
  <main class="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-4 text-gray-800">
    <section class="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-6">
      <div class="flex justify-between items-center gap-3 mb-5">
        <div>
          <p class="uppercase tracking-widest text-xs font-bold text-purple-700 mb-1">Seu pedido</p>
          <h1 class="text-3xl font-bold text-gray-900">Carrinho</h1>
        </div>
        <NuxtLink to="/" class="text-gray-600 hover:text-gray-800 font-bold text-sm">Voltar ao cardápio</NuxtLink>
      </div>

      <div v-if="cart.length === 0" class="p-6 text-center border-2 border-dashed border-gray-300 rounded-2xl">
        <p class="text-gray-700">Seu carrinho está vazio.</p>
        <NuxtLink to="/" class="inline-block mt-3 bg-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-purple-700 transition-colors">Escolher itens</NuxtLink>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="md:col-span-2 grid gap-3">
          <article v-for="item in cart" :key="item.id" class="flex justify-between items-center gap-3 border border-purple-100 bg-purple-50 rounded-2xl p-4">
            <div>
              <h3 class="text-lg font-semibold text-gray-900">{{ item.emoji }} {{ item.name }}</h3>
              <p class="text-gray-700">R$ {{ item.price.toFixed(2) }}</p>
            </div>

            <div class="flex items-center gap-3">
              <div class="flex items-center gap-2 border border-purple-200 rounded-full px-2 py-1">
                <button class="text-lg font-bold text-gray-700 hover:text-gray-900" @click="updateQuantity(item.id, -1)">−</button>
                <span class="font-semibold text-gray-800">{{ item.quantity }}</span>
                <button class="text-lg font-bold text-gray-700 hover:text-gray-900" @click="updateQuantity(item.id, 1)">+</button>
              </div>
              <button class="text-red-600 hover:text-red-800 font-bold text-sm" @click="removeFromCart(item.id)">Remover</button>
            </div>
          </article>
        </div>

        <aside class="md:col-span-1 flex flex-col gap-3 border border-purple-100 bg-purple-50 rounded-2xl p-4">
          <h2 class="text-xl font-bold text-gray-900">Resumo</h2>
          <div class="flex justify-between text-gray-700">
            <span>{{ totalItems }} itens</span>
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
          <NuxtLink to="/pagamento" class="mt-3 bg-blue-600 text-white px-4 py-2 rounded-full text-center text-sm font-semibold hover:bg-purple-700 transition-colors">Finalizar pedido</NuxtLink>
        </aside>
      </div>
    </section>
  </main>
</template>
