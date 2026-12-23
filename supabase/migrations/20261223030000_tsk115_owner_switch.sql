-- TSK-115/116: 個人版の本人アカウントを普段使いのアカウントに切り替える。
-- 旧: 2ccb2855-…（テスト用の管理者アカウント。一般会員のテスト役に移す）
-- 新: 24c53865-…（管理者 platform_admin にする）

BEGIN;

UPDATE public.users SET role = 'platform_admin', updated_at = now()
  WHERE auth_uid = '24c53865-f364-4620-a18d-b93043461901';
UPDATE public.users SET role = 'end_user', updated_at = now()
  WHERE auth_uid = '2ccb2855-7572-4109-b7be-e0138931547d';

ALTER POLICY "app_data: owner select" ON public.app_data
  USING ((SELECT auth.uid()) = '24c53865-f364-4620-a18d-b93043461901'::uuid);

ALTER POLICY "app_data: owner update" ON public.app_data
  USING ((SELECT auth.uid()) = '24c53865-f364-4620-a18d-b93043461901'::uuid)
  WITH CHECK ((SELECT auth.uid()) = '24c53865-f364-4620-a18d-b93043461901'::uuid);

ALTER POLICY "harvest photos: app_data owner rw" ON storage.objects
  USING (
    bucket_id = 'harvest-photos'
    AND (storage.foldername(name))[1] = 'app_data'
    AND (SELECT auth.uid()) = '24c53865-f364-4620-a18d-b93043461901'::uuid
  )
  WITH CHECK (
    bucket_id = 'harvest-photos'
    AND (storage.foldername(name))[1] = 'app_data'
    AND (SELECT auth.uid()) = '24c53865-f364-4620-a18d-b93043461901'::uuid
  );

COMMIT;
