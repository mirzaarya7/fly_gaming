<script setup lang="ts">
const route = useRoute()

const { admin, logout } = useAdminAuth();

const isLoggingOut = ref(false);

async function handleLogout() {
  isLoggingOut.value = true;

  try {
    const success = await logout();

    if (success) {
      await navigateTo("/login");
    }
  } finally {
    isLoggingOut.value = false;
  }
}

const menus = [
  {
    title: "MENU UTAMA",
    items: [
      {
        label: "Dashboard",
        icon: "i-lucide-layout-dashboard",
        to: "/dashboard",
      },
      {
        label: "Produk",
        icon: "i-lucide-package",
        to: null,
      },
      {
        label: "Transaksi",
        icon: "i-lucide-receipt",
        to: null,
      },
      {
        label: "Pelanggan",
        icon: "i-lucide-users",
        to: null,
      },
    ],
  },
  {
    title: "MANAJEMEN",
    items: [
      {
        label: "Laporan",
        icon: "i-lucide-chart-no-axes-combined",
        to: null,
      },
      {
        label: "Pengaturan",
        icon: "i-lucide-settings",
        to: null,
      },
    ],
  },
]
</script>

<template>
  <div class="min-h-screen bg-[#080d19] text-slate-100">
    <!-- SIDEBAR -->
    <aside
      class="fixed inset-y-0 left-0 z-40 hidden w-[260px] flex-col border-r border-white/[0.06] bg-[#0d1424] lg:flex">
      <!-- BRAND -->
      <div class="flex h-[82px] items-center gap-3 border-b border-white/[0.06] px-6">
        <div
          class="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500 text-lg font-black text-slate-950 shadow-lg shadow-green-500/20">
          F
        </div>

        <div>
          <h1 class="text-lg font-extrabold tracking-wide">
            FLY GAMING
          </h1>
          <p class="text-[10px] font-semibold tracking-[0.22em] text-green-400">
            STORE ADMIN
          </p>
        </div>
      </div>

      <!-- NAVIGATION -->
      <nav class="flex-1 space-y-8 overflow-y-auto px-4 py-7">
        <div v-for="group in menus" :key="group.title">
          <p class="mb-3 px-3 text-[10px] font-bold tracking-[0.18em] text-slate-500">
            {{ group.title }}
          </p>

          <div class="space-y-1">
            <template v-for="item in group.items" :key="item.label">
              <NuxtLink v-if="item.to" :to="item.to"
                class="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition" :class="route.path === item.to
                    ? 'bg-green-500/10 text-green-400'
                    : 'text-slate-400 hover:bg-white/[0.04] hover:text-white'
                  ">
                <UIcon :name="item.icon" class="h-5 w-5" />
                {{ item.label }}

                <span v-if="route.path === item.to" class="ml-auto h-1.5 w-1.5 rounded-full bg-green-400" />
              </NuxtLink>

              <div v-else
                class="flex cursor-not-allowed items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-500"
                :title="`${item.label} belum tersedia`">
                <UIcon :name="item.icon" class="h-5 w-5" />
                {{ item.label }}
                <span class="ml-auto text-[9px] text-slate-600">
                  SOON
                </span>
              </div>
            </template>
          </div>
        </div>
      </nav>


      <!-- SIDEBAR BOTTOM -->
      <div class="border-t border-white/[0.06] p-4">
        <div class="flex items-center gap-3 rounded-xl bg-white/[0.04] p-3">
          <div
            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-500/15 text-sm font-bold text-green-400">
            {{ admin?.username?.charAt(0).toUpperCase() ?? "A" }}
          </div>

          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-semibold text-white">
              {{ admin?.username ?? "Administrator" }}
            </p>
            <p class="text-xs text-slate-500">
              Super Admin
            </p>
          </div>

          <button type="button" title="Logout" aria-label="Logout" :disabled="isLoggingOut"
            class="rounded-lg p-2 text-slate-400 transition hover:bg-red-500/10 hover:text-red-400 disabled:opacity-50"
            @click="handleLogout">
            <UIcon :name="isLoggingOut ? 'i-lucide-loader-circle' : 'i-lucide-log-out'" class="h-5 w-5"
              :class="{ 'animate-spin': isLoggingOut }" />
          </button>
        </div>
      </div>
    </aside>

    <!-- MAIN AREA -->
    <div class="min-h-screen lg:pl-[260px]">
      <!-- TOPBAR -->
      <header
        class="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-white/[0.06] bg-[#080d19]/90 px-5 backdrop-blur-xl md:px-8">
        <div class="flex items-center gap-3">
          <div
            class="flex h-9 w-9 items-center justify-center rounded-lg bg-green-500 font-black text-slate-950 lg:hidden">
            F
          </div>

          <div>
            <p class="text-[10px] font-semibold tracking-[0.15em] text-slate-500">
              FLY GAMING STORE / ADMIN
            </p>
            <h2 class="mt-1 text-sm font-bold text-white md:text-base">
              Dashboard Overview
            </h2>
          </div>
        </div>

        <div class="flex items-center gap-3 md:gap-5">
          <div
            class="hidden items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2 md:flex">
            <UIcon name="i-lucide-search" class="h-4 w-4 text-slate-500" />
            <input type="text" placeholder="Cari sesuatu..."
              class="w-36 bg-transparent text-xs text-white outline-none placeholder:text-slate-500" />
            <span class="rounded border border-white/10 px-1.5 py-0.5 text-[9px] text-slate-500">
              /
            </span>
          </div>

          <button type="button" aria-label="Notifikasi"
            class="relative rounded-xl border border-white/[0.08] bg-white/[0.03] p-2.5 text-slate-400 transition hover:text-white">
            <UIcon name="i-lucide-bell" class="h-5 w-5" />
            <span class="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-green-400" />
          </button>

          <div class="h-9 w-9 rounded-full border border-green-400/30 bg-green-500/10 p-0.5">
            <div
              class="flex h-full w-full items-center justify-center rounded-full bg-slate-800 text-xs font-bold text-green-400">
              A
            </div>
          </div>
        </div>
      </header>

      <!-- PAGE CONTENT -->
      <main class="mx-auto min-h-[calc(100vh-82px)] max-w-[1600px] px-5 py-7 md:px-8 md:py-9">
        <slot />
      </main>

      <footer class="border-t border-white/[0.06] px-5 py-5 text-center text-xs text-slate-600 md:px-8">
        © 2026 Fly Gaming Store. All rights reserved.
      </footer>
    </div>
  </div>
</template>
