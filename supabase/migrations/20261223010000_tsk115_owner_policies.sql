-- TSK-115/116 第1段階: 個人版の本人アカウント向けの許可を「追加」する(ログイン版の公開前に適用)。
-- 既存の匿名アクセスは変えないので、適用しても今の動きは変わらない。
-- app_dataはまだRLS無効のため、app_dataのポリシーは第2段階でRLSを有効にするまで効かない。
-- 本人 = public.users.role が platform_admin のアカウント(auth.users.id を固定で指定)。

CREATE POLICY "app_data: owner select"
  ON public.app_data FOR SELECT TO authenticated
  USING ((SELECT auth.uid()) = '2ccb2855-7572-4109-b7be-e0138931547d'::uuid);

CREATE POLICY "app_data: owner update"
  ON public.app_data FOR UPDATE TO authenticated
  USING ((SELECT auth.uid()) = '2ccb2855-7572-4109-b7be-e0138931547d'::uuid)
  WITH CHECK ((SELECT auth.uid()) = '2ccb2855-7572-4109-b7be-e0138931547d'::uuid);

CREATE POLICY "harvest photos: app_data owner rw"
  ON storage.objects FOR ALL TO authenticated
  USING (
    bucket_id = 'harvest-photos'
    AND (storage.foldername(name))[1] = 'app_data'
    AND (SELECT auth.uid()) = '2ccb2855-7572-4109-b7be-e0138931547d'::uuid
  )
  WITH CHECK (
    bucket_id = 'harvest-photos'
    AND (storage.foldername(name))[1] = 'app_data'
    AND (SELECT auth.uid()) = '2ccb2855-7572-4109-b7be-e0138931547d'::uuid
  );

-- 開発モード(?dev=1)の行。無いと読み込みが0件になり「権限なし」扱いになる
INSERT INTO public.app_data (id, data, updated_at) VALUES ('main_dev', '{}'::jsonb, now())
  ON CONFLICT (id) DO NOTHING;
