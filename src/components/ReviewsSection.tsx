import { ExternalLink, Star } from 'lucide-react';
import { CLINIC_CONFIG, getAuthorizedTestimonials } from '../config/clinic';

export function ReviewsSection() {
  const testimonials = getAuthorizedTestimonials();
  const { score, countLabel, note, reviewsUrl } = CLINIC_CONFIG.googleRating;

  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-[#F4F7FA] border-y border-[#EBF3F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-semibold text-[#0E7490] mb-2.5 sm:mb-3">
              Avaliações
            </p>
            <h2 className="font-display font-bold text-[#0B1F3A] text-[clamp(1.7rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.02em]">
              A confiança de quem conhece nosso trabalho.
            </h2>
            <p className="mt-3.5 sm:mt-4 text-[14.5px] sm:text-[15px] leading-[1.65] sm:leading-[1.68] text-[#334E68]">
              Preservamos a transparência em nossas informações. Novos relatos de pacientes só são
              publicados neste espaço mediante autorização expressa.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-6 sm:p-10 shadow-[0_12px_36px_-18px_rgba(11,31,58,0.12)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 sm:gap-8">
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-[44px] sm:text-[54px] font-bold leading-none text-[#0B1F3A] tabular-nums">
                    {score}
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-1" aria-label="5,0 de 5 estrelas">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className="w-[18px] h-[18px] sm:w-5 sm:h-5 fill-[#0E7490] text-[#0E7490]"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="text-[13px] sm:text-[13.5px] font-medium text-[#102A43]">
                      estrelas no Google · <span className="tabular-nums">{countLabel}</span>
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-[12.5px] text-[#627D98]">{note}</p>
              </div>

              <a
                href={reviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-[#CBD8E3] bg-white text-[#0B1F3A] text-[13px] sm:text-[13.5px] font-semibold hover:border-[#0E7490] hover:text-[#0E7490] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490] focus-visible:ring-offset-2"
              >
                <span>VER AVALIAÇÕES NO GOOGLE</span>
                <ExternalLink className="w-4 h-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>

            {/* Espaço preparado para depoimentos reais autorizados */}
            {testimonials.length > 0 && (
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {testimonials.map((item) => (
                  <blockquote
                    key={item.id}
                    className="bg-white rounded-xl p-6 border border-[#EBF3F7]"
                  >
                    <p className="text-[14.5px] leading-[1.65] text-[#334E68]">“{item.quote}”</p>
                    <footer className="mt-4 pt-3 border-t border-[#F4F7FA] text-[13px]">
                      <strong className="font-semibold text-[#0B1F3A]">{item.author}</strong>
                      <span className="text-[#627D98]"> · {item.roleOrContext}</span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
