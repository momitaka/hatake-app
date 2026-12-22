-- TSK-115/116 第2段階: 匿名アクセスを閉じる。
-- 適用の前提: ログイン版を公開し、本人の全端末でログインと保存を確認済みであること。
-- 戻す場合: supabase/rollback/20261223_tsk115_rollback.sql

BEGIN;

ALTER TABLE public.app_data ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.app_data FROM anon;
REVOKE ALL ON public.app_data FROM authenticated;
GRANT SELECT, UPDATE ON public.app_data TO authenticated;

DROP POLICY "harvest photos: app_data anon rw" ON storage.objects;

COMMIT;
