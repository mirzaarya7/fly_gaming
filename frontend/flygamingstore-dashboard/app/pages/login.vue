<script setup lang="ts">
definePageMeta({
  layout: false,
  middleware: "guest",
});

useHead({
  title: "Login Admin | Fly Gaming Store",
});

const { login, pending, authError } = useAdminAuth();

const form = reactive({
  username: "",
  password: "",
});

async function handleLogin() {
  const success = await login({
    username: form.username.trim(),
    password: form.password,
  });

  if (success) {
    await navigateTo("/dashboard");
  }
}
</script>

<template>
  <main
    class="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080d19] px-5 py-12 text-white"
  >
    <!-- Background decoration -->
    <div
      class="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-green-500/10 blur-[100px]"
    />

    <div
      class="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-emerald-500/10 blur-[100px]"
    />

    <div class="relative z-10 w-full max-w-md">
      <!-- BRAND -->
      <div class="mb-8 text-center">
        <div
          class="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-500 text-3xl font-black text-slate-950 shadow-xl shadow-green-500/20"
        >
          F
        </div>

        <h1 class="mt-5 text-2xl font-extrabold tracking-wide">
          FLY GAMING
          <span class="text-green-400">STORE</span>
        </h1>

        <p class="mt-2 text-sm text-slate-500">
          Administrator Control Panel
        </p>
      </div>

      <!-- LOGIN CARD -->
      <section
        class="rounded-2xl border border-white/[0.08] bg-[#101827]/95 p-7 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-9"
      >
        <div class="mb-7">
          <div
            class="mb-4 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1"
          >
            <span class="h-1.5 w-1.5 rounded-full bg-green-400" />
            <span class="text-[10px] font-bold tracking-wider text-green-400">
              ADMIN ACCESS
            </span>
          </div>

          <h2 class="text-2xl font-bold">
            Selamat Datang!
          </h2>

          <p class="mt-2 text-sm leading-relaxed text-slate-400">
            Masuk untuk mengelola Fly Gaming Store.
          </p>
        </div>

        <form class="space-y-5" @submit.prevent="handleLogin">
          <!-- USERNAME -->
          <div>
            <label
              for="username"
              class="mb-2 block text-sm font-medium text-slate-300"
            >
              Username
            </label>

            <div class="relative">
              <UIcon
                name="i-lucide-user"
                class="absolute left-4 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-slate-500"
              />

              <input
                id="username"
                v-model="form.username"
                type="text"
                name="username"
                autocomplete="username"
                placeholder="Masukkan username"
                required
                class="w-full rounded-xl border border-white/10 bg-[#080d19] py-3.5 pl-12 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-green-500 focus:ring-2 focus:ring-green-500/10"
              />
            </div>
          </div>

          <!-- PASSWORD -->
          <div>
            <label
              for="password"
              class="mb-2 block text-sm font-medium text-slate-300"
            >
              Password
            </label>

            <div class="relative">
              <UIcon
                name="i-lucide-lock"
                class="absolute left-4 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-slate-500"
              />

              <input
                id="password"
                v-model="form.password"
                type="password"
                name="password"
                autocomplete="current-password"
                placeholder="Masukkan password"
                required
                class="w-full rounded-xl border border-white/10 bg-[#080d19] py-3.5 pl-12 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-green-500 focus:ring-2 focus:ring-green-500/10"
              />
            </div>
          </div>

          <!-- ERROR -->
          <div
            v-if="authError"
            role="alert"
            class="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400"
          >
            <div class="flex items-start gap-2">
              <UIcon
                name="i-lucide-alert-circle"
                class="mt-0.5 h-4 w-4 shrink-0"
              />
              <span>{{ authError }}</span>
            </div>
          </div>

          <!-- SUBMIT -->
          <button
            type="submit"
            :disabled="pending"
            class="flex w-full items-center justify-center gap-2 rounded-xl bg-green-500 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-green-500/10 transition hover:bg-green-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <UIcon
              v-if="pending"
              name="i-lucide-loader-circle"
              class="h-4 w-4 animate-spin"
            />

            <span>
              {{ pending ? "Memproses..." : "Masuk Dashboard" }}
            </span>

            <UIcon
              v-if="!pending"
              name="i-lucide-arrow-right"
              class="h-4 w-4"
            />
          </button>
        </form>
      </section>

      <p class="mt-7 text-center text-xs text-slate-600">
        © 2026 Fly Gaming Store. All rights reserved.
      </p>

      <p class="mt-2 text-center text-[10px] tracking-wider text-slate-700">
        SECURE ADMINISTRATOR PORTAL
      </p>
    </div>
  </main>
</template>