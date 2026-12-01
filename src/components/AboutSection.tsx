import React from 'react';
import { Sun, Phone } from 'lucide-react';
import { Reveal } from './Reveal';
import { LotusEmblem } from './LotusEmblem';
import { ASHRAM_INFO } from '../data/ashramData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-24 bg-[#FDFBF7] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <Reveal className="max-w-3xl mx-auto text-center mb-14 sm:mb-16">
          <div className="inline-flex items-center justify-center gap-3 text-xs uppercase tracking-[0.22em] text-[#C48D38] font-semibold">
            <span className="h-px w-7 bg-[#E0A64B]" aria-hidden="true" />
            <span>About Us</span>
            <span className="h-px w-7 bg-[#E0A64B]" aria-hidden="true" />
          </div>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#162133] leading-[1.15]">
            Fogla Ashram Vrindavan | Peaceful Ashram Stay
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#555E6B]">
            AC &amp; Non-AC Rooms in Vrindavan | Fogla Ashram
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Real Atrium Photo + Floating "Heart of Vrindavan" Card */}
          <Reveal className="lg:col-span-6 relative pb-10 sm:pb-12">
            <div className="relative rounded-2xl overflow-hidden shadow-[0_20px_50px_-18px_rgba(22,33,51,0.18)] border border-[#E9DEC9]/80">
              <div className="overflow-hidden aspect-[4/3]">
                <img
                  src="/images/fogla-ashram-atrium.jpg"
                  alt="Spacious skylit marble atrium and guest room corridors at Fogla Ashram, Vrindavan"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>

            {/* Floating Bottom-Right Badge Card */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-0 sm:right-6 bg-white border border-[#EDE6D8] rounded-2xl p-4 sm:p-5 shadow-[0_18px_42px_-12px_rgba(22,33,51,0.16)] max-w-[300px] flex items-start gap-3.5 text-left">
              <div className="w-10 h-10 rounded-xl bg-[#FDF6EA] border border-[#F1DFC0] text-[#C48D38] flex items-center justify-center shrink-0">
                <LotusEmblem className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm sm:text-base font-bold text-[#162133] leading-snug">
                  Heart of Vrindavan
                </p>
                <p className="mt-1 text-xs text-[#555E6B] leading-relaxed">
                  Surrounded by lush greenery, peaceful gardens &amp; sacred energy.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Story Copy + Two Action/Highlight Cards */}
          <Reveal delay={1} className="lg:col-span-6 text-left">
            <h3 className="font-serif text-3xl sm:text-[2.15rem] font-normal text-[#162133] leading-[1.18]">
              Discover the Tranquil Beauty of Fogla Ashram
            </h3>

            <div className="mt-5 space-y-4 text-sm sm:text-[15px] text-[#4C5563] leading-relaxed">
              <p>
                Welcome to Fogla Ashram, a peaceful place to stay in the sacred city of Vrindavan.
                Located in Raman Reti, Fogla Ashram offers comfortable accommodation for pilgrims,
                families and devotees visiting Vrindavan.
              </p>
              <p>
                Choose from our AC and Non-AC rooms, including two-bed and four-bed accommodation
                options. Our Ashram provides a calm and welcoming environment for guests seeking a
                comfortable stay during their spiritual journey.
              </p>
              <p>
                Whether you are visiting Vrindavan for temple darshan, family trips, religious
                gatherings or spiritual activities, Fogla Ashram offers a convenient place to relax
                and spend time with your loved ones. Experience the spiritual atmosphere of
                Vrindavan and enjoy a peaceful stay at Fogla Ashram.
              </p>
            </div>

            {/* Card 1: Experience Yoga and Meditation */}
            <div className="mt-6 bg-white rounded-2xl p-5 sm:p-6 border border-[#E9DEC9] shadow-[0_10px_30px_-14px_rgba(22,33,51,0.08)]">
              <div className="flex items-center gap-2.5 text-[#162133]">
                <Sun className="w-5 h-5 text-[#E0A64B] shrink-0" />
                <h4 className="font-serif text-lg sm:text-xl font-normal text-[#162133]">
                  Experience Yoga and Meditation at Fogla Ashram
                </h4>
              </div>
              <p className="mt-2.5 text-xs sm:text-sm text-[#555E6B] leading-relaxed">
                At Fogla Ashram, you can join daily yoga and meditation sessions led by experienced
                teachers. These activities help you reduce stress, find inner peace, and improve
                your overall health. Many visitors say they feel refreshed and energized after their
                stay.
              </p>
            </div>

            {/* Card 2: Book Your Stay at Fogla Ashram Today */}
            <div className="mt-4 bg-white rounded-2xl p-5 sm:p-6 border border-[#E9DEC9] shadow-[0_10px_30px_-14px_rgba(22,33,51,0.08)]">
              <div className="flex items-center gap-2.5 text-[#162133]">
                <Phone className="w-4 h-4 text-[#C48D38] shrink-0" />
                <h4 className="font-serif text-lg sm:text-xl font-normal text-[#162133]">
                  Book Your Stay at Fogla Ashram Today
                </h4>
              </div>
              <p className="mt-2.5 text-xs sm:text-sm text-[#555E6B] leading-relaxed">
                Ready to experience the best ashram in Vrindavan? Call Fogla Ashram on{' '}
                <a
                  href={ASHRAM_INFO.phoneHref}
                  className="font-semibold text-[#162133] underline decoration-[#162133]/60 hover:text-[#C48D38] transition-colors"
                >
                  {ASHRAM_INFO.phoneDisplay}
                </a>{' '}
                to book your stay and start your journey towards peace and happiness.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Full-Width Split Banner: Why Fogla Ashram Feels Like a Home Away from Home */}
        <Reveal delay={1} className="mt-16 sm:mt-20">
          <div className="rounded-3xl overflow-hidden bg-[#111B2D] shadow-[0_24px_60px_-18px_rgba(17,27,45,0.35)] grid lg:grid-cols-12">
            {/* Left Image */}
            <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px]">
              <img
                src="/images/fogla-ashram-campus.jpg"
                alt="Devotees gathered peacefully on the lush green lawn of Fogla Ashram, Vrindavan"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Right Dark Navy Copy Panel */}
            <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-center text-left">
              <h3 className="font-serif text-3xl sm:text-4xl font-normal text-white leading-[1.15]">
                Why Fogla Ashram Feels Like a Home Away from Home
              </h3>
              <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed max-w-lg">
                Life can be busy and stressful. Fogla Ashram gives you a chance to slow down and
                focus on yourself. Here, you can learn more about your mind and soul through simple
                living, prayer, and spiritual talks.
              </p>
              <div className="mt-7">
                <a
                  href={ASHRAM_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#E0A64B] hover:bg-[#CE943B] text-[#162133] font-semibold text-sm sm:text-base leading-none px-7 py-3.5 shadow-[0_10px_25px_-6px_rgba(224,166,75,0.45)] transition-all duration-200 hover:-translate-y-0.5"
                >
                  <Phone className="w-4 h-4 fill-current shrink-0" />
                  <span>Book Now: {ASHRAM_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
