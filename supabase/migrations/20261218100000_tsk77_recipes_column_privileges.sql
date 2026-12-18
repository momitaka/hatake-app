-- ================================================================
-- TSK-77: 公開レシピの購入物(動画URL・工程表等)が購入前に取得できる状態の是正
-- 2026-12-18
--
-- 【問題】recipes のSELECTポリシーは is_published=true のみで列の制限が無く、
--   anonキーで REST API を直接叩くと reference_video_url / phases /
--   basic_info / regional_schedule が購入前に誰でも取得できた。
--
-- 【対応】行の制限(公開済みのみ)は既存ポリシーのまま、列単位のSELECT権限で分ける。
--   - anon / authenticated からテーブル全体のSELECT権限を取り上げる
--   - 購入前に見せてよい列(カード表示用)だけ付け直す
--   - 購入物の列は購入時に user_recipes へコピー済み。購入処理は
--     purchase-recipe(service_role)が行うため影響しない
--   - サムネイルは動画URLから作ると動画IDが露出するため、監修者が登録する
--     自前画像のURL(thumbnail_url)を新設する。既存行は NULL(自動では埋めない)
--
-- 【注意】anon/authenticated は select=* や購入物の列の指定が権限エラー(42501)になる。
-- ================================================================

ALTER TABLE recipes ADD COLUMN IF NOT EXISTS thumbnail_url TEXT;

REVOKE SELECT ON recipes FROM anon, authenticated;

GRANT SELECT (
  id, creator_id, veg_key, name, family, emoji, grow_method, season,
  price_jpy, sale_price_jpy, sale_starts_at, sale_ends_at,
  is_published, published_at, created_at, updated_at, thumbnail_url
) ON recipes TO anon, authenticated;
