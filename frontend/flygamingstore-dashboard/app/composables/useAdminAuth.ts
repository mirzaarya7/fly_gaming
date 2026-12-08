interface AdminProfile {
  id: number;
  username: string;
}

interface AdminApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

interface AdminCredentials {
  username: string;
  password: string;
}

interface AdminLoginData {
  token: string;
  admin: AdminProfile;
}

function getErrorMessage(
  error: unknown,
  fallback: string
): string {
  if (typeof error === "object" && error !== null && "data" in error) {
    const data = (
      error as { data?: { message?: unknown } }
    ).data;

    if (typeof data?.message === "string") {
      return data.message;
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
}

export function useAdminAuth() {
  const config = useRuntimeConfig();

  const apiBase = String(config.public.apiBase).replace(/\/$/, "");

  const admin = useState<AdminProfile | null>(
    "admin-auth-profile",
    () => null
  );

  const pending = useState(
    "admin-auth-pending",
    () => false
  );

  const authError = useState<string | null>(
    "admin-auth-error",
    () => null
  );

  // Penyimpanan token autentikasi.
  const accessToken = useCookie<string | null>(
    "flygaming_admin_token",
    {
      default: () => null,
      maxAge: 60 * 60 * 24 * 7,
      sameSite: "lax",
      secure: import.meta.env.PROD,
      path: "/",
    }
  );

  // Login administrator.
  async function login(
    credentials: AdminCredentials
  ): Promise<boolean> {
    pending.value = true;
    authError.value = null;

    try {
      const response = await $fetch<
        AdminApiResponse<AdminLoginData>
      >(`${apiBase}/api/v1/login`, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: credentials,
      });

      accessToken.value = response.data.token;
      admin.value = response.data.admin;

      return true;
    } catch (error: unknown) {
      accessToken.value = null;
      admin.value = null;

      authError.value = getErrorMessage(
        error,
        "Login gagal. Silakan coba kembali."
      );

      return false;
    } finally {
      pending.value = false;
    }
  }

  // Memeriksa autentikasi administrator.
  async function fetchAdmin(): Promise<boolean> {
    const token = accessToken.value;

    if (!token) {
      admin.value = null;
      return false;
    }

    if (admin.value) {
      return true;
    }

    try {
      const response = await $fetch<
        AdminApiResponse<AdminProfile>
      >(`${apiBase}/api/v1/me`, {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      admin.value = response.data;

      return true;
    } catch {
      accessToken.value = null;
      admin.value = null;

      return false;
    }
  }

  // Logout administrator.
  async function logout(): Promise<boolean> {
    pending.value = true;
    authError.value = null;

    const token = accessToken.value;

    try {
      if (token) {
        await $fetch(`${apiBase}/api/v1/logout`, {
          method: "POST",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
      }

      accessToken.value = null;
      admin.value = null;

      return true;
    } catch (error: unknown) {
      authError.value = getErrorMessage(
        error,
        "Logout gagal. Silakan coba kembali."
      );

      return false;
    } finally {
      pending.value = false;
    }
  }

  return {
    admin,
    pending,
    authError,
    login,
    fetchAdmin,
    logout,
  };
}