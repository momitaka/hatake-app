-- 新規レシピの監修者取り分の初期値を70%から80%に変更する(2026-12-19決定:一律80%)。
-- 既存のレシピ行は変更しない(新規作成分から適用)。
-- 取り分はレシピ単位の列のまま残すので、将来レシピごとに率を変えることも可能。
ALTER TABLE public.recipes
  ALTER COLUMN creator_share_percent SET DEFAULT 80;
