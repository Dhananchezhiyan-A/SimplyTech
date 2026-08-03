import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { TRUST_LOGOS } from '../../utils/constants';
import 'swiper/css';

const TrustLogos = () => (
  <section className="border-b border-border bg-accent py-8" aria-label="Trusted technology partners">
    <div className="container-custom">
      <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted">
        Trusted Technology Ecosystem
      </p>
      <Swiper
        modules={[Autoplay]}
        spaceBetween={48}
        slidesPerView={2}
        loop
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        breakpoints={{
          640: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          1024: { slidesPerView: 6 },
        }}
      >
        {TRUST_LOGOS.map((name) => (
          <SwiperSlide key={name}>
            <div className="flex h-12 items-center justify-center">
              <span className="text-sm font-semibold tracking-wide text-gray-400">
                {name}
              </span>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  </section>
);

export default TrustLogos;
