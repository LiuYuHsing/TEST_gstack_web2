-- Initial Categories & Demo Products for Fertilizers
-- Note: This is a simplified seed for Phase 1.1

-- You can run this in Supabase SQL Editor

-- 1. Create a dummy product table for reference (real product flow starts in Phase 1.2)
create table if not exists products (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  description text,
  price decimal not null,
  stock int default 0,
  category text,
  tags jsonb, -- {crop: 'tea', cycle: 'growth', symptom: 'yellowing'}
  image_url text,
  created_at timestamp with time zone default now()
);

-- 2. Seed initial demo data
insert into products (name, description, price, stock, category, tags, image_url)
values 
('高山茶專用強效肥', '針對台灣高山茶葉設計，提升茶菁品質，富含微量元素。', 1200, 50, '茶葉專用', '{"crop": ["tea"], "cycle": ["growth"], "npk": [20, 5, 10]}', 'https://images.unsplash.com/photo-1544733422-251e532ca221?auto=format&fit=crop&q=80&w=400'),
('柑橘著果精華', '促進花芽分化，提升著果率，預防落果。', 850, 30, '果樹專用', '{"crop": ["citrus"], "cycle": ["flowering"], "npk": [10, 30, 15]}', 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5c?auto=format&fit=crop&q=80&w=400'),
('作物黃化救星 (微量元素)', '解決葉片黃化、生長遲緩問題，即刻補足所需養分。', 500, 100, '救急液肥', '{"crop": ["all"], "symptom": ["yellowing"], "npk": [5, 5, 5]}', 'https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&q=80&w=400');
