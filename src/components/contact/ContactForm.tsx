"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/data/site";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const text = encodeURIComponent(
      `الاسم: ${name}%0aالهاتف: ${phone}%0aالرسالة: ${message}`
    );

    window.open(
      `https://wa.me/${site.whatsappNumber}?text=${text}`,
      "_blank"
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-brand-dark mb-1.5">
          الاسم
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          placeholder="أدخل اسمك"
          className="w-full px-4 py-3 rounded-xl bg-white border border-brand-gold/20 text-brand-dark placeholder:text-brand-dark/30 focus:outline-none focus:ring-2 focus:ring-brand-gold/40 focus:border-brand-gold/60 transition-all text-sm"
        />
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-brand-dark mb-1.5">
          رقم الهاتف
        </label>
        <input
          id="phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          placeholder="أدخل رقم هاتفك"
          className="w-full px-4 py-3 rounded-xl bg-white border border-brand-gold/20 text-brand-dark placeholder:text-brand-dark/30 focus:outline-none focus:ring-2 focus:ring-brand-gold/40 focus:border-brand-gold/60 transition-all text-sm"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-brand-dark mb-1.5">
          الرسالة
        </label>
        <textarea
          id="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          placeholder="اكتب رسالتك هنا..."
          className="w-full px-4 py-3 rounded-xl bg-white border border-brand-gold/20 text-brand-dark placeholder:text-brand-dark/30 focus:outline-none focus:ring-2 focus:ring-brand-gold/40 focus:border-brand-gold/60 transition-all text-sm resize-none"
        />
      </div>
      <button
        type="submit"
        className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-gold to-brand-gold-light text-brand-dark font-bold text-sm shadow-lg shadow-brand-gold/20 hover:shadow-xl hover:shadow-brand-gold/30 hover:-translate-y-0.5 transition-all duration-300 active:scale-[0.98]"
      >
        إرسال عبر واتساب
      </button>
    </form>
  );
}
