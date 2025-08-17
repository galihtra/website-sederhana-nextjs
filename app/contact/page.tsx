"use client";
import { useState } from "react";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  async function onSubmit(formData: FormData) {
    setLoading(true);
    setStatus(null);
    await new Promise(r => setTimeout(r, 700)); // simulasi submit
    setLoading(false);
    setStatus("Pesan terkirim! (simulasi)");
  }

  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
      <h2 className="text-2xl md:text-3xl font-extrabold">Kontak</h2>
      <p className="mt-2 text-slate-600">Kirim pesanmu—kami akan membalas secepatnya.</p>

      <form action={onSubmit} className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm max-w-xl">
        <label className="block text-sm font-medium">Nama</label>
        <input name="name" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" required />

        <label className="block text-sm font-medium mt-4">Email</label>
        <input type="email" name="email" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" required />

        <label className="block text-sm font-medium mt-4">Pesan</label>
        <textarea name="message" rows={5} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" required />

        <button disabled={loading} className="mt-5 w-full rounded-2xl bg-indigo-600 px-4 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">
          {loading ? "Mengirim..." : "Kirim"}
        </button>

        {status && <p className="mt-3 text-green-600">{status}</p>}
      </form>
    </section>
  );
}
