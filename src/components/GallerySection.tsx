import { useState, useEffect, useRef, type ChangeEvent } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ImagePlus,
  Maximize2,
  Trash2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ClinicEmblem } from './ClinicEmblem';
import {
  CLINIC_INFO,
  INITIAL_GALLERY_PHOTOS,
  type GalleryPhoto,
} from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';

const GALLERY_STORAGE_KEY = 'drmczulu_custom_gallery_v1';

type GalleryFilter = 'all' | 'official' | 'signage' | 'spaces';

const FILTER_TAB_IDS: GalleryFilter[] = ['all', 'official', 'signage', 'spaces'];

function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 1200;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => reject(new Error('Could not decode selected image.'));
      img.src = reader.result as string;
    };
    reader.onerror = () => reject(new Error('Could not read selected file.'));
    reader.readAsDataURL(file);
  });
}

export function GallerySection() {
  const { isZulu, t } = useLanguage();
  const [customPhotos, setCustomPhotos] = useState<GalleryPhoto[]>(() => {
    try {
      const saved = localStorage.getItem(GALLERY_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as GalleryPhoto[];
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [lightboxPhotoId, setLightboxPhotoId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [uploadError, setUploadError] = useState('');
  const [uploadNotice, setUploadNotice] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const allPhotos = [...customPhotos, ...INITIAL_GALLERY_PHOTOS];
  const filteredPhotos =
    filter === 'all' ? allPhotos : allPhotos.filter((item) => item.category === filter);

  const lightboxIndex = lightboxPhotoId
    ? filteredPhotos.findIndex((item) => item.id === lightboxPhotoId)
    : -1;
  const activePhoto = lightboxIndex >= 0 ? filteredPhotos[lightboxIndex] : null;

  useEffect(() => {
    if (!activePhoto) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxPhotoId(null);
      } else if (e.key === 'ArrowRight') {
        const nextIdx = (lightboxIndex + 1) % filteredPhotos.length;
        setLightboxPhotoId(filteredPhotos[nextIdx].id);
      } else if (e.key === 'ArrowLeft') {
        const prevIdx = (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
        setLightboxPhotoId(filteredPhotos[prevIdx].id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhoto, lightboxIndex, filteredPhotos]);

  const handleOpenUpload = () => {
    setUploadError('');
    setUploadNotice('');
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploadError('');
    setUploadNotice('');

    const fileList = Array.from(files).slice(0, 4);
    const added: GalleryPhoto[] = [];

    for (const file of fileList) {
      if (!file.type.startsWith('image/')) {
        setUploadError(t.gallery.invalidFileError);
        continue;
      }
      try {
        const dataUrl = await compressImageFile(file);
        const cleanTitle = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ').trim();
        added.push({
          id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          src: dataUrl,
          alt: cleanTitle || 'Uploaded Dr MC Zulu Medical Centre gallery photo',
          title: cleanTitle || 'Clinic Gallery Photo',
          titleZu: cleanTitle || 'Isithombe Somtholampilo',
          caption: 'Added to the Dr MC Zulu Medical Centre website gallery.',
          captionZu: 'Kungezwe kugalari yewebhusayithi yakwaDokotela MC Zulu Medical Centre.',
          category: 'official',
          categoryLabel: 'Official & Facebook',
          categoryLabelZu: 'Esemthethweni & Facebook',
          sourceLabel: 'Clinic Upload',
          sourceLabelZu: 'Kufakwe Ngumtholampilo',
          aspectClass: 'aspect-[4/3]',
          objectPositionClass: 'object-center',
          userUploaded: true,
        });
      } catch {
        setUploadError(t.gallery.processError);
      }
    }

    if (added.length > 0) {
      const next = [...added, ...customPhotos].slice(0, 8);
      setCustomPhotos(next);
      setFilter('all');
      try {
        localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(next));
      } catch {
        setUploadError(t.gallery.storageError);
      }
      setUploadNotice(
        added.length === 1 ? t.gallery.uploadedOne : t.gallery.uploadedMany(added.length)
      );
    }

    e.target.value = '';
  };

  const handleRemoveCustomPhoto = (id: string) => {
    const next = customPhotos.filter((item) => item.id !== id);
    setCustomPhotos(next);
    if (lightboxPhotoId === id) {
      setLightboxPhotoId(null);
    }
    try {
      localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write errors
    }
  };

  const handlePrevLightbox = () => {
    if (filteredPhotos.length === 0) return;
    const prevIdx = (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
    setLightboxPhotoId(filteredPhotos[prevIdx].id);
  };

  const handleNextLightbox = () => {
    if (filteredPhotos.length === 0) return;
    const nextIdx = (lightboxIndex + 1) % filteredPhotos.length;
    setLightboxPhotoId(filteredPhotos[nextIdx].id);
  };

  return (
    <section
      id="gallery"
      className="py-20 lg:py-28 bg-white border-b border-[#18223A]/10"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#18223A]/10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#475569]">{t.gallery.kicker}</p>
            <h2 className="mt-3 text-[clamp(2rem,3.5vw,3rem)] font-extrabold tracking-tight text-[#18223A] leading-tight">
              {t.gallery.heading}
            </h2>
            <p className="mt-3 text-base text-[#475569] leading-relaxed">{t.gallery.intro}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileChange}
              className="hidden"
              aria-label={t.gallery.addPhotos}
            />
            <button
              type="button"
              onClick={handleOpenUpload}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#18223A] bg-[#F8FAFB] hover:bg-[#EFF4F6] border border-[#18223A]/15 rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98]"
            >
              <ImagePlus className="w-4 h-4 text-[#0E8F98]" aria-hidden="true" />
              <span>{t.gallery.addPhotos}</span>
            </button>

            <a
              href={CLINIC_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#18223A] hover:bg-[#0E8F98] rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98]"
            >
              <span>{t.gallery.moreOnFacebook}</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Upload Feedback */}
        {uploadNotice && (
          <div
            role="status"
            className="mt-6 p-3.5 bg-[#E8F5F6] border border-[#0E8F98]/30 text-sm text-[#18223A]"
          >
            {uploadNotice}
          </div>
        )}
        {uploadError && (
          <div
            role="alert"
            className="mt-6 p-3.5 bg-red-50 border border-red-200 text-sm text-red-800"
          >
            {uploadError}
          </div>
        )}

        {/* Filter Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter gallery photos by category"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTER_TAB_IDS.map((tabId) => {
              const active = filter === tabId;
              return (
                <button
                  key={tabId}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tabId)}
                  className={`px-4 py-2 text-sm font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98] ${
                    active
                      ? 'bg-[#0E8F98] text-white'
                      : 'bg-[#F8FAFB] text-[#475569] border border-[#18223A]/12 hover:border-[#18223A]/30 hover:text-[#18223A]'
                  }`}
                >
                  {t.gallery.tabs[tabId]}
                </button>
              );
            })}
          </div>

          <p className="font-mono tabular-nums text-xs sm:text-sm text-[#64748B]">
            {t.gallery.showingPrefix} {filteredPhotos.length} {t.gallery.showingMiddle}{' '}
            {allPhotos.length} {t.gallery.showingSuffix}
          </p>
        </div>

        {/* Asymmetric Editorial Photo Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo, index) => {
            const isFeatured = filter === 'all' && photo.featured && index === 0;
            const hasFailed = Boolean(failedImages[photo.id]);
            const displayTitle = isZulu ? (photo.titleZu ?? photo.title) : photo.title;
            const displayCaption = isZulu ? (photo.captionZu ?? photo.caption) : photo.caption;
            const displayCategory = isZulu
              ? (photo.categoryLabelZu ?? photo.categoryLabel)
              : photo.categoryLabel;
            const displaySource = isZulu
              ? (photo.sourceLabelZu ?? photo.sourceLabel)
              : photo.sourceLabel;

            return (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(index * 0.05, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group bg-[#F8FAFB] border border-[#18223A]/12 hover:border-[#0E8F98] transition-colors flex flex-col justify-between overflow-hidden ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2' : 'col-span-1'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxPhotoId(photo.id)}
                  aria-label={displayTitle}
                  className="relative w-full overflow-hidden bg-[#EFF4F6] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0E8F98]"
                >
                  <div
                    className={`w-full overflow-hidden ${
                      isFeatured ? 'aspect-[16/10]' : 'aspect-[4/3]'
                    }`}
                  >
                    {!hasFailed ? (
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [photo.id]: true }))
                        }
                        className={`w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02] ${
                          photo.objectPositionClass ?? 'object-center'
                        }`}
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-white">
                        <ClinicEmblem size={64} />
                        <p className="mt-3 text-sm font-bold text-[#18223A]">{displayTitle}</p>
                        <p className="mt-1 text-xs text-[#64748B]">{displaySource}</p>
                      </div>
                    )}
                  </div>

                  {/* Subtle expand affordance on hover */}
                  <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 bg-[#18223A]/85 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-150 rounded-xs">
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>

                <figcaption className="p-5 sm:p-6 bg-white border-t border-[#18223A]/10 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs text-[#64748B]">
                      <span>
                        <span className="font-semibold text-[#0E8F98]">{displayCategory}</span>
                        <span aria-hidden="true" className="mx-1.5">
                          ·
                        </span>
                        <span>{displaySource}</span>
                      </span>
                      <span className="font-mono tabular-nums shrink-0">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h3 className="mt-2 text-base sm:text-lg font-bold text-[#18223A] leading-snug">
                      {displayTitle}
                    </h3>

                    <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                      {displayCaption}
                    </p>
                  </div>

                  {photo.userUploaded && (
                    <div className="mt-4 pt-3 border-t border-[#18223A]/8 flex justify-end">
                      <button
                        type="button"
                        onClick={() => handleRemoveCustomPhoto(photo.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-red-700 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.gallery.removePhoto}</span>
                      </button>
                    </div>
                  )}
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-label={isZulu ? (activePhoto.titleZu ?? activePhoto.title) : activePhoto.title}
            onClick={() => setLightboxPhotoId(null)}
            className="fixed inset-0 z-50 bg-[#11182B]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-white border border-white/15 overflow-hidden"
            >
              {/* Lightbox Header */}
              <div className="px-5 sm:px-6 py-4 bg-[#18223A] text-white flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-[#7BDCE2]">
                    {isZulu
                      ? (activePhoto.categoryLabelZu ?? activePhoto.categoryLabel)
                      : activePhoto.categoryLabel}{' '}
                    ·{' '}
                    {isZulu
                      ? (activePhoto.sourceLabelZu ?? activePhoto.sourceLabel)
                      : activePhoto.sourceLabel}
                  </p>
                  <p className="mt-0.5 text-sm sm:text-base font-bold truncate">
                    {isZulu ? (activePhoto.titleZu ?? activePhoto.title) : activePhoto.title}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono tabular-nums text-xs text-white/75 mr-1">
                    {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                    {String(filteredPhotos.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={handlePrevLightbox}
                    aria-label="Previous photo"
                    className="w-9 h-9 inline-flex items-center justify-center border border-white/20 text-white hover:bg-white/10 rounded-xs transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextLightbox}
                    aria-label="Next photo"
                    className="w-9 h-9 inline-flex items-center justify-center border border-white/20 text-white hover:bg-white/10 rounded-xs transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxPhotoId(null)}
                    aria-label="Close photo viewer"
                    className="w-9 h-9 inline-flex items-center justify-center border border-white/20 text-white hover:bg-[#0E8F98] rounded-xs transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Lightbox Image Viewport */}
              <div className="bg-[#0C1220] flex items-center justify-center max-h-[68vh] overflow-hidden">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[68vh] w-auto max-w-full object-contain"
                />
              </div>

              {/* Lightbox Caption Bar */}
              <div className="px-5 sm:px-6 py-4 bg-white border-t border-[#18223A]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-sm text-[#475569] leading-relaxed">
                  {isZulu ? (activePhoto.captionZu ?? activePhoto.caption) : activePhoto.caption}
                </p>
                <a
                  href={CLINIC_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E8F98] hover:text-[#18223A] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{t.gallery.visitFacebook}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
