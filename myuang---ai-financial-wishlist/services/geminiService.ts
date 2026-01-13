// services/geminiService.ts
// Versi lokal: tidak pakai API, semuanya dihitung di sisi browser.

import { WishlistItem } from "../types";

/**
 * Util sederhana untuk menebak kategori dari nama item.
 */
function detectCategory(name: string): "gadget" | "hobi" | "fashion" | "kuliah" | "umum" {
  const lower = name.toLowerCase();

  if (lower.match(/laptop|pc|monitor|mouse|keyboard|headset|ram|ssd|hdd|gpu|vga|router|modem|speaker|earbud|hp|smartphone/)) {
    return "gadget";
  }

  if (lower.match(/kamera|lensa|tripod|mic|microphone|kamera|gopro|drone|drawing|tablet|wacom|sketsa|gitar|piano|violin|drum/)) {
    return "hobi";
  }

  if (lower.match(/hoodie|shirt|baju|celana|sepatu|sandal|topi|tas|jacket|jaket|kaos|sneaker/)) {
    return "fashion";
  }

  if (lower.match(/buku|book|pulpen|bolpoin|alat tulis|binder|kertas|print|printer|kampus|kuliah|skripsi|jurnal/)) {
    return "kuliah";
  }

  return "umum";
}

/**
 * Generator rekomendasi lokal sederhana.
 * Konsepnya sama: AI bantu kasih ide barang yang nyambung dengan wishlist.
 */
function generateLocalRecommendations(currentItems: WishlistItem[]): WishlistItem[] {
  if (currentItems.length === 0) return [];

  // Ambil 1–3 item terakhir sebagai “context”
  const contextItems = currentItems.slice(-3);
  const base = contextItems[contextItems.length - 1]; // item terakhir
  const monthlyIncome = base.monthlyIncome || 1000000;

  const now = Date.now();
  const baseName = base.name;
  const baseCategory = detectCategory(baseName);

  const recs: { name: string; priceFactor: number; description: string }[] = [];

  if (baseCategory === "gadget") {
    recs.push(
      {
        name: `${baseName} Protection Plan`,
        priceFactor: 0.15,
        description: `Perlindungan tambahan untuk ${baseName}, biar investasi gadget kamu lebih aman.`
      },
      {
        name: `Aksesoris ${baseName} (tas, stand, cleaning kit)`,
        priceFactor: 0.08,
        description: `Paket aksesoris sederhana untuk bikin penggunaan ${baseName} lebih nyaman dan awet.`
      },
      {
        name: `Upgrade pendukung produktivitas untuk ${baseName}`,
        priceFactor: 0.25,
        description: `Tambahan perangkat atau software yang bikin ${baseName} makin maksimal buat kerja dan belajar.`
      }
    );
  } else if (baseCategory === "hobi") {
    recs.push(
      {
        name: `Starter kit pendukung hobi “${baseName}”`,
        priceFactor: 0.12,
        description: `Paket basic yang bikin kamu bisa lebih serius ngembangin hobi terkait ${baseName}.`
      },
      {
        name: `Kelas online singkat terkait ${baseName}`,
        priceFactor: 0.18,
        description: `Belajar teknik dasar–menengah supaya hobi kamu naik level dan lebih terarah.`
      },
      {
        name: `Storage & organizer untuk perlengkapan ${baseName}`,
        priceFactor: 0.07,
        description: `Biar alat-alat kamu rapi, gampang dicari, dan nggak gampang rusak.`
      }
    );
  } else if (baseCategory === "fashion") {
    recs.push(
      {
        name: `Paket mix & match untuk melengkapi ${baseName}`,
        priceFactor: 0.2,
        description: `Beberapa item tambahan supaya ${baseName} bisa dipakai di lebih banyak gaya dan acara.`
      },
      {
        name: `Perawatan dan laundry premium untuk fashion favorit`,
        priceFactor: 0.06,
        description: `Supaya koleksi utama kamu tetap bersih, wangi, dan awet dipakai jangka panjang.`
      },
      {
        name: `Budget setelan basic harian yang serasi dengan ${baseName}`,
        priceFactor: 0.15,
        description: `Set outfit simpel tapi rapi untuk dipakai ke kampus atau kegiatan sehari-hari.`
      }
    );
  } else if (baseCategory === "kuliah") {
    recs.push(
      {
        name: `Paket alat tulis & organizer kuliah`,
        priceFactor: 0.08,
        description: `Satu set perlengkapan tulis dan penyimpanan biar catatan kuliah lebih rapi dan mudah dicari.`
      },
      {
        name: `Tabungan print & fotokopi tugas satu semester`,
        priceFactor: 0.1,
        description: `Budget khusus buat keperluan print, jilid, dan fotokopi biar nggak ngagetin di akhir bulan.`
      },
      {
        name: `Subscription cloud storage untuk file kuliah`,
        priceFactor: 0.05,
        description: `Ruang simpan online untuk slide, laporan, dan project kamu supaya aman dan gampang diakses.`
      }
    );
  } else {
    // umum
    recs.push(
      {
        name: `Dana darurat kecil pendamping wishlist kamu`,
        priceFactor: 0.2,
        description: `Alokasi kecil sebagai “buffer” kalau ada pengeluaran mendadak tanpa mengganggu wishlist utama.`
      },
      {
        name: `Paket self-care sederhana bulanan`,
        priceFactor: 0.1,
        description: `Hal-hal kecil yang bikin kamu tetap waras & semangat tanpa bikin dompet jebol.`
      },
      {
        name: `Budget hiburan terkontrol (film, kopi, nongkrong)`,
        priceFactor: 0.12,
        description: `Biar tetap bisa healing dikit-dikit, tapi masih sesuai rencana keuangan kamu.`
      }
    );
  }

  // Hitung harga berdasarkan income / base price
  const basePrice = base.price || (monthlyIncome * 0.5) || 500000;

  const wishlistStyle: WishlistItem[] = recs.map((r, index) => {
    const estimatedPrice = Math.round(basePrice * r.priceFactor);

    return {
      id: now + index,
      name: r.name,
      link: `https://www.google.com/search?q=${encodeURIComponent(r.name)}`,
      price: estimatedPrice,
      monthlyIncome: monthlyIncome,
      createdAt: new Date().toISOString(),
      purchased: false,
      imageData: null,
      isAiRecommendation: true,
      description: r.description
    };
  });

  return wishlistStyle;
}

/**
 * Fungsi yang dipanggil Dashboard.
 * Versi ini sudah 100% lokal (tidak ada fetch / API eksternal).
 */
export const getRecommendations = async (currentItems: WishlistItem[]): Promise<WishlistItem[]> => {
  if (currentItems.length === 0) {
    return [];
  }

  // Simulasi delay biar feel-nya masih seperti “AI mikir”
  await new Promise((resolve) => setTimeout(resolve, 800));

  return generateLocalRecommendations(currentItems);
};
