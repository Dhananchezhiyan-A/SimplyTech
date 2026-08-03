import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { FaStar } from 'react-icons/fa';
import SectionTitle from '../common/SectionTitle';
import { testimonials } from '../../data/testimonials';
import 'swiper/css';
import 'swiper/css/pagination';

const Testimonials = () => (
  <section className="section-padding bg-white section-divider" aria-labelledby="testimonials-heading">
    <div className="container-custom">
      <SectionTitle
        subtitle="Testimonials"
        title="What Our Clients Say"
        description="Trusted by enterprise leaders across industries."
      />

      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={24}
        slidesPerView={1}
        pagination={{ clickable: true }}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
        className="pb-12 [&_.swiper-pagination-bullet-active]:bg-primary"
      >
        {testimonials.map((t, index) => (
          <SwiperSlide key={t.id}>
            <article className="flex h-full flex-col border border-border bg-white p-6">
              <div className="mb-4 flex gap-1" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <FaStar key={i} className="text-secondary text-sm" aria-hidden="true" />
                ))}
              </div>
              <p
                id={index === 0 ? 'testimonials-heading' : undefined}
                className="flex-1 text-sm leading-relaxed text-muted italic"
              >
                &ldquo;{t.content}&rdquo;
              </p>
              <footer className="mt-4 border-t border-border pt-4">
                <p className="font-semibold text-text">{t.name}</p>
                <p className="text-sm text-muted">{t.role}</p>
              </footer>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  </section>
);

export default Testimonials;
