export default defineNuxtRouteMiddleware(async () => {
  // Pemeriksaan autentikasi dilakukan di browser.
  if (import.meta.server) {
    return;
  }

  const { admin, fetchAdmin } = useAdminAuth();

  if (!admin.value) {
    const authenticated = await fetchAdmin();

    if (!authenticated) {
      return navigateTo("/login");
    }
  }
});
