
<script setup lang="ts">
definePageMeta({
  layout: "admin",
  middleware: "admin",
})

useHead({
  title: "Dashboard | Fly Gaming Store",
})

const stats = [
  {
    title: "Total Pendapatan",
    value: "Rp 24.850.000",
    change: "+12,8%",
    description: "dibanding bulan lalu",
    icon: "i-lucide-wallet",
    iconClass: "bg-green-500/10 text-green-400",
  },
  {
    title: "Total Transaksi",
    value: "1.284",
    change: "+8,2%",
    description: "dibanding bulan lalu",
    icon: "i-lucide-shopping-cart",
    iconClass: "bg-blue-500/10 text-blue-400",
  },
  {
    title: "Produk Aktif",
    value: "86",
    change: "+4 produk",
    description: "produk tersedia",
    icon: "i-lucide-package",
    iconClass: "bg-purple-500/10 text-purple-400",
  },
  {
    title: "Total Pelanggan",
    value: "2.450",
    change: "+15,3%",
    description: "dibanding bulan lalu",
    icon: "i-lucide-users",
    iconClass: "bg-orange-500/10 text-orange-400",
  },
]

const weeklyRevenue = [
  { day: "Sen", value: 45 },
  { day: "Sel", value: 62 },
  { day: "Rab", value: 78 },
  { day: "Kam", value: 55 },
  { day: "Jum", value: 88 },
  { day: "Sab", value: 68 },
  { day: "Min", value: 96 },
]

const products = [
  {
    name: "Mobile Legends",
    category: "Game Top Up",
    sold: "428 transaksi",
    percentage: 90,
  },
  {
    name: "Free Fire",
    category: "Game Top Up",
    sold: "316 transaksi",
    percentage: 72,
  },
  {
    name: "PUBG Mobile",
    category: "Game Top Up",
    sold: "245 transaksi",
    percentage: 56,
  },
  {
    name: "Valorant",
    category: "Game Top Up",
    sold: "184 transaksi",
    percentage: 40,
  },
]

const transactions = [
  {
    id: "TRX-1048",
    customer: "Rizky Pratama",
    product: "Mobile Legends - 86 Diamonds",
    date: "02 Des 2026, 13:10",
    amount: "Rp 20.000",
    status: "Berhasil",
  },
  {
    id: "TRX-1047",
    customer: "Andi Saputra",
    product: "Free Fire - 140 Diamonds",
    date: "02 Des 2026, 12:45",
    amount: "Rp 19.000",
    status: "Diproses",
  },
  {
    id: "TRX-1046",
    customer: "Dimas Ramadhan",
    product: "PUBG Mobile - 60 UC",
    date: "02 Des 2026, 12:20",
    amount: "Rp 15.000",
    status: "Berhasil",
  },
  {
    id: "TRX-1045",
    customer: "Fajar Maulana",
    product: "Valorant - 125 Points",
    date: "02 Des 2026, 11:55",
    amount: "Rp 17.000",
    status: "Gagal",
  },
]
</script>

