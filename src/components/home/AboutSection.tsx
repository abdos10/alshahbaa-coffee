import { site } from "@/data/site";

const highlights = [
  {
    icon: "coffee",
    title: "اختيار دقيق",
    desc: "ننتقي أجود حبات البن العربية من أفضل المناطق حول العالم لنقدم قهوة استثنائية.",
  },
  {
    icon: "roast",
    title: "تحميص مثالي",
    desc: "نحمص الحبوب على دفعات صغيرة بعناية فائقة لاستخراج أعمق النكهات وأجودها.",
  },
  {
    icon: "blend",
    title: "خلطات حصرية",
    desc: "نمزج خبرة ربع قرن مع نكهات عصرية لنقدم تشكيلة خلطات تناسب جميع الأذواق.",
  },
  {
    icon: "delivery",
    title: "توصيل طازج",
    desc: "نضمن وصول القهوة طازجة إلى فنجانك من خلال التعبئة المحكمة والتوصيل السريع.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 bg-gradient-to-b from-brand-coffee to-brand-dark">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-5 py-1.5 mb-6 text-xs font-medium text-brand-gold tracking-wider bg-brand-gold/10 border border-brand-gold/30 rounded-full">
            منذ عام {site.foundedYear}
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-brand-cream">
            من نحن
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center mb-20">
          <div className="space-y-4 text-brand-cream/70 leading-relaxed">
            <p>
              انطلقت شركة {site.name} في مدينة حلب عام {site.foundedYear}،
              حاملة شغفاً عريقاً بصناعة القهوة العربية الأصيلة.
              منذ اليوم الأول، وضعنا نصب أعيننا هدفاً واحداً: تقديم أفضل ما
              لدى الطبيعة من حبات البن، محمصة بعناية فائقة، لتصل إلى فنجانك
              بجودة تليق بذوقك.
            </p>
            <p>
              نؤمن بأن القهوة ليست مجرد مشروب، بل هي ثقافة وتقاليد تمتد
              جذورها في المجتمع العربي. ولهذا، نحرص على أن تكون كل خلطة
              من خلطاتنا انعكاساً لهذا الإرث العريق، ممزوجة بلمسة عصرية
              ترضي الأذواق المتطورة.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              {[0, 2].map((i) => (
                <div key={i} className="bg-brand-cream/5 rounded-2xl p-5 border border-brand-gold/10 text-center">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-brand-gold/10 text-brand-gold mb-3">
                    {highlights[i].icon === "coffee" && (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8h1a4 4 0 1 1 0 8h-1" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
                        <line x1="6" y1="2" x2="6" y2="4" />
                        <line x1="10" y1="2" x2="10" y2="4" />
                        <line x1="14" y1="2" x2="14" y2="4" />
                      </svg>
                    )}
                    {highlights[i].icon === "blend" && (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
                      </svg>
                    )}
                  </span>
                  <h4 className="font-display text-base text-brand-gold mb-1">{highlights[i].title}</h4>
                  <p className="text-brand-cream/60 text-xs leading-relaxed">{highlights[i].desc}</p>
                </div>
              ))}
            </div>
            <div className="space-y-4 mt-8">
              {[1, 3].map((i) => (
                <div key={i} className="bg-brand-cream/5 rounded-2xl p-5 border border-brand-gold/10 text-center">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-brand-gold/10 text-brand-gold mb-3">
                    {highlights[i].icon === "roast" && (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5Z" />
                      </svg>
                    )}
                    {highlights[i].icon === "delivery" && (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
                      </svg>
                    )}
                  </span>
                  <h4 className="font-display text-base text-brand-gold mb-1">{highlights[i].title}</h4>
                  <p className="text-brand-cream/60 text-xs leading-relaxed">{highlights[i].desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center">
          <h3 className="font-display text-2xl md:text-3xl text-brand-cream mb-12">
            رؤيتنا وقيمنا
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: "star", title: "الجودة", desc: "نختار أجود أنواع البن من أفضل المناطق حول العالم، ونخضعها لمعايير صارمة لضمان أعلى مستويات الجودة." },
              { icon: "sparkles", title: "الخبرة", desc: "أكثر من 25 عاماً من الخبرة في تحميص وطحن القهوة، نمزج بين التقنيات الحديثة والحرفية التقليدية." },
              { icon: "users", title: "الثقة", desc: "نلتزم بالشفافية والموثوقية في كل ما نقدمه، ونبني علاقات طويلة الأمد مع عملائنا وشركائنا." },
            ].map((item) => (
              <div key={item.title} className="bg-brand-cream/5 rounded-2xl p-8 border border-brand-gold/10 hover:border-brand-gold/30 transition-colors">
                <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-brand-gold/10 text-brand-gold mb-5">
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    {item.icon === "star" && (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.563.563 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.563.563 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
                    )}
                    {item.icon === "sparkles" && (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
                    )}
                    {item.icon === "users" && (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
                    )}
                  </svg>
                </span>
                <h4 className="font-display text-xl text-brand-cream mb-3">{item.title}</h4>
                <p className="text-brand-cream/60 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
