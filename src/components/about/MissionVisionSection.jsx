import { Compass, Target } from 'lucide-react';
import { missionVisionData } from '@/data/about/aboutData';

export function MissionVisionSection() {
  return (
    <section aria-label="Our Mission and Vision" className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left Half – Mission (Medium-Deep Royal Green) */}
        <div className="group relative flex flex-col justify-between bg-[#094C21] px-6 py-14 sm:px-12 sm:py-18 lg:px-16 lg:py-24 text-white transition-colors duration-300 hover:bg-[#073E1B]">
          <div className="mb-10 flex items-center justify-between">
            <span className="font-heading text-xs font-extrabold uppercase tracking-[0.22em] text-[#86EFAC]">
              {missionVisionData.mission.eyebrow}
            </span>
            <span className="inline-flex h-12 w-12 items-center justify-center border border-white/20 bg-white/10 text-[#86EFAC] transition-transform duration-300 group-hover:scale-105">
              <Target className="h-5 w-5" aria-hidden="true" />
            </span>
          </div>

          <h2 className="font-heading text-[24px] sm:text-[30px] lg:text-[34px] font-bold leading-[1.28] tracking-[-0.02em] text-white">
            &ldquo;{missionVisionData.mission.text}&rdquo;
          </h2>
        </div>

        {/* Right Half – Vision (Clean Off-White) */}
        <div className="group relative flex flex-col justify-between bg-[#FAF9F5] px-6 py-14 sm:px-12 sm:py-18 lg:px-16 lg:py-24 text-[#062E14] transition-colors duration-300 hover:bg-white">
          <div className="mb-10 flex items-center justify-between">
            <span className="font-heading text-xs font-extrabold uppercase tracking-[0.22em] text-[#0A5424]">
              {missionVisionData.vision.eyebrow}
            </span>
            <span className="inline-flex h-12 w-12 items-center justify-center border border-[#0A5424]/20 bg-[#E6F1EA] text-[#0A5424] transition-transform duration-300 group-hover:scale-105">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </span>
          </div>

          <h2 className="font-heading text-[24px] sm:text-[30px] lg:text-[34px] font-bold leading-[1.28] tracking-[-0.02em] text-[#062E14]">
            &ldquo;{missionVisionData.vision.text}&rdquo;
          </h2>
        </div>
      </div>
    </section>
  );
}