<template>
  <div class="space-y-8">
    <!-- PAGE HEADING -->
    <section class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <div class="mb-3 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1">
          <span class="h-1.5 w-1.5 rounded-full bg-green-400" />
          <span class="text-[10px] font-bold tracking-wider text-green-400">
            STORE OVERVIEW
          </span>
        </div>

        <h1 class="text-2xl font-extrabold tracking-tight text-white md:text-3xl">
          Selamat datang, Admin!
        </h1>

        <p class="mt-2 text-sm text-slate-400">
          Berikut ringkasan performa Fly Gaming Store.
        </p>
      </div>

      <div class="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-xs text-slate-400">
        <UIcon name="i-lucide-calendar-days" class="h-4 w-4 text-green-400" />
        Rabu, 2 Desember 2026
      </div>
    </section>

    <!-- STATISTICS -->
    <section class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <article
        v-for="item in stats"
        :key="item.title"
        class="rounded-2xl border border-white/[0.07] bg-[#101827] p-5 transition duration-300 hover:-translate-y-1 hover:border-green-500/30"
      >
        <div class="flex items-start justify-between">
          <div>
            <p class="text-sm font-medium text-slate-400">
              {{ item.title }}
            </p>
            <h2 class="mt-3 text-2xl font-extrabold tracking-tight text-white">
              {{ item.value }}
            </h2>
          </div>

          <div
            class="flex h-11 w-11 items-center justify-center rounded-xl"
            :class="item.iconClass"
          >
            <UIcon :name="item.icon" class="h-5 w-5" />
          </div>
        </div>

        <div class="mt-5 flex items-center gap-2">
          <span class="rounded-md bg-green-500/10 px-2 py-1 text-[10px] font-bold text-green-400">
            {{ item.change }}
          </span>
          <span class="text-[10px] text-slate-500">
            {{ item.description }}
          </span>
        </div>
      </article>
    </section>

    <!-- CHART AND TOP PRODUCTS -->
    <section class="grid grid-cols-1 gap-5 xl:grid-cols-3">
      <!-- REVENUE CHART -->
      <article class="rounded-2xl border border-white/[0.07] bg-[#101827] p-5 md:p-6 xl:col-span-2">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 class="font-bold text-white">
              Grafik Pendapatan
            </h3>
            <p class="mt-1 text-xs text-slate-500">
              Statistik pendapatan selama 7 hari terakhir
            </p>
          </div>

          <span class="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-[10px] text-slate-400">
            Minggu ini
          </span>
        </div>

        <div class="mt-7">
          <p class="text-xs text-slate-500">
            Total pendapatan mingguan
          </p>
          <div class="mt-1 flex items-end gap-3">
            <h2 class="text-2xl font-extrabold text-white">
              Rp 8.420.000
            </h2>
            <span class="mb-1 text-xs font-semibold text-green-400">
              +18,5%
            </span>
          </div>
        </div>

        <div class="mt-7 flex h-48 items-end justify-between gap-2 border-b border-l border-white/[0.07] px-2 pb-0">
          <div
            v-for="item in weeklyRevenue"
            :key="item.day"
            class="flex h-full flex-1 flex-col items-center justify-end gap-3"
          >
            <div class="flex h-full w-full items-end justify-center">
              <div
                class="w-full max-w-10 rounded-t-lg transition-all duration-500"
                :class="
                  item.day === 'Min'
                    ? 'bg-gradient-to-t from-green-600 to-green-300 shadow-lg shadow-green-500/20'
                    : 'bg-gradient-to-t from-slate-700 to-slate-500 hover:from-green-700 hover:to-green-400'
                "
                :style="{ height: `${item.value}%` }"
              />
            </div>

            <span class="text-[10px] text-slate-500">
              {{ item.day }}
            </span>
          </div>
        </div>

        <div class="mt-5 flex items-center gap-2">
          <span class="h-2 w-2 rounded-full bg-green-400" />
          <span class="text-[10px] text-slate-500">
            Pendapatan harian (data simulasi)
          </span>
        </div>
      </article>

      <!-- TOP PRODUCTS -->
      <article class="rounded-2xl border border-white/[0.07] bg-[#101827] p-5 md:p-6">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-bold text-white">
              Produk Terlaris
            </h3>
            <p class="mt-1 text-xs text-slate-500">
              Berdasarkan jumlah transaksi
            </p>
          </div>

          <UIcon name="i-lucide-trophy" class="h-5 w-5 text-green-400" />
        </div>

        <div class="mt-7 space-y-6">
          <div v-for="(product, index) in products" :key="product.name">
            <div class="mb-2 flex items-center justify-between gap-2">
              <div class="flex min-w-0 items-center gap-3">
                <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-xs font-bold text-green-400">
                  {{ index + 1 }}
                </span>

                <div class="min-w-0">
                  <p class="truncate text-xs font-semibold text-white">
                    {{ product.name }}
                  </p>
                  <p class="text-[10px] text-slate-500">
                    {{ product.category }}
                  </p>
                </div>
              </div>

              <span class="shrink-0 text-[10px] text-slate-400">
                {{ product.sold }}
              </span>
            </div>

            <div class="h-1.5 overflow-hidden rounded-full bg-slate-800">
              <div
                class="h-full rounded-full bg-gradient-to-r from-green-600 to-green-400"
                :style="{ width: `${product.percentage}%` }"
              />
            </div>
          </div>
        </div>
      </article>
    </section>

    <!-- TRANSACTIONS -->
    <section class="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#101827]">
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] p-5 md:px-6">
        <div>
          <h3 class="font-bold text-white">
            Transaksi Terbaru
          </h3>
          <p class="mt-1 text-xs text-slate-500">
            Ringkasan transaksi pelanggan
          </p>
        </div>

        <span class="rounded-lg border border-white/[0.08] px-3 py-2 text-[10px] font-semibold text-slate-400">
          4 transaksi terakhir
        </span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full min-w-[760px] text-left">
          <thead>
            <tr class="border-b border-white/[0.07] text-[10px] uppercase tracking-wider text-slate-500">
              <th class="px-6 py-4 font-semibold">ID Transaksi</th>
              <th class="px-6 py-4 font-semibold">Pelanggan</th>
              <th class="px-6 py-4 font-semibold">Produk</th>
              <th class="px-6 py-4 font-semibold">Tanggal</th>
              <th class="px-6 py-4 font-semibold">Total</th>
              <th class="px-6 py-4 font-semibold">Status</th>
            </tr>
          </thead>

          <tbody>
            <tr
              v-for="transaction in transactions"
              :key="transaction.id"
              class="border-b border-white/[0.04] text-xs transition hover:bg-white/[0.025]"
            >
              <td class="px-6 py-5 font-semibold text-green-400">
                {{ transaction.id }}
              </td>

              <td class="px-6 py-5 font-medium text-white">
                {{ transaction.customer }}
              </td>

              <td class="px-6 py-5 text-slate-400">
                {{ transaction.product }}
              </td>

              <td class="px-6 py-5 text-slate-500">
                {{ transaction.date }}
              </td>

              <td class="px-6 py-5 font-semibold text-white">
                {{ transaction.amount }}
              </td>

              <td class="px-6 py-5">
                <span
                  class="rounded-full px-3 py-1.5 text-[10px] font-bold"
                  :class="{
                    'bg-green-500/10 text-green-400': transaction.status === 'Berhasil',
                    'bg-yellow-500/10 text-yellow-400': transaction.status === 'Diproses',
                    'bg-red-500/10 text-red-400': transaction.status === 'Gagal',
                  }"
                >
                  {{ transaction.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <p class="text-center text-[10px] text-slate-600">
      Tampilan menggunakan data simulasi. Belum terhubung ke database Laravel.
    </p>
  </div>
</template>
