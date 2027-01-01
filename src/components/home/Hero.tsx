import { HERO, SITE_NAME } from "@root/constants/site";
import { croppedPhoto } from "@root/lib/cloudinary";

/** One photo with the site name on it, at the top of the first page. */
const Hero = () => (
  <section className="relative mb-12 sm:mb-20">
    {/* eslint-disable-next-line @next/next/no-img-element -- Cloudinary sizes it */}
    <img
      src={croppedPhoto(HERO.photo, 1080, 440)}
      srcSet={`${croppedPhoto(HERO.photo, 780, 520)} 780w, ${croppedPhoto(HERO.photo, 1080, 440)} 1080w, ${croppedPhoto(HERO.photo, 2160, 880)} 2160w`}
      sizes="(min-width: 1160px) 1080px, 100vw"
      alt=""
      fetchPriority="high"
      className="block w-full h-[260px] sm:h-[440px] object-cover"
    />
    <div aria-hidden className="absolute inset-0 bg-veil/15" />
    <h1 className="absolute inset-0 flex items-center justify-center px-8 pb-10 sm:pb-64 text-center font-name italic font-medium text-[28px] sm:text-[36px] leading-tight tracking-[0.04em] text-white">
      {SITE_NAME}
    </h1>
  </section>
);

export default Hero;
