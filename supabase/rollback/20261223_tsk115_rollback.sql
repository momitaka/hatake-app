-- TSK-115/116 第2段階(20261223020000)を取り消し、匿名アクセスできる状態に戻す。
-- 誰でも読み書き・削除できる状態に戻るので、原因を直したら第2段階を適用し直すこと。
-- 第1段階で追加した本人向けの許可は残す(害は無い)。

BEGIN;

ALTER TABLE public.app_data DISABLE ROW LEVEL SECURITY;

GRANT ALL ON public.app_data TO anon, authenticated;

CREATE POLICY "harvest photos: app_data anon rw"
  ON storage.objects FOR ALL TO anon
  USING (bucket_id = 'harvest-photos' AND (storage.foldername(name))[1] = 'app_data')
  WITH CHECK (bucket_id = 'harvest-photos' AND (storage.foldername(name))[1] = 'app_data');

COMMIT;
