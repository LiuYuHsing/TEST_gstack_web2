const SUPABASE_URL = 'https://pkxvactnqjxesvxpveqe.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBreHZhY3RucWp4ZXN2eHB2ZXFlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ1MjkzNDgsImV4cCI6MjA5MDEwNTM0OH0.mfgHIQ8ArIcZFoK4qkzDG7z-YrsSa5g3eq8Dewg0VV0';

const products = [
  {
    name: '高山精品茶 · 生長之源',
    description: '針對高山茶萌芽期設計，極速補充氮素，催發嫩綠芽尖。',
    price: 1500,
    stock: 24,
    category: '茶葉專用',
    tags: { crop: ['tea'], cycle: ['growth'], npk: [20, 5, 10] },
    image_url: 'https://images.unsplash.com/photo-1544733422-251e532ca221?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: '黃金柑橘 · 開花契機',
    description: '高磷配方促進花芽肥大，確保花期整齊，提升著果穩定度。',
    price: 980,
    stock: 15,
    category: '果樹專用',
    tags: { crop: ['citrus'], cycle: ['flowering', 'growth'], npk: [10, 30, 15] },
    image_url: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5c?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: '雨後救星 · 分子修復液',
    description: '降雨後快速修復根系應激，預防黃化，即刻恢復生長動能。',
    price: 600,
    stock: 100,
    category: '救急液肥',
    tags: { crop: ['all'], symptom: ['yellowing'], npk: [5, 5, 5] },
    image_url: 'https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: '大地深層 · 土壤改良劑',
    description: '長效調整土壤酸鹼與結構，建構永續豐收的地基。',
    price: 1200,
    stock: 8,
    category: '土壤改良',
    tags: { crop: ['all'], cycle: ['dormant'], npk: [0, 10, 20] },
    image_url: 'https://images.unsplash.com/photo-1599933310631-db6689d0429a?auto=format&fit=crop&q=80&w=600'
  }
];

async function seed() {
  console.log('Seeding products...');
  for (const product of products) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/products`, {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': `Bearer ${SUPABASE_KEY}`,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify(product)
    });
    if (res.ok) {
      console.log(`Successfully seeded: ${product.name}`);
    } else {
      console.error(`Failed to seed: ${product.name}`, await res.text());
    }
  }
}

seed();
