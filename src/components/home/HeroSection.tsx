import Link from "next/link";
import { site } from "@/data/site";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div
        className="md:hidden absolute inset-0  bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("/images/mobile view background.png")' }}
      />
      <div
        className="hidden md:block absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("/images/background.png")' }}
      />
      <div className="absolute inset-0 bg-black/10" />

      <div className="relative pb-15 z-10 w-full mx-auto max-w-7xl px-4 md:px-8 md:ml-48">
        <div className="max-w-2xl mx-auto md:ms-auto md:text-center lg:ms-16 text-center md:text-start">
          <span className="md:hidden inline-flex items-center gap-2 px-5 py-1.5 mb-10 text-xs font-medium text-brand-gold/90  bg-black/20 backdrop-blur-sm border border-brand-gold/40 shadow-sm shadow-brand-gold/50 rounded-full tracking-wider">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
            </svg>
            خبرة منذ عام 1998
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-tight md:leading-tight lg:leading-tight mb-6 md:mb-8">
            خبرة في صناعة <br />
            وتحميص القهوة
            <br />
            منذ أكثر من 25 عاماً
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-white/70 leading-relaxed max-w-xl mx-auto md:mx-0 mb-8 md:mb-19">
            نختار أجود أنواع البن ونقوم بتحميصه وطحنه بعناية لنقدم نكهة أصيلة وجودة تثق بها الأجيال.
          </p>

          <Link
            href="/#products"
            className="group inline-flex items-center gap-1 px-6 md:px-6 py-3.5 md:py-4 text-base md:text-lg font-bold text-brand-dark bg-gradient-to-r from-brand-gold to-brand-gold-light rounded-2xl shadow-lg shadow-brand-gold/20 hover:shadow-xl hover:shadow-brand-gold/30 hover:-translate-y-1 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-gold focus:ring-offset-brand-dark"
          >
            تسوق الآن
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
        </div>
      </div>

      <div className="hidden md:flex absolute bottom-8 md:bottom-10 inset-x-0 justify-center z-10">
        <span className="inline-flex items-center gap-2 px-5 py-2 text-xs md:text-sm font-medium text-brand-gold/90 bg-black/20 backdrop-blur-sm  border border-brand-gold/40  rounded-full shadow-sm shadow-brand-gold/50 tracking-wider md:tracking-widest  hover:shadow-lg hover:shadow-brand-gold/30">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
          </svg>
          خبرة منذ عام 1998
        </span>
      </div>
    </section>
  );
}
