import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Box, Mail, Maximize2, X } from 'lucide-react';
import { SCULPTURES } from '../data/sculptures';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import ArtworkImage from '../components/ArtworkImage';
import SculptureCard from '../components/SculptureCard';
import WhatsAppButton from '../components/WhatsAppButton';

export default function SculptureDetail() {
  const { id } = useParams<{ id: string }>();
  const sculpture = SCULPTURES.find((item) => item.id === id);

  useDocumentTitle(
    sculpture ? `${sculpture.title} | ALA Sculptures` : 'Sculpture Not Found | ALA',
    sculpture?.shortDescription
  );

  const [selectedImage, setSelectedImage] = useState(sculpture?.image || '');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (sculpture) {
      setSelectedImage(sculpture.image);
      setLightboxOpen(false);
    }
  }, [sculpture]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen]);

  if (!sculpture) {
    return (
      <div className="bg-[#171717] text-[#F2EEE5] pt-36 pb-28 px-6 text-center min-h-[75vh] flex flex-col items-center justify-center">
        <p className="text-xs tracking-[0.22em] uppercase text-[#B69A70]">ALA Catalogue</p>
        <h1 className="mt-3 font-serif text-4xl text-[#FFFFFF]">Sculpture Not Found</h1>
        <p className="mt-3 text-sm text-[#F2EEE5]/70 max-w-md">
          The requested sculpture record could not be located in the current archive.
        </p>
        <Link
          to="/sculptures"
          className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 bg-[#B69A70] text-[#171717] text-xs tracking-[0.18em] uppercase font-semibold hover:bg-[#CBB38C] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Collection</span>
        </Link>
      </div>
    );
  }

  const related = SCULPTURES.filter((item) => item.id !== sculpture.id).slice(0, 3);
  const enquirySubject = encodeURIComponent(`Acquisition Enquiry: ${sculpture.title} (${sculpture.accessionNumber})`);

  return (
    <div className="bg-[#171717] text-[#F2EEE5] pt-20 min-h-screen">
      {/* Breadcrumb Bar */}
      <div className="border-b border-[#B69A70]/20 px-6 lg:px-10 py-5">
        <div className="max-w-[1360px] mx-auto flex items-center justify-between gap-4 text-xs">
          <Link
            to="/sculptures"
            className="inline-flex items-center gap-2 tracking-[0.16em] uppercase text-[#B69A70] hover:text-[#FFFFFF] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Sculptures</span>
          </Link>
          <span className="text-[#F2EEE5]/55 tabular-nums">{sculpture.accessionNumber}</span>
        </div>
      </div>

      {/* Main Museum Accession Detail */}
      <section className="py-14 lg:py-20 px-6 lg:px-10">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Artwork Imagery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[3/4] w-full border border-[#B69A70]/25 bg-[#201E1C] overflow-hidden group">
              <ArtworkImage
                src={selectedImage || sculpture.image}
                alt={`${sculpture.title} — ${sculpture.material}`}
                loading="eager"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Enlarge sculpture photograph"
                className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-3.5 py-2 bg-[#171717]/85 border border-[#B69A70]/45 text-xs tracking-[0.14em] uppercase text-[#F2EEE5] hover:text-[#B69A70] transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Inspect</span>
              </button>
            </div>

            {sculpture.galleryImages.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {sculpture.galleryImages.map((imgSrc, idx) => (
                  <button
                    key={`${imgSrc}-${idx}`}
                    type="button"
                    onClick={() => setSelectedImage(imgSrc)}
                    aria-label={`View angle ${idx + 1}`}
                    className={`aspect-square overflow-hidden border transition-colors cursor-pointer ${
                      selectedImage === imgSrc
                        ? 'border-[#B69A70]'
                        : 'border-[#F2EEE5]/15 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <ArtworkImage src={imgSrc} alt={`${sculpture.title} view ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Accession Metadata & Enquiry */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex items-center gap-2.5 text-xs tracking-[0.16em] uppercase text-[#B69A70]">
              <span>{sculpture.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{sculpture.accessionNumber}</span>
            </div>

            <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-[54px] font-medium text-[#FFFFFF] leading-[1.08]">
              {sculpture.title}
            </h1>

            <p className="mt-6 text-base text-[#F2EEE5]/80 leading-[1.8] max-w-prose">
              {sculpture.fullDescription}
            </p>

            {/* Museum Accession Definition List */}
            <dl className="mt-10 border-t border-[#B69A70]/25 divide-y divide-[#F2EEE5]/10 text-sm">
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-xs tracking-[0.16em] uppercase text-[#B69A70]">Medium</dt>
                <dd className="sm:col-span-2 text-[#F2EEE5]">{sculpture.material}</dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-xs tracking-[0.16em] uppercase text-[#B69A70]">Dimensions</dt>
                <dd className="sm:col-span-2 text-[#F2EEE5] tabular-nums">{sculpture.dimensions}</dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-xs tracking-[0.16em] uppercase text-[#B69A70]">Approx. Weight</dt>
                <dd className="sm:col-span-2 text-[#F2EEE5] tabular-nums">{sculpture.weight}</dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-xs tracking-[0.16em] uppercase text-[#B69A70]">Surface Finish</dt>
                <dd className="sm:col-span-2 text-[#F2EEE5]">{sculpture.finish}</dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-xs tracking-[0.16em] uppercase text-[#B69A70]">Edition</dt>
                <dd className="sm:col-span-2 text-[#F2EEE5]">{sculpture.edition}</dd>
              </div>
            </dl>

            {/* Dedicated Enquiry Actions */}
            <div className="mt-10 flex flex-col sm:flex-row flex-wrap gap-3.5">
              <Link
                to={`/contact?subject=${enquirySubject}`}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#B69A70] text-[#171717] text-xs tracking-[0.18em] uppercase font-semibold hover:bg-[#CBB38C] transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4" />
                <span>Enquire About This Work</span>
              </Link>

              <WhatsAppButton
                variant="outline"
                label="WhatsApp Enquiry"
                message={`Hello ALA Studio, I would like to enquire about "${sculpture.title}" (${sculpture.accessionNumber}).`}
                className="py-4"
              />

              {sculpture.model3dId && (
                <Link
                  to={`/3d-gallery?model=${sculpture.model3dId}`}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-[#201E1C] border border-[#F2EEE5]/20 text-[#F2EEE5] text-xs tracking-[0.18em] uppercase font-medium hover:border-[#B69A70] hover:text-[#B69A70] transition-colors whitespace-nowrap"
                >
                  <Box className="w-4 h-4" />
                  <span>Inspect 3D Study</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Works */}
      <section className="py-20 px-6 lg:px-10 border-t border-[#B69A70]/20 bg-[#1B1917]">
        <div className="max-w-[1360px] mx-auto">
          <h2 className="font-serif text-3xl lg:text-4xl text-[#FFFFFF] mb-10">
            Related Works in the Archive
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {related.map((item) => (
              <SculptureCard key={item.id} sculpture={item} tone="dark" />
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Image Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Fullscreen photograph of ${sculpture.title}`}
          className="fixed inset-0 z-[100] bg-[#171717]/95 flex flex-col items-center justify-center p-6"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close fullscreen image"
            className="absolute top-6 right-6 w-11 h-11 inline-flex items-center justify-center border border-[#B69A70]/40 text-[#F2EEE5] hover:border-[#B69A70] hover:text-[#B69A70] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={selectedImage || sculpture.image}
            alt={sculpture.title}
            referrerPolicy="no-referrer"
            className="max-h-[82vh] max-w-full object-contain"
          />
          <p className="mt-4 font-serif italic text-base text-[#F2EEE5]/85">
            {sculpture.title} · {sculpture.material}
          </p>
        </div>
      )}
    </div>
  );
}
