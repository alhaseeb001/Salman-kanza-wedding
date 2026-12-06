"use client";

import React, { useState } from "react";
import {
  Calendar,
  MapPin,
  CheckCircle2,
  Sparkles,
  Phone,
  Users,
  Utensils,
  HeartHandshake,
  Music,
  ExternalLink,
} from "lucide-react";

const EVENT_DETAILS = {
  bismillahArabic: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم",
  bismillahEnglish: "In the name of Allah, the most Beneficent & the most Merciful",
  hosts: "Mr. & Mrs. Altaf Hussain",
  eventType: "Wedding Ceremony",
  brideName: "Kanza Anmol",
  groomName: "Muhammad Salman",
  groomParents: "(S/o Mr. & Mrs. Muhammad Shahbaz)",
  date: "Friday, 25th December, 2026",
  venueName: "Grand Imperial Banquet",
  venueAddress: "73, Block-14, Gulistan-e-Jauhar, Malir Cantt Road, Karachi.",
  googleMapsUrl:
    "https://maps.google.com/?q=Grand+Imperial+Banquet+Block+14+Gulistan-e-Jauhar+Karachi",
  songTitle: "Alfaaz — Hamza Malik & Zain Zohaib",
  songYoutubeUrl: "https://www.youtube.com/watch?v=YFvnOULp-mY",
  schedule: [
    { label: "Barat", time: "09:00 PM", icon: Users },
    { label: "Dinner", time: "10:00 PM", icon: Utensils },
    { label: "Rukhsati", time: "11:00 PM", icon: HeartHandshake },
  ],
  rsvpContacts: [
    { name: "Mr. & Mrs. Altaf Hussain", phone: "0335-3921193", raw: "923353921193" },
    { name: "Mr. & Mrs. Abdul Wahab Khan", phone: "0312-5058789", raw: "923125058789" },
    { name: "Mr. M. Haseeb", phone: "0335-1399480", raw: "923351399480" },
  ],
};

