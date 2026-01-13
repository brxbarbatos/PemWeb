import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// === OpenAI client ===
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// ========== API: Saran AI ==========
app.post("/api/ai-advice", async (req, res) => {
  try {
    const { username, wishlist, totalIncome, totalOutcome, balance } = req.body;

    const cleanWishlist = (wishlist || []).map((item) => ({
      name: item.name,
      price: item.price,
      monthlyIncome: item.monthlyIncome,
      purchased: !!item.purchased,
    }));

    const userName = username || "User";

    const systemPrompt =
      "Kamu adalah asisten keuangan pribadi yang sangat singkat dan to the point. " +
      "Bahasanya santai, pakai bahasa Indonesia, jangan menggurui, fokus ke prioritas menabung dan membeli barang.";

    const userPrompt =
      `Username: ${userName}\n\n` +
      `Ringkasan keuangan:\n` +
      `- Total pemasukan bulanan: Rp ${Number(totalIncome || 0).toLocaleString("id-ID")}\n` +
      `- Total pengeluaran barang yang sudah terbeli: Rp ${Number(totalOutcome || 0).toLocaleString("id-ID")}\n` +
      `- Sisa saldo (approx): Rp ${Number(balance || 0).toLocaleString("id-ID")}\n\n` +
      `Wishlist saat ini (nama - harga - income/bulan - status terbeli):\n` +
      cleanWishlist
        .map(
          (w, idx) =>
            `${idx + 1}. ${w.name} — Rp ${w.price.toLocaleString("id-ID")} ` +
            `(pemasukan/bln: Rp ${w.monthlyIncome.toLocaleString(
              "id-ID"
            )}) — ${w.purchased ? "SUDAH terbeli" : "BELUM terbeli"}`
        )
        .join("\n") +
      "\n\nBuatkan:\n" +
      "- 2–3 kalimat singkat tentang kondisi keuangan secara umum.\n" +
      "- Urutan prioritas barang mana yang sebaiknya ditabung dulu (sebut pakai nomor/namanya).\n" +
      "- Tips singkat (1 kalimat) supaya lebih aman secara finansial.\n\n" +
      "Jawaban maksimal 6–8 kalimat. Jangan pakai bullet terlalu banyak, cukup 2–3 saja jika perlu.";

    const completion = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 400,
    });

    const aiText = completion.choices[0]?.message?.content?.trim() || "";

    res.json({ advice: aiText });
  } catch (err) {
    console.error("Error from OpenAI:", err.message);
    res.status(500).json({
      error: "Gagal mendapatkan saran AI. Cek API key / koneksi internet.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`MyUang AI server running at http://localhost:${PORT}`);
});
