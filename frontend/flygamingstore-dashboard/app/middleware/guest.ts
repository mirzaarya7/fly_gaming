export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) {
    return;
  }

  const { admin, fetchAdmin } = useAdminAuth();

  if (!admin.value) {
    await fetchAdmin();
  }

  if (admin.value) {
    return navigateTo("/dashboard");
  }
});