export default function InvitationCard({ guestName }: { guestName: string }) {
  const [opened, setOpened] = useState(false);
  const [rsvpDone, setRsvpDone] = useState(false);

  const handleRsvp = () => {
    setRsvpDone(true);
    const text = encodeURIComponent(
      `Assalam-o-Alaikum! This is ${guestName}. Confirming our presence for the ${EVENT_DETAILS.eventType} of ${EVENT_DETAILS.brideName} & ${EVENT_DETAILS.groomName} on ${EVENT_DETAILS.date}. In Sha Allah we will be there!`
    );
    window.open(
      `https://wa.me/${EVENT_DETAILS.rsvpContacts[0].raw}?text=${text}`,
      "_blank"
    );
  };

  if (!opened) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-b from-[#fdf2f4] via-[#fff9fa] to-[#f8e3e7]">
        <div className="max-w-md w-full bg-white/95 border-2 border-rose-200 rounded-3xl p-8 text-center shadow-2xl relative overflow-hidden">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-rose-100 flex items-center justify-center text-rose-800">
            <Sparkles className="w-8 h-8" />
          </div>
          <p className="text-xs uppercase tracking-[0.25em] text-rose-800 font-semibold mb-2">
            Personal Wedding Invitation
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-800 mb-3">
            {guestName}
          </h1>
          <p className="text-sm text-stone-600 mb-8 leading-relaxed">
            {EVENT_DETAILS.bismillahEnglish}.{" "}
            <span className="font-semibold text-rose-950">{EVENT_DETAILS.hosts}</span>{" "}
            request the pleasure of your company at the Wedding Ceremony of their beloved daughter.
          </p>
          <button
            onClick={() => setOpened(true)}
            className="w-full py-3.5 px-6 rounded-full bg-rose-900 hover:bg-rose-950 text-rose-50 font-medium tracking-wide shadow-lg transition-all cursor-pointer"
          >
            Open Invitation Card
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4 bg-gradient-to-b from-[#fdf2f4] via-[#fffafa] to-[#f6dfe4] flex items-center justify-center">
      <div className="max-w-lg w-full bg-white border border-rose-200 rounded-3xl shadow-2xl overflow-hidden">
        {/* Top Header */}
        <div className="bg-gradient-to-r from-rose-950 via-rose-900 to-rose-950 text-rose-50 py-6 px-6 text-center">
          <p className="text-base tracking-wide text-amber-200 mb-1">
            {EVENT_DETAILS.bismillahArabic}
          </p>
          <p className="text-[11px] text-rose-100/90 mb-3">
            {EVENT_DETAILS.bismillahEnglish}
          </p>
          <div className="inline-block bg-white/10 px-4 py-1 rounded-full border border-white/15">
            <p className="text-xs text-rose-100">
              Assalam-o-Alaikum, <span className="font-semibold text-white">{guestName}</span>
            </p>
          </div>
        </div>

        {/* Main Card Body */}
        <div className="p-6 sm:p-9 text-center space-y-6">
          {/* Hosts */}
          <div className="space-y-1.5">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-rose-950">
              {EVENT_DETAILS.hosts}
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              request the pleasure of your company at the <br />
              <span className="font-bold text-rose-900 text-sm sm:text-base">
                {EVENT_DETAILS.eventType}
              </span>
              <br />
              of their beloved daughter
            </p>
          </div>

          {/* Bride & Groom Names */}
          <div className="py-5 px-3 rounded-2xl bg-gradient-to-b from-rose-50/80 to-amber-50/40 border border-rose-200/70 space-y-1.5">
            <h3 className="font-serif text-3xl sm:text-4xl font-bold text-rose-950">
              {EVENT_DETAILS.brideName}
            </h3>
            <p className="font-serif italic text-base text-rose-700">with</p>
            <h3 className="font-serif text-3xl sm:text-4xl font-bold text-rose-950">
              {EVENT_DETAILS.groomName}
            </h3>
            <p className="text-xs font-medium text-stone-600 pt-1">
              {EVENT_DETAILS.groomParents}
            </p>
          </div>

          {/* Date & Venue */}
          <div className="space-y-3 text-left bg-rose-50/50 p-5 rounded-2xl border border-rose-200/60">
            <div className="flex items-center gap-3 text-stone-800">
              <Calendar className="w-5 h-5 text-rose-800 shrink-0" />
              <div>
                <p className="text-[11px] uppercase tracking-wider text-rose-800 font-semibold">
                  In Sha Allah On
                </p>
                <p className="text-sm font-bold text-stone-900">{EVENT_DETAILS.date}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 text-stone-800 pt-1 border-t border-rose-200/50">
              <MapPin className="w-5 h-5 text-rose-800 shrink-0 mt-1" />
              <div>
                <p className="text-[11px] uppercase tracking-wider text-rose-800 font-semibold">
                  Venue
                </p>
                <p className="text-sm font-bold text-stone-900">{EVENT_DETAILS.venueName}</p>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {EVENT_DETAILS.venueAddress}
                </p>
              </div>
            </div>
          </div>

          {/* Programme Timings */}
          <div className="grid grid-cols-3 gap-2.5">
            {EVENT_DETAILS.schedule.map((item) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.label}
                  className="bg-white border border-rose-200 rounded-2xl p-3 text-center shadow-xs"
                >
                  <IconComponent className="w-5 h-5 mx-auto mb-1.5 text-rose-800" />
                  <p className="text-[11px] font-bold uppercase tracking-wider text-rose-950">
                    {item.label}
                  </p>
                  <p className="text-xs font-semibold text-stone-700 mt-0.5">{item.time}</p>
                </div>
              );
            })}
          </div>

          {/* Song Link Box */}
          <a
            href={EVENT_DETAILS.songYoutubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between bg-amber-50/80 border border-amber-200 rounded-2xl px-4 py-3 text-left hover:bg-amber-100/70 transition"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-rose-900 text-rose-50 flex items-center justify-center shrink-0">
                <Music className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-rose-900 font-bold">
                  Featured Song
                </p>
                <p className="text-xs font-semibold text-stone-800">
                  {EVENT_DETAILS.songTitle}
                </p>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-rose-900 shrink-0" />
          </a>

          {/* R.S.V.P. Contacts */}
          <div className="bg-stone-50 border border-stone-200/80 rounded-2xl p-4 text-left space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-rose-900 border-b border-stone-200 pb-1.5">
              R.S.V.P.
            </p>
            {EVENT_DETAILS.rsvpContacts.map((person) => (
              <div
                key={person.phone}
                className="flex items-center justify-between text-xs gap-2"
              >
                <span className="font-medium text-stone-800">{person.name}</span>
                <a
                  href={`tel:${person.phone.replace(/-/g, "")}`}
                  className="inline-flex items-center gap-1 font-semibold text-rose-900 hover:underline shrink-0"
                >
                  <Phone className="w-3 h-3" />
                  {person.phone}
                </a>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="pt-1 space-y-3">
            <a
              href={EVENT_DETAILS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 px-5 rounded-xl border border-rose-800 text-rose-900 font-medium text-sm hover:bg-rose-50 transition"
            >
              <MapPin className="w-4 h-4" />
              Open Location on Google Maps
            </a>

            <button
              onClick={handleRsvp}
              className="flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-xl bg-rose-900 hover:bg-rose-950 text-white font-medium text-sm shadow-md transition cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              {rsvpDone ? "RSVP Sent via WhatsApp" : "Confirm Presence on WhatsApp"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
