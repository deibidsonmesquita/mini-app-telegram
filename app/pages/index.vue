<script setup lang="ts">
import { menuItems } from '~/utils/menu'
import { useCart } from '~/composables/useCart'

useHead({
  title: 'Cardápio • Mini App'
})

// Importa 'cart' e 'updateQuantity' do composable useCart
const { cart, addToCart, updateQuantity, totalItems, subtotal } = useCart()
const selectedCategory = ref('Todos')
const categories = ['Todos', ...new Set(menuItems.map((item) => item.category))]

const filteredItems = computed(() => {
  if (selectedCategory.value === 'Todos') {
    return menuItems
  }

  return menuItems.filter((item) => item.category === selectedCategory.value)
})

// Função para obter a quantidade de um item no carrinho
const getItemQuantity = (itemId: string) => {
  const cartItem = cart.value.find(item => item.id === itemId)
  return cartItem ? cartItem.quantity : 0
}
</script>

<template>
  <main class="min-h-screen bg-linear-to-br from-purple-50 to-blue-50 p-4 text-gray-800">
    <section class="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-6 mb-6">
      <div>
        <p class="text-xs uppercase tracking-widest font-bold text-orange-400 mb-1">Mini App Telegram</p>
        <h1 class="text-3xl font-bold text-gray-900">Cardápio digital</h1>
        <p class="text-gray-600 mt-2">Escolha seus itens, acompanhe o carrinho e finalize a compra sem sair do chat.</p>
      </div>

      <div class="flex items-center justify-between mt-4">
        <NuxtLink to="/carrinho" class="bg-orange-400 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-orange-600 transition-colors">
          Carrinho · {{ totalItems }} itens
        </NuxtLink>
        <span class="text-lg font-bold text-gray-800">Total R$ {{ subtotal.toFixed(2) }}</span>
      </div>
    </section>

    <section class="max-w-4xl mx-auto flex flex-wrap gap-2 mb-6">
      <button v-for="category in categories" :key="category"
        class="px-4 py-2 rounded-full text-sm font-semibold transition-colors"
        :class="{ 'bg-orange-400 text-white hover:bg-orange-600': selectedCategory === category, 'bg-gray-200 text-gray-700 hover:bg-gray-300': selectedCategory !== category }"
        @click="selectedCategory = category">
        {{ category }}
      </button>
    </section>

    <section class="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <article v-for="item in filteredItems" :key="item.id" class="bg-white rounded-xl shadow-md overflow-hidden">
        <NuxtLink :to="`/item/${item.id}`" class="block" aria-label="Ver detalhes de {{ item.name }}">
          <div class="flex items-center justify-center h-32 bg-gray-100 rounded-t-xl">
            <span class="text-7xl leading-none">{{ item.emoji }}</span>
          </div>
        </NuxtLink>

        <div class="p-3">
          <h3 class="font-semibold text-gray-900">{{ item.name }}</h3>
          <p class="text-sm text-gray-600 line-clamp-2">{{ item.description }}</p>
        </div>

        <div class="flex items-center justify-between p-3 border-t border-gray-100">
          <strong class="text-lg font-bold text-gray-800">R$ {{ item.price.toFixed(2) }}</strong>

          <!-- Lógica condicional para mostrar botão "Adicionar" ou controles de quantidade -->
          <div v-if="getItemQuantity(item.id) === 0">
            <button class="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold hover:bg-green-600 transition-colors"
              @click.stop.prevent="addToCart(item)">Adicionar</button>
          </div>
          <div v-else class="flex items-center space-x-2">
            <button class="bg-orange-200 text-gray-700 px-3 py-1 rounded-full text-sm font-bold hover:bg-gray-300 transition-colors"
              @click.stop.prevent="updateQuantity(item.id, -1)">-</button>
            <span class="font-semibold">{{ getItemQuantity(item.id) }}</span>
            <button class="bg-orange-200 text-gray-700 px-3 py-1 rounded-full text-sm font-bold hover:bg-gray-300 transition-colors"
              @click.stop.prevent="updateQuantity(item.id, 1)">+</button>
          </div>
        </div>
      </article>
    </section>
  </main>
</template>
