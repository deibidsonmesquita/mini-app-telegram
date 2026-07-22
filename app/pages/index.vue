<script setup lang="ts">
import { menuItems } from '~/utils/menu'
import { useCart } from '~/composables/useCart'
import '~/assets/css/index-page.css'

useHead({
  title: 'Cardápio • Mini App'
})

const { addToCart, totalItems, subtotal } = useCart()
const selectedCategory = ref('Todos')
const categories = ['Todos', ...new Set(menuItems.map((item) => item.category))]

const filteredItems = computed(() => {
  if (selectedCategory.value === 'Todos') {
    return menuItems
  }

  return menuItems.filter((item) => item.category === selectedCategory.value)
})
</script>

<template>
  <main class="home-page">
    <section class="hero-card">
      <div>
        <p class="eyebrow">Mini App Telegram</p>
        <h1>Cardápio digital</h1>
        <p class="description">Escolha seus itens, acompanhe o carrinho e finalize a compra sem sair do chat.</p>
      </div>

      <div class="hero-actions">
        <NuxtLink to="/carrinho" class="cart-link">
          Carrinho · {{ totalItems }} itens
        </NuxtLink>
        <span class="subtotal">Total R$ {{ subtotal.toFixed(2) }}</span>
      </div>
    </section>

    <section class="filters">
      <button v-for="category in categories" :key="category" class="chip"
        :class="{ active: selectedCategory === category }" @click="selectedCategory = category">
        {{ category }}
      </button>
    </section>

    <section class="menu-grid">
      <article v-for="item in filteredItems" :key="item.id" class="menu-card">
        <NuxtLink :to="`/item/${item.id}`" class="menu-image-link" aria-label="Ver detalhes de {{ item.name }}">
          <div class="menu-image">
            <span class="emojis">{{ item.emoji }}</span>
          </div>
        </NuxtLink>

        <div class="menu-bottom">
          <strong>R$ {{ item.price.toFixed(2) }}</strong>
          <button class="add-btn" @click.stop.prevent="addToCart(item)">Adicionar</button>
        </div>
      </article>
    </section>
  </main>
</template>

<style scoped>
.emojis {
  font-size: 4.5rem;
  line-height: 1;
}
</style>
