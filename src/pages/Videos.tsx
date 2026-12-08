import { useState, useMemo, useRef, useEffect } from 'react';
import { Film, Upload, Link2, Check } from 'lucide-react';
import {
  STUDIO_VIDEOS,
  VIDEO_CATEGORIES,
  type StudioVideoItem,
  type VideoCategory,
} from '../data/videos';
import { STUDIO_MEDIA } from '../data/media';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import StudioVideoPlayer from '../components/StudioVideoPlayer';
import VideoCard from '../components/VideoCard';

export default function Videos() {
  useDocumentTitle(
    'Studio Videos | ALA – The Art of Sculpture',
    'Watch ALA sculpture making films, carving process studies, artist studio walkthroughs, and finished sculpture showcases.'
  );

  const [videos, setVideos] = useState<StudioVideoItem[]>(STUDIO_VIDEOS);
  const [activeCategory, setActiveCategory] = useState<'All' | VideoCategory>('All');
  const [activeVideoId, setActiveVideoId] = useState<string>(STUDIO_VIDEOS[0].id);
  const [customTitle, setCustomTitle] = useState('');
  const [customUrl, setCustomUrl] = useState('');
  const [urlError, setUrlError] = useState<string | null>(null);
  const [addedNotice, setAddedNotice] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const blobUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    return () => {
      blobUrlsRef.current.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  const filteredVideos = useMemo(() => {
    if (activeCategory === 'All') return videos;
    return videos.filter((v) => v.category === activeCategory);
  }, [videos, activeCategory]);

  const activeVideo = useMemo(
    () => videos.find((v) => v.id === activeVideoId) || videos[0],
    [videos, activeVideoId]
  );

  const handleSelectVideo = (vid: StudioVideoItem) => {
    setActiveVideoId(vid.id);
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  const handleAddCustomUrl = (e: React.FormEvent) => {
    e.preventDefault();
    setUrlError(null);
    setAddedNotice(null);

    const trimmedUrl = customUrl.trim();
    if (!trimmedUrl) {
      setUrlError('Please enter a direct video URL (.mp4 or .webm).');
      return;
    }

    try {
      const parsed = new URL(trimmedUrl);
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
        setUrlError('Video URL must use http:// or https://.');
        return;
      }
    } catch {
      setUrlError('Please enter a valid video URL.');
      return;
    }

    const newItem: StudioVideoItem = {
      id: `custom-${Date.now()}`,
      title: customTitle.trim() || 'Custom Studio Film Preview',
      category: 'Artist Studio',
      duration: 'Custom',
      durationSeconds: 120,
      description: 'Custom video URL loaded for live playback preview inside the ALA cinema player.',
      thumbnail: STUDIO_MEDIA.artistStudio,
      videoUrl: trimmedUrl,
      featured: false,
      reelCaption: 'Configured Studio Video',
      accentTone: '#B69A70',
    };

    setVideos((prev) => [newItem, ...prev]);
    setActiveVideoId(newItem.id);
    setActiveCategory('All');
    setCustomTitle('');
    setCustomUrl('');
    setAddedNotice('Custom video loaded into the player above.');
  };

  const handleUploadLocalVideo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUrlError(null);

    const blobUrl = URL.createObjectURL(file);
    blobUrlsRef.current.push(blobUrl);

    const newItem: StudioVideoItem = {
      id: `local-${Date.now()}`,
      title: file.name.replace(/\.[^/.]+$/, ''),
      category: 'Sculpture Making',
      duration: 'Local',
      durationSeconds: 120,
      description: 'Local studio video file loaded directly in your browser for preview.',
      thumbnail: STUDIO_MEDIA.artistStudio,
      videoUrl: blobUrl,
      featured: false,
      reelCaption: 'Local Studio Footage',
      accentTone: '#B69A70',
    };

    setVideos((prev) => [newItem, ...prev]);
    setActiveVideoId(newItem.id);
    setActiveCategory('All');
    setAddedNotice(`Loaded "${file.name}" into the player.`);
    e.target.value = '';
  };

  return (
    <div className="bg-[#171717] text-[#F2EEE5] pt-20 min-h-screen">
      {/* Header */}
      <section className="py-16 lg:py-24 px-6 lg:px-10 border-b border-[#B69A70]/20">
        <div className="max-w-[1360px] mx-auto">
          <p className="text-xs tracking-[0.24em] uppercase text-[#B69A70]">
            ALA Moving Image Archive
          </p>
          <h1 className="mt-3 font-serif text-5xl sm:text-6xl font-medium text-[#FFFFFF]">
            Studio Films & Process
          </h1>
          <p className="mt-4 text-base text-[#F2EEE5]/75 max-w-2xl leading-relaxed">
            Explore carving studies, bronze foundry patination, studio walkthroughs, and finished
            gallery showcases. Select any film below for playback with fullscreen viewing.
          </p>
        </div>
      </section>

      {/* Active Cinema Stage */}
      <section className="py-12 lg:py-16 px-6 lg:px-10 bg-[#1B1917] border-b border-[#B69A70]/20">
        <div className="max-w-[1160px] mx-auto">
          <StudioVideoPlayer video={activeVideo} />

          <div className="mt-6 flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs text-[#B69A70]">
                <span>{activeVideo.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{activeVideo.duration}</span>
              </div>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#FFFFFF]">
                {activeVideo.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#F2EEE5]/75 leading-relaxed">
                {activeVideo.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filters & Video Grid */}
      <section className="py-16 lg:py-20 px-6 lg:px-10">
        <div className="max-w-[1360px] mx-auto">
          <div
            role="tablist"
            aria-label="Filter videos by category"
            className="flex items-center gap-2 flex-wrap pb-10 border-b border-[#F2EEE5]/10"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'All'}
              onClick={() => setActiveCategory('All')}
              className={`px-4 py-2 text-xs tracking-[0.14em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === 'All'
                  ? 'bg-[#B69A70] text-[#171717] font-semibold'
                  : 'bg-[#201E1C] text-[#F2EEE5]/80 hover:text-[#FFFFFF] border border-[#F2EEE5]/10'
              }`}
            >
              All Films
            </button>

            {VIDEO_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategory === category
                    ? 'bg-[#B69A70] text-[#171717] font-semibold'
                    : 'bg-[#201E1C] text-[#F2EEE5]/80 hover:text-[#FFFFFF] border border-[#F2EEE5]/10'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVideos.map((vid) => (
              <VideoCard
                key={vid.id}
                video={vid}
                active={activeVideo.id === vid.id}
                onSelect={handleSelectVideo}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Easy Video Configuration / Live Preview Tool */}
      <section className="py-16 lg:py-24 px-6 lg:px-10 border-t border-[#B69A70]/20 bg-[#1B1917]">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#B69A70]">
              <Film className="w-4 h-4" />
              <span>Video Configuration</span>
            </div>
            <h2 className="font-serif text-3xl lg:text-4xl text-[#FFFFFF]">
              Update or Preview Studio Video URLs
            </h2>
            <p className="text-sm text-[#F2EEE5]/75 leading-relaxed">
              The gallery uses sample studio reels by default so every player works smoothly out of
              the box. To publish permanent studio films, paste direct <code>.mp4</code> or{' '}
              <code>.webm</code> URLs into <code>src/data/videos.ts</code>—or preview a link or
              local video file live right here.
            </p>
          </div>

          <div className="lg:col-span-7 bg-[#171717] border border-[#B69A70]/25 p-6 sm:p-8">
            <form onSubmit={handleAddCustomUrl} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="video-title" className="block text-xs tracking-[0.14em] uppercase text-[#B69A70] mb-2">
                    Video Title
                  </label>
                  <input
                    id="video-title"
                    type="text"
                    value={customTitle}
                    onChange={(e) => setCustomTitle(e.target.value)}
                    placeholder="e.g. Marble Carving Study"
                    className="w-full px-3.5 py-2.5 bg-[#201E1C] border border-[#F2EEE5]/15 text-sm text-[#F2EEE5] placeholder:text-[#F2EEE5]/40 focus:border-[#B69A70] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="video-url" className="block text-xs tracking-[0.14em] uppercase text-[#B69A70] mb-2">
                    Direct Video URL (.mp4 / .webm)
                  </label>
                  <input
                    id="video-url"
                    type="url"
                    value={customUrl}
                    onChange={(e) => setCustomUrl(e.target.value)}
                    placeholder="https://example.com/studio-film.mp4"
                    className="w-full px-3.5 py-2.5 bg-[#201E1C] border border-[#F2EEE5]/15 text-sm text-[#F2EEE5] placeholder:text-[#F2EEE5]/40 focus:border-[#B69A70] focus:outline-none"
                  />
                </div>
              </div>

              {urlError && (
                <p className="text-xs text-[#E5988B]">{urlError}</p>
              )}
              {addedNotice && (
                <p className="inline-flex items-center gap-1.5 text-xs text-[#B69A70]">
                  <Check className="w-4 h-4" />
                  <span>{addedNotice}</span>
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#B69A70] text-[#171717] text-xs tracking-[0.16em] uppercase font-semibold hover:bg-[#CBB38C] transition-colors cursor-pointer"
                >
                  <Link2 className="w-3.5 h-3.5" />
                  <span>Load Video URL</span>
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/mp4,video/webm,video/quicktime"
                  onChange={handleUploadLocalVideo}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 px-6 py-3 border border-[#B69A70]/50 text-[#B69A70] text-xs tracking-[0.16em] uppercase font-medium hover:bg-[#B69A70] hover:text-[#171717] transition-colors cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Preview Local Video</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
