<script setup lang="ts">
import { menuItems } from '~/utils/menu'
import { useCart } from '~/composables/useCart'

const route = useRoute()
const { addToCart } = useCart()

const item = computed(() => menuItems.find((entry) => entry.id === route.params.id))

useHead(() => ({
  title: item.value ? `${item.value.name} • Mini App` : 'Item não encontrado • Mini App'
}))
</script>

<template>
  <main v-if="item" class="item-page">
    <NuxtLink to="/" class="back-link">← Voltar</NuxtLink>

    <section class="item-card">
      <div class="item-image">
        <span class="emoji">{{ item.emoji }}</span>
      </div>

      <div class="item-content">
        <p class="eyebrow">{{ item.category }}</p>
        <h1>{{ item.name }}</h1>
        <p class="description">{{ item.description }}</p>

        <div class="item-footer">
          <strong>R$ {{ item.price.toFixed(2) }}</strong>
          <button class="add-btn" @click="addToCart(item)">Adicionar</button>
        </div>
      </div>
    </section>
  </main>

  <main v-else class="item-page">
    <NuxtLink to="/" class="back-link">← Voltar</NuxtLink>
    <section class="item-card empty-state">
      <h1>Item não encontrado</h1>
      <p>Este produto não está disponível no cardápio.</p>
    </section>
  </main>
</template>

<style scoped>
.item-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #f7f3ff, #eef7ff);
  padding: 18px 14px 32px;
  color: #111827;
}

.back-link {
  display: inline-block;
  margin-bottom: 14px;
  color: #6d28d9;
  font-weight: 700;
  text-decoration: none;
}

.item-card {
  max-width: 760px;
  margin: 0 auto;
  background: white;
  border-radius: 20px;
  padding: 16px;
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.06);
  display: grid;
  gap: 16px;
}

.item-image {
  border-radius: 16px;
  background: linear-gradient(135deg, #f5ebff, #e8f2ff);
  min-height: 220px;
  display: grid;
  place-items: center;
}

.emoji {
  font-size: 4rem;
}

.eyebrow {
  margin: 0 0 6px;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  font-size: 0.75rem;
  color: #7c3aed;
  font-weight: 700;
}

h1 {
  margin: 0 0 8px;
  font-size: 1.4rem;
}

.description {
  margin: 0 0 16px;
  color: #6b7280;
  line-height: 1.5;
}

.item-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.add-btn {
  border: 0;
  background: linear-gradient(135deg, #7c3aed, #2563eb);
  color: white;
  padding: 8px 12px;
  border-radius: 999px;
  font-weight: 700;
  cursor: pointer;
}

.empty-state {
  text-align: center;
}
</style>
