import React, { useState } from 'react';
import { Dictionary } from '../i18n';

interface BottegaPageProps {
  t: Dictionary;
}

const STORY_PHOTO_SRC = '/assets/aistudio/foto_gra_6958dc86.jpg';

export const BottegaPage: React.FC<BottegaPageProps> = ({ t }) => {
  const [storyPhotoFailed, setStoryPhotoFailed] = useState(false);
  const showStoryPlaceholder = STORY_PHOTO_SRC.startsWith('[') || storyPhotoFailed;

  return (
    <div>
      {/* Story & Quote */}
      <section className="border-b border-custom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <div className="text-xs uppercase tracking-widest text-[#B57F24] font-semibold mb-2">
                {t.bottega.eyebrow}
              </div>
              <h1
                className="font-display font-bold text-4xl lg:text-6xl uppercase text-[#231C16] mb-5"
                style={{ textWrap: 'balance' }}
              >
                {t.bottega.title}
              </h1>
              <p className="text-base text-[#3B3128] leading-relaxed max-w-2xl">
                {t.bottega.intro}
              </p>
            </div>

            <div className="lg:col-span-5 border border-custom p-6 sm:p-8 bg-[#EFE7D8]/60">
              <blockquote className="font-display text-2xl lg:text-3xl uppercase text-[#231C16] leading-tight mb-4">
                {t.bottega.quote}
              </blockquote>
              <p className="text-xs uppercase tracking-wider text-[#6C5D4F] font-medium">
                — {t.bottega.quoteAuthor}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Optional History / Storia Section */}
      {t.bottega.story && (
        <section className="border-b border-custom">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
            <h2
              className="font-display font-bold text-3xl lg:text-5xl uppercase text-[#231C16] mb-8"
              style={{ textWrap: 'balance' }}
            >
              {t.bottega.story.title}
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-7 grid grid-cols-1 lg:grid-cols-2 gap-6">
                {t.bottega.story.paragraphs.map((paragraph, index) => (
                  <p key={index} className="text-sm sm:text-base text-[#3B3128] leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="lg:col-span-5">
                <div className="w-full aspect-[4/3] border border-custom bg-[#EFE7D8] overflow-hidden">
                  {showStoryPlaceholder ? (
                    <div className="w-full h-full flex items-center justify-center p-6 text-center text-[#6C5D4F]">
                      <span className="font-mono-tabular text-xs uppercase tracking-widest">
                        [FOTO_GRA]
                      </span>
                    </div>
                  ) : (
                    <img
                      src={STORY_PHOTO_SRC}
                      alt={t.bottega.story.title}
                      onError={() => setStoryPhotoFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4-Step Process on Dark Surface */}
      <section className="bg-[#1E1813] text-[#F6F1E7] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
          <div className="mb-10">
            <div className="text-xs uppercase tracking-widest text-[#D8B47C] font-semibold mb-2">
              {t.bottega.processEyebrow}
            </div>
            <h2 className="font-display font-bold text-3xl lg:text-4xl uppercase">
              {t.bottega.processTitle}
            </h2>
          </div>

          <div className="divide-y divide-white/15 border-t border-b border-white/15">
            {t.bottega.steps.map((step) => (
              <div
                key={step.num}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-baseline"
              >
                <div className="md:col-span-2 font-mono-tabular text-sm text-[#D8B47C]">
                  {step.num}.
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-display font-bold text-2xl uppercase tracking-wide">
                    {step.title}
                  </h3>
                  <div className="text-xs text-[#B7AB9C] mt-0.5">{step.subtitle}</div>
                </div>
                <div className="md:col-span-6 text-sm text-[#D8CEC0] leading-relaxed">
                  {step.text}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Valleys & Harvest Origins */}
      <section className="border-b border-custom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
          <div className="mb-8">
            <div className="text-xs uppercase tracking-widest text-[#B57F24] font-semibold mb-2">
              {t.bottega.valleysEyebrow}
            </div>
            <h2 className="font-display font-bold text-3xl lg:text-4xl uppercase text-[#231C16]">
              {t.bottega.valleysTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.bottega.valleys.map((valley) => (
              <div key={valley.name} className="border border-custom p-6 bg-[#F6F1E7]">
                <div className="font-mono-tabular text-xs text-[#A8442A] mb-2">
                  {valley.altitude}
                </div>
                <h3 className="font-display font-bold text-2xl uppercase text-[#231C16] mb-1">
                  {valley.name}
                </h3>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#6C5D4F] mb-3">
                  {valley.harvest}
                </div>
                <p className="text-sm text-[#4A3F35] leading-relaxed">{valley.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Attributable Customer Testimonials */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
          <div className="mb-8">
            <div className="text-xs uppercase tracking-widest text-[#B57F24] font-semibold mb-2">
              {t.bottega.voicesEyebrow}
            </div>
            <h2 className="font-display font-bold text-3xl lg:text-4xl uppercase text-[#231C16]">
              {t.bottega.voicesTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.bottega.testimonials.map((item) => (
              <div
                key={item.author}
                className="border border-custom p-6 bg-[#EFE7D8]/45 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="text-xs text-[#6C5D4F] uppercase tracking-wider mb-3">
                    {item.product}
                  </div>
                  <p className="text-sm leading-relaxed text-[#231C16]">“{item.quote}”</p>
                </div>
                <div className="pt-4 border-t border-custom">
                  <div className="text-sm font-semibold text-[#231C16]">{item.author}</div>
                  <div className="text-xs text-[#6C5D4F]">{item.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
