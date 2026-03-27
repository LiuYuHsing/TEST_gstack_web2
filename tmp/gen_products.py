import random
import json

# Category mapping to local images
CATEGORY_MAP = {
    '茶葉專用': {
        'crops': ['tea'],
        'cycles': ['growth', 'production', 'dormant'],
        'image': '/demo/tea_fertilizer.png',
        'desc_base': '針對精品高山茶研發之契作配方，提升茶菁品質。'
    },
    '果樹專用': {
        'crops': ['citrus'],
        'cycles': ['flowering', 'fruit_expansion', 'post_harvest'],
        'image': '/demo/fruit_fertilizer.png',
        'desc_base': '促進果實肥大與甜度提昇，果樹生命週期必備養分。'
    },
    '蔬菜專用': {
        'crops': ['leafy_greens'],
        'cycles': ['seedling', 'rapid_growth'],
        'image': '/demo/veg_fertilizer.png',
        'desc_base': '極速生長配方，確保葉片厚實翠綠，縮短採收週期。'
    },
    '救急液肥': {
        'crops': ['all'],
        'cycles': ['any'],
        'image': '/demo/emergency_fertilizer.png',
        'desc_base': '分子級救急修復方案，針對黃化、弱化植株快速補肥。'
    },
    '通用型': {
        'crops': ['all'],
        'cycles': ['any'],
        'image': '/demo/general_fertilizer.png',
        'desc_base': '平衡配方，維持地力與植株長年健康，萬用首選。'
    },
    '花卉專用': {
        'crops': ['flowers'],
        'cycles': ['blooming'],
        'image': '/demo/flower_fertilizer.png',
        'desc_base': '極致催花方案，延長花期並增強色彩飽和度。'
    },
    '土壤改良': {
        'crops': ['all'],
        'cycles': ['soil'],
        'image': '/demo/soil_fertilizer.png',
        'desc_base': '優化泥土微生態，活化根系生長空間，提升長期肥力。'
    }
}

prefixes = ['強效', '極上', '精品', '專業', '高純度', '長效', '瞬效', '尊爵', '大地', '分子級']
suffixes = ['葉面肥', '基肥', '追肥', '活性液', '營養劑', '精華', '平衡肥', '著果肥', '抗性肥']
levels = ['', ' Pro', ' Ultra', ' Signature', ' Gold', ' Platinum']

products = []

# Special 1: 強效葉面肥 (生長期) - user requested
products.append({
    'name': '強效葉面肥 (生長期專用)',
    'description': '專為果樹生長期設計，提升葉片光合作用效率，分子級營養直達葉脈。',
    'price': 200.00,
    'stock': 500,
    'category': '果樹專用',
    'tags': json.dumps({"crop": ["citrus"], "cycle": ["growth"], "npk": [20, 10, 10]}, ensure_ascii=False),
    'image_url': '/demo/fruit_fertilizer.png'
})

# Special 2: 強效葉面肥 Pro (植株修復) - user requested
products.append({
    'name': '強效葉面肥 Pro (植株修復)',
    'description': '針對弱化、黃化或受損植株設計之緊急修復方案，快速補足微量元素。',
    'price': 450.00,
    'stock': 200,
    'category': '救急液肥',
    'tags': json.dumps({"crop": ["all"], "symptom": ["weakness"], "npk": [10, 10, 10]}, ensure_ascii=False),
    'image_url': '/demo/emergency_fertilizer.png'
})

categories = list(CATEGORY_MAP.keys())

for i in range(1, 99):
    cat_name = random.choice(categories)
    info = CATEGORY_MAP[cat_name]
    
    name = f"{random.choice(prefixes)}{random.choice(suffixes)}{random.choice(levels)}"
    price = random.randint(300, 3500)
    stock = random.randint(50, 1000)
    
    n = random.randint(5, 30)
    p = random.randint(5, 30)
    k = random.randint(5, 30)
    
    cycle = random.choice(info['cycles'])
    
    tags = {
        'crop': info['crops'],
        'cycle': cycle,
        'npk': [n, p, k]
    }
    
    products.append({
        'name': f"{name} #{i}",
        'description': f"{info['desc_base']} 適用於 {info['crops'][0]} 之 {cycle} 階段。",
        'price': float(price),
        'stock': stock,
        'category': cat_name,
        'tags': json.dumps(tags, ensure_ascii=False),
        'image_url': info['image']
    })

with open('tmp/products_data.sql', 'w', encoding='utf-8') as f:
    f.write("-- 2. Create Demo Products (100 items with local images)\n")
    f.write("TRUNCATE public.products RESTART IDENTITY CASCADE;\n\n")
    f.write("INSERT INTO public.products (name, description, price, stock, category, tags, image_url) VALUES\n")
    for i, p in enumerate(products):
        comma = "," if i < len(products) - 1 else ";"
        name_esc = p['name'].replace("'", "''")
        desc_esc = p['description'].replace("'", "''")
        tags_esc = p['tags'].replace("'", "''")
        f.write(f"('{name_esc}', '{desc_esc}', {p['price']}, {p['stock']}, '{p['category']}', '{tags_esc}', '{p['image_url']}'){comma}\n")
