import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { useTranslation } from "react-i18next";

const SRC = "/videos/stratum-45s.mp4";
const POSTER = "/videos/stratum-45s.jpg";

/* Nothing but the cover image loads until the visitor presses play. */
export const StratumVideo = () => {
  const { t } = useTranslation();
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    setStarted(true);
    video.current?.play().catch(() => undefined);
    video.current?.focus();
  };

  return (
    <section id="stratum-video" className="py-20 sm:py-28">
      <div className="container mx-auto px-6 md:px-20 lg:px-28 max-w-[1600px]">
        <div className="max-w-3xl">
          <h2 className="text-heading">
            {t("stratumVideo.titleA")} <span className="text-gradient italic font-light">{t("stratumVideo.titleB")}</span>
          </h2>
          <p className="text-subheading mt-6">{t("stratumVideo.body")}</p>
        </div>
        <div className="relative mt-10 aspect-video border border-foreground/15 overflow-hidden bg-card">
          <video
            ref={video}
            src={SRC}
            poster={POSTER}
            preload="none"
            playsInline
            controls={started}
            aria-label={t("stratumVideo.alt")}
            className="w-full h-full object-contain"
          />
          {!started && (
            <button
              type="button"
              onClick={play}
              aria-label={t("stratumVideo.play")}
              className="group absolute inset-0 flex items-end p-2 sm:p-8 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary"
            >
              <span className="inline-flex items-center gap-2 sm:gap-3 bg-primary text-primary-foreground px-3 py-2 text-sm sm:text-base sm:px-7 sm:py-4 font-medium group-hover:opacity-90 transition-opacity">
                <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current" aria-hidden="true" />
                {t("stratumVideo.cta")}
              </span>
            </button>
          )}
        </div>
        <p className="text-sm text-muted-foreground mt-4">{t("stratumVideo.note")}</p>
      </div>
    </section>
  );
};
