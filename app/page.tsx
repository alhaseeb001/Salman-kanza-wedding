"use client";

import React, { useState } from "react";
import { Copy, Check, Send } from "lucide-react";

export default function LinkGeneratorHome() {
  const [guestInput, setGuestInput] = useState("Mr Khurram & Family");
  const [copied, setCopied] = useState(false);

  const slug = guestInput
    .trim()
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");

  const origin =
    typeof window !== "undefined"
      ? window.location.origin
      : "https://your-site.vercel.app";
  const personalUrl = `${origin}/${slug || "honoured-guest"}`;

  const whatsappMessage = `Assalam-o-Alaikum ${guestInput || "Dear Guest"},

In the name of Allah, the most Beneficent & the most Merciful.
Mr. & Mrs. Altaf Hussain request the pleasure of your company at the Wedding Ceremony of their beloved daughter:

*Kanza Anmol*
with
*Muhammad Salman* (S/o Mr. & Mrs. Muhammad Shahbaz)

📅 *Friday, 25th December, 2026*
⏰ Barat: 09:00 PM | Dinner: 10:00 PM | Rukhsati: 11:00 PM
📍 *Grand Imperial Banquet*, 73, Block-14, Gulistan-e-Jauhar, Malir Cantt Road, Karachi.

Open your personal invitation card:
${personalUrl}

*R.S.V.P.*
Mr. & Mrs. Altaf Hussain: 0335-3921193
Mr. & Mrs. Abdul Wahab Khan: 0312-5058789
Mr. M. Haseeb: 0335-1399480`;

  const copyMessage = () => {
    navigator.clipboard.writeText(whatsappMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#fdf2f4] flex items-center justify-center p-4">
      <div className="max-w-lg w-full bg-white rounded-2xl shadow-xl p-6 sm:p-8 border border-rose-200 space-y-5">
        <h1 className="font-serif text-2xl font-bold text-rose-950">
          Wedding Invite Link Generator
        </h1>
        <div>
          <label className="block text-xs font-semibold uppercase text-stone-600 mb-1.5">
            Guest Name Likhein
          </label>
          <input
            type="text"
            value={guestInput}
            onChange={(e) => setGuestInput(e.target.value)}
            placeholder="e.g. Mr Khurram & Family"
            className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:border-rose-800 text-sm"
          />
        </div>

        <div className="bg-rose-50 p-3.5 rounded-xl border border-rose-200 text-xs break-all">
          <span className="font-semibold text-rose-900 block mb-1">
            Generated Link:
          </span>
          <a
            href={`/${slug}`}
            target="_blank"
            className="text-rose-700 underline"
          >
            {personalUrl}
          </a>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-stone-600 mb-1.5">
            WhatsApp Message Preview
          </label>
          <textarea
            readOnly
            rows={12}
            value={whatsappMessage}
            className="w-full p-3 rounded-xl border border-stone-200 bg-stone-50 text-xs text-stone-700 leading-relaxed"
          />
        </div>

        <div className="flex gap-3">
          <button
            onClick={copyMessage}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-stone-800 text-white text-sm font-medium hover:bg-stone-900 cursor-pointer"
          >
            {copied ? (
              <Check className="w-4 h-4" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
            {copied ? "Copied!" : "Copy Message"}
          </button>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-700 text-white text-sm font-medium hover:bg-emerald-800"
          >
            <Send className="w-4 h-4" />
            Share on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
          }
          
