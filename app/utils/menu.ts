export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: string
  emoji: string
}

export const menuItems: MenuItem[] = [
  {
    id: 'sanduiche',
    name: 'Sanduíche de frango',
    description: 'Pão artesanal, frango desfiado, salada e molho especial.',
    price: 24.9,
    category: 'Pratos',
    emoji: '🥪'
  },
  {
    id: 'burger',
    name: 'Burger duplo',
    description: 'Dois hambúrgueres, queijo, cebola caramelizada e molho da casa.',
    price: 31.9,
    category: 'Pratos',
    emoji: '🍔'
  },
  {
    id: 'salada',
    name: 'Salada tropical',
    description: 'Mix de folhas, manga, castanhas e vinagrete cítrico.',
    price: 18.9,
    category: 'Saudável',
    emoji: '🥗'
  },
  {
    id: 'pizza',
    name: 'Pizza de calabresa',
    description: 'Molho especial, queijo e calabresa em massa crocante.',
    price: 39.9,
    category: 'Pratos',
    emoji: '🍕'
  },
  {
    id: 'cafe',
    name: 'Café gelado',
    description: 'Café espresso, leite e cobertura de caramelo.',
    price: 12.5,
    category: 'Bebidas',
    emoji: '☕'
  },
  {
    id: 'sorvete',
    name: 'Sorvete de coco',
    description: 'Porção cremosa com calda de frutas vermelhas.',
    price: 14.9,
    category: 'Sobremesas',
    emoji: '🍦'
  }
]
