import { Category, Location, MenuItem, LocalizedString } from './types';

export const LOCATIONS: Location[] = [
  {
    id: 'loc-1',
    name: 'Лампата Lozenets',
    address: 'ul. "Golo Bardo" 4, 1407 Sofia',
    phone: '+359 88 920 2225',
    coordinates: { lat: 42.6698, lng: 23.3225 }
  },
  {
    id: 'loc-2',
    name: 'Лампата Center',
    address: 'ul. "Neofit Rilski" 49, 1000 Sofia',
    phone: '+359 88 987 6543',
    coordinates: { lat: 42.6916, lng: 23.3237 }
  }
];

export const CATEGORY_LABELS: Record<Category, LocalizedString> = {
  [Category.STARTERS]: { en: 'Starters', bg: 'Предястия' },
  [Category.MAINS]: { en: 'Mains', bg: 'Основни' },
  [Category.DESSERTS]: { en: 'Desserts', bg: 'Десерти' },
  [Category.DRINKS]: { en: 'Cocktails & Wines', bg: 'Коктейли и Вина' }
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: { 
      en: 'Smoked Aubergine Tartare', 
      bg: 'Пушен тартар от патладжан' 
    },
    description: { 
      en: 'Roasted walnuts, pomegranate molasses, mint, served with crusty sourdough.', 
      bg: 'Печени орехи, меласа от нар, мента, поднесен с хрупкав квасен хляб.' 
    },
    price: 18,
    category: Category.STARTERS,
    allergens: [
      { en: 'Nuts', bg: 'Ядки' }, 
      { en: 'Gluten', bg: 'Глутен' }
    ]
  },
  {
    id: '2',
    name: { 
      en: 'Crispy Calamari "Flash"', 
      bg: 'Хрупкави калмари "Флаш"' 
    },
    description: { 
      en: 'Fried squid rings with lemon aioli and mild chilli dust.', 
      bg: 'Пържени калмари с лимоново айоли и лек чили прах.' 
    },
    price: 22,
    category: Category.STARTERS,
    highlight: true,
    allergens: [
      { en: 'Molluscs', bg: 'Мекотели' }, 
      { en: 'Eggs', bg: 'Яйца' }, 
      { en: 'Gluten', bg: 'Глутен' }
    ]
  },
  {
    id: '3',
    name: { 
      en: 'Truffle Risotto', 
      bg: 'Ризото с трюфели' 
    },
    description: { 
      en: 'Arborio rice, wild mushrooms, parmesan crisp, and fresh black truffle.', 
      bg: 'Ориз Арборио, диви гъби, пармезанов чипс и пресен черен трюфел.' 
    },
    price: 32,
    category: Category.MAINS,
    allergens: [
      { en: 'Dairy', bg: 'Млечни' }, 
      { en: 'Sulfites', bg: 'Сулфити' }
    ]
  },
  {
    id: '4',
    name: { 
      en: 'Slow-Cooked Lamb Shank', 
      bg: 'Бавно готвен агнешки джолан' 
    },
    description: { 
      en: 'Braised for 8 hours, served with truffle mash and rosemary jus.', 
      bg: 'Задушен за 8 часа, поднесен с трюфелово пюре и сос от розмарин.' 
    },
    price: 45,
    category: Category.MAINS,
    highlight: true,
    allergens: [
      { en: 'Dairy', bg: 'Млечни' }, 
      { en: 'Sulfites', bg: 'Сулфити' }
    ]
  },
  {
    id: '5',
    name: { 
      en: 'Black Angus Ribeye', 
      bg: 'Блек Ангъс Рибай' 
    },
    description: { 
      en: '300g prime cut, grilled asparagus, pepper sauce.', 
      bg: '300гр първокласно месо, гриловани аспержи, пипер сос.' 
    },
    price: 65,
    category: Category.MAINS,
    allergens: [
      { en: 'Dairy', bg: 'Млечни' }
    ]
  },
  {
    id: '6',
    name: { 
      en: 'The Broken Bulb', 
      bg: 'Счупената крушка' 
    },
    description: { 
      en: 'White chocolate sphere, lemon curd, cheesecake crumble, smashed tableside.', 
      bg: 'Сфера от бял шоколад, лимонов крем, чийзкейк крокан, счупена пред вас.' 
    },
    price: 16,
    category: Category.DESSERTS,
    highlight: true,
    allergens: [
      { en: 'Dairy', bg: 'Млечни' }, 
      { en: 'Gluten', bg: 'Глутен' }, 
      { en: 'Eggs', bg: 'Яйца' }
    ]
  },
  {
    id: '7',
    name: { 
      en: 'Midnight Lava Cake', 
      bg: 'Посреднощен лава кейк' 
    },
    description: { 
      en: '70% dark chocolate fondant with vanilla bean ice cream.', 
      bg: '70% фондан от черен шоколад със сладолед ванилия.' 
    },
    price: 14,
    category: Category.DESSERTS,
    allergens: [
      { en: 'Dairy', bg: 'Млечни' }, 
      { en: 'Gluten', bg: 'Глутен' }, 
      { en: 'Eggs', bg: 'Яйца' }
    ]
  },
  {
    id: '8',
    name: { 
      en: 'Edison’s Spark', 
      bg: 'Искрата на Едисон' 
    },
    description: { 
      en: 'Gin, elderflower, prosecco, lemon twist, served smoking.', 
      bg: 'Джин, бъз, просеко, лимонова кора, поднесен димящ.' 
    },
    price: 18,
    category: Category.DRINKS,
    allergens: [
      { en: 'Sulfites', bg: 'Сулфити' }
    ]
  },
  {
    id: '9',
    name: { 
      en: 'Bulgarian Mavrud Reserve', 
      bg: 'Български Мавруд Резерва' 
    },
    description: { 
      en: 'Full-bodied red wine from the Thracian Valley.', 
      bg: 'Плътно червено вино от Тракийската низина.' 
    },
    price: 12,
    category: Category.DRINKS,
    allergens: [
      { en: 'Sulfites', bg: 'Сулфити' }
    ]
  }
];
