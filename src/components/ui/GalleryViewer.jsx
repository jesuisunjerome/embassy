import {
  ArrowLeft,
  ArrowRight,
  Download,
  Expand,
  Grid2X2,
  MapPin,
  Share2,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

export const GalleryViewer = ({
  images = [],
  category,
  initialIndex = 0,
  open = false,
  onClose,
}) => {
  const [activeIndex, setActiveIndex] = useState(initialIndex);

  const activeImage = useMemo(
    () => images[activeIndex] || images[0],
    [images, activeIndex],
  );

  const goNext = () => {
    setActiveIndex((current) =>
      current === images.length - 1 ? 0 : current + 1,
    );
  };

  const goPrev = () => {
    setActiveIndex((current) =>
      current === 0 ? images.length - 1 : current - 1,
    );
  };

  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
      return;
    }

    document.exitFullscreen?.();
  };

  const handleShare = async () => {
    if (!activeImage?.image) return;

    if (navigator.share) {
      await navigator.share({
        title: activeImage.title || category?.title || "Galerie Haïti",
        text:
          activeImage.desc || category?.desc || "Découvrez Haïti autrement.",
        url: activeImage.image,
      });
      return;
    }

    await navigator.clipboard?.writeText(activeImage.image);
  };

  useEffect(() => {
    setActiveIndex(initialIndex);
  }, [initialIndex, open]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose?.();
      if (event.key === "ArrowRight") goNext();
      if (event.key === "ArrowLeft") goPrev();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, images.length]);

  if (!open || !activeImage) return null;

  return (
    <div className="fixed inset-0 z-[9999] h-dvh overflow-hidden bg-black text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_8%,rgba(210,16,52,0.2),transparent_32%),radial-gradient(circle_at_80%_20%,rgba(0,32,159,0.28),transparent_34%)]" />

      <header className="absolute left-3 right-3 top-3 z-30 flex items-center justify-between rounded-2xl border border-white/10 bg-black/75 px-3 py-3 backdrop-blur-xl md:left-5 md:right-5 md:top-5 md:px-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="truncate rounded-full bg-secondary px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] md:text-xs">
            {category?.title || "Galerie"}
          </span>

          <span className="shrink-0 text-sm font-black text-white/70">
            {activeIndex + 1} / {images.length}
          </span>
        </div>

        <div className="flex items-center gap-1 md:gap-2">
          <button
            type="button"
            onClick={handleFullscreen}
            className="hidden items-center gap-2 rounded-full px-4 py-2 text-sm font-black text-white/70 hover:bg-white/10 lg:inline-flex">
            <Expand size={17} />
            Plein écran
          </button>

          <a
            href={activeImage.image}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full px-4 py-2 text-sm font-black text-white/70 hover:bg-white/10 lg:inline-flex">
            <Download size={17} />
            Télécharger
          </a>

          <button
            type="button"
            onClick={handleShare}
            className="hidden items-center gap-2 rounded-full px-4 py-2 text-sm font-black text-white/70 hover:bg-white/10 md:inline-flex">
            <Share2 size={17} />
            Partager
          </button>

          <button
            type="button"
            onClick={onClose}
            className="flex size-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-white hover:text-primary">
            <X size={20} />
          </button>
        </div>
      </header>

      <main className="relative z-10 h-dvh px-3 pb-3 pt-24 md:px-5 md:pb-5 md:pt-28">
        <div className="mx-auto grid h-full max-w-[1500px] min-h-0 gap-4 lg:grid-cols-[minmax(0,1fr)_440px]">
          <section className="flex min-h-0 flex-col">
            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-[2rem] border border-white/10 bg-white/5">
              <img
                src={activeImage.image}
                alt={activeImage.title || "Galerie"}
                className="max-h-full max-w-full object-contain shadow-2xl"
              />

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    className="absolute left-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 backdrop-blur transition hover:bg-white hover:text-primary md:size-12">
                    <ArrowLeft size={22} />
                  </button>

                  <button
                    type="button"
                    onClick={goNext}
                    className="absolute right-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 backdrop-blur transition hover:bg-white hover:text-primary md:size-12">
                    <ArrowRight size={22} />
                  </button>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="mt-3 shrink-0 rounded-2xl border border-white/10 bg-white/10 p-3 backdrop-blur">
                <div className="flex gap-3 overflow-x-auto">
                  {images.map((item, index) => (
                    <button
                      key={`${item.image}-${index}`}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className={`h-16 w-28 shrink-0 overflow-hidden rounded-xl border-2 transition md:h-20 md:w-36 ${
                        activeIndex === index
                          ? "border-secondary opacity-100"
                          : "border-transparent opacity-50 hover:opacity-100"
                      }`}>
                      <img
                        src={item.image}
                        alt={item.title || "Miniature"}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>

          <aside className="hidden min-h-0 overflow-hidden rounded-[2rem] border border-white/10 bg-black/70 backdrop-blur-xl lg:flex lg:flex-col">
            <div className="min-h-0 flex-1 overflow-y-auto p-6 pr-4">
              <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-white/60">
                Données importantes
              </span>

              <h2 className="mt-6 text-4xl font-black leading-tight">
                {activeImage.title || category?.title}
              </h2>

              {activeImage.location && (
                <p className="mt-4 flex items-center gap-2 text-sm font-bold text-white/60">
                  <MapPin size={17} className="text-secondary" />
                  {activeImage.location}
                </p>
              )}

              <p className="mt-6 text-sm leading-8 text-white/70">
                {activeImage.desc || category?.desc}
              </p>

              <div className="mt-8 grid gap-4">
                {activeImage.category && (
                  <InfoBox label="Catégorie" value={activeImage.category} />
                )}

                {activeImage.period && (
                  <InfoBox label="Période" value={activeImage.period} />
                )}

                {activeImage.technique && (
                  <InfoBox
                    label="Technique / support"
                    value={activeImage.technique}
                  />
                )}

                {activeImage.importance && (
                  <div className="rounded-2xl bg-secondary/15 p-4">
                    <p className="text-xs font-black uppercase tracking-[0.2em] text-secondary">
                      Importance culturelle
                    </p>
                    <p className="mt-2 text-sm leading-7 text-white/75">
                      {activeImage.importance}
                    </p>
                  </div>
                )}
              </div>

              {activeImage.details?.length > 0 && (
                <div className="mt-8">
                  <p className="text-xs font-black uppercase tracking-[0.22em] text-secondary">
                    Détails à retenir
                  </p>

                  <div className="mt-4 space-y-3">
                    {activeImage.details.map((detail) => (
                      <div
                        key={detail}
                        className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-7 text-white/70">
                        {detail}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {category?.facts?.length > 0 && (
                <div className="mt-8">
                  <p className="text-xs font-black uppercase tracking-[0.22em] text-secondary">
                    Informations clés
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {category.facts.map((fact) => (
                      <span
                        key={fact}
                        className="rounded-full bg-white/10 px-4 py-2 text-xs font-black text-white/70">
                        {fact}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 grid gap-3">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/10 px-6 py-4 text-sm font-black text-white transition hover:bg-white hover:text-primary">
                  <ArrowLeft size={18} />
                  Image précédente
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-6 py-4 text-sm font-black text-white transition hover:bg-secondary/90">
                  Image suivante
                  <ArrowRight size={18} />
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/10 px-6 py-4 text-sm font-black text-white transition hover:bg-white hover:text-primary">
                  <Share2 size={18} />
                  Partager
                </button>

                <a
                  href={activeImage.image}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/10 px-6 py-4 text-sm font-black text-white transition hover:bg-white hover:text-primary">
                  <Download size={18} />
                  Télécharger
                </a>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <button
                  type="button"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-black text-primary transition hover:bg-slate-100">
                  <Grid2X2 size={18} />
                  Voir toutes les images
                </button>
              </div>
            </div>
          </aside>

          <section className="shrink-0 rounded-2xl border border-white/10 bg-black/70 p-4 backdrop-blur lg:hidden">
            <h2 className="text-2xl font-black">
              {activeImage.title || category?.title}
            </h2>

            {activeImage.location && (
              <p className="mt-2 flex items-center gap-2 text-sm font-bold text-white/60">
                <MapPin size={16} className="text-secondary" />
                {activeImage.location}
              </p>
            )}

            <p className="mt-3 text-sm leading-7 text-white/70">
              {activeImage.desc || category?.desc}
            </p>
          </section>
        </div>
      </main>
    </div>
  );
};

const InfoBox = ({ label, value }) => (
  <div className="rounded-2xl bg-white/10 p-4">
    <p className="text-xs font-black uppercase tracking-[0.2em] text-white/40">
      {label}
    </p>
    <p className="mt-2 text-sm font-black text-white/80">{value}</p>
  </div>
);
