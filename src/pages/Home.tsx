import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ChevronDown, Box, Play } from 'lucide-react';
import { BRAND, STUDIO_MEDIA } from '../data/media';
import { SCULPTURES } from '../data/sculptures';
import { STUDIO_VIDEOS } from '../data/videos';
import { PROJECTS } from '../data/projects';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import SculptureCard from '../components/SculptureCard';
import ArtworkImage from '../components/ArtworkImage';
import SculptureViewer3D from '../components/three/SculptureViewer3D';
import StudioVideoPlayer from '../components/StudioVideoPlayer';
import VideoCard from '../components/VideoCard';

export default function Home() {
  useDocumentTitle(
    'ALA – The Art of Sculpture | Crafting Timeless Masterpieces',
    'ALA is a classical luxury sculpture studio crafting timeless masterpieces in marble, bronze, and stone.'
  );

  const featuredSculptures = SCULPTURES.filter((s) => s.featured).slice(0, 6);
  const featuredVideos = STUDIO_VIDEOS.filter((v) => v.featured);
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 4);
  const [activeVideo, setActiveVideo] = useState(featuredVideos[0] || STUDIO_VIDEOS[0]);

  return (
    <div className="bg-[#171717] text-[#F2EEE5]">
      {/* 1. FULL-SCREEN CINEMATIC HERO */}
      <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={STUDIO_MEDIA.heroGallery}
            alt="Classical marble sculpture illuminated inside the ALA gallery"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#171717]/75 via-[#171717]/55 to-[#171717]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#171717]/70 via-transparent to-[#171717]/70" />
        </div>

        <div className="relative z-10 max-w-[1160px] mx-auto px-6 lg:px-10 pt-24 pb-20 text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-sm tracking-[0.28em] uppercase text-[#B69A70]"
          >
            ALA · Fine Sculpture Studio
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-[82px] font-medium tracking-[0.06em] text-[#FFFFFF] leading-[1.06]"
          >
            {BRAND.heroHeading}
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="w-20 h-px bg-[#B69A70] mx-auto my-7"
          />

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif italic text-xl sm:text-2xl lg:text-[26px] text-[#F2EEE5]/90 max-w-2xl mx-auto leading-relaxed"
          >
            {BRAND.heroSubtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/sculptures"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#B69A70] text-[#171717] text-xs tracking-[0.2em] uppercase font-semibold hover:bg-[#CBB38C] transition-colors whitespace-nowrap"
            >
              <span>Explore Sculptures</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/about"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#171717]/60 border border-[#F2EEE5]/40 text-[#F2EEE5] text-xs tracking-[0.2em] uppercase font-medium hover:border-[#B69A70] hover:text-[#B69A70] transition-colors whitespace-nowrap"
            >
              <span>Discover Our Art</span>
            </Link>
          </motion.div>
        </div>

        {/* Elegant Scroll Indicator */}
        <a
          href="#featured-sculptures"
          aria-label="Scroll to Featured Sculptures"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[#B69A70]/85 hover:text-[#FFFFFF] transition-colors"
        >
          <span className="text-[10px] tracking-[0.26em] uppercase">Scroll</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </a>
      </section>

      {/* 2. FEATURED SCULPTURES */}
      <section id="featured-sculptures" className="py-24 lg:py-32 px-6 lg:px-10">
        <div className="max-w-[1360px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#B69A70]/20">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.22em] uppercase text-[#B69A70]">
                Curated Collection
              </p>
              <h2 className="mt-3 font-serif text-4xl lg:text-5xl font-medium text-[#FFFFFF]">
                Featured Sculptures
              </h2>
              <p className="mt-4 text-base text-[#F2EEE5]/75 leading-relaxed">
                Selected works across marble, natural stone, lost-wax bronze, and architectural
                commissions. Each sculpture is hand-finished for permanence and presence.
              </p>
            </div>

            <Link
              to="/sculptures"
              className="inline-flex items-center gap-2.5 text-xs tracking-[0.18em] uppercase text-[#B69A70] hover:text-[#FFFFFF] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Full Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredSculptures.map((item) => (
              <SculptureCard key={item.id} sculpture={item} tone="dark" />
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT PREVIEW (IVORY CREAM EDITORIAL SECTION) */}
      <section className="bg-[#F2EEE5] text-[#171717] py-24 lg:py-32 px-6 lg:px-10">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs tracking-[0.22em] uppercase text-[#654B3B]">
              The Atelier & Philosophy
            </p>
            <h2 className="mt-3 font-serif text-4xl lg:text-5xl font-medium text-[#171717] leading-[1.12]">
              Sculpted With Restraint, Discipline & Timeless Proportion
            </h2>

            <div className="w-16 h-px bg-[#B69A70] my-7" />

            <p className="text-base text-[#171717]/80 leading-relaxed max-w-prose">
              ALA is dedicated to the enduring craft of hand-carved stone, fine marble, and cast
              bronze sculpture. Rooted in classical proportion yet attuned to contemporary
              architecture, every piece begins as a quiet study of volume, light, and material
              honesty.
            </p>

            <p className="mt-5 font-serif italic text-xl text-[#654B3B] leading-relaxed max-w-prose">
              “Stone remembers every strike of the iron; bronze holds the warmth of the hand long
              after the foundry cools.”
            </p>

            <p className="mt-4 text-sm text-[#171717]/65 max-w-prose">
              Editable studio preview statement — full artist profile and studio process are
              presented on the dedicated About Artist page.
            </p>

            <div className="mt-9">
              <Link
                to="/about"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#171717] text-[#F2EEE5] text-xs tracking-[0.18em] uppercase font-medium hover:bg-[#654B3B] transition-colors whitespace-nowrap"
              >
                <span>Discover More</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[380px] border border-[#654B3B]/20 p-3 bg-[#FFFFFF]">
              <ArtworkImage
                src={STUDIO_MEDIA.artistStudio}
                alt="Sculptor working on a marble bust inside the ALA studio atelier"
                containerClassName="w-full h-full min-h-[360px]"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE 3D EXPERIENCE PREVIEW */}
      <section className="bg-[#171717] py-24 lg:py-32 px-6 lg:px-10 border-t border-[#B69A70]/20">
        <div className="max-w-[1360px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.22em] uppercase text-[#B69A70]">
                Interactive Spatial Inspection
              </p>
              <h2 className="mt-3 font-serif text-4xl lg:text-5xl font-medium text-[#FFFFFF]">
                Experience Sculpture in 3D
              </h2>
              <p className="mt-4 text-base text-[#F2EEE5]/75 leading-relaxed">
                Rotate, zoom, and study surface geometry under calibrated museum lighting directly
                in your browser. Enter the full 3D Gallery to switch models, lighting moods, or load
                custom GLB works.
              </p>
            </div>

            <Link
              to="/3d-gallery"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-[#B69A70] text-[#B69A70] text-xs tracking-[0.18em] uppercase font-medium hover:bg-[#B69A70] hover:text-[#171717] transition-colors whitespace-nowrap shrink-0"
            >
              <Box className="w-4 h-4" />
              <span>Explore 3D Gallery</span>
            </Link>
          </div>

          <SculptureViewer3D
            initialModelId="bronze-flame"
            previewMode
            heightClassName="h-[520px] sm:h-[580px]"
          />
        </div>
      </section>

      {/* 5. VIDEO SHOWCASE */}
      <section className="bg-[#1C1A18] py-24 lg:py-32 px-6 lg:px-10 border-t border-[#B69A70]/20">
        <div className="max-w-[1360px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#B69A70]/20">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.22em] uppercase text-[#B69A70]">
                Moving Image Archive
              </p>
              <h2 className="mt-3 font-serif text-4xl lg:text-5xl font-medium text-[#FFFFFF]">
                Studio Films & Carving Process
              </h2>
            </div>

            <Link
              to="/videos"
              className="inline-flex items-center gap-2.5 text-xs tracking-[0.18em] uppercase text-[#B69A70] hover:text-[#FFFFFF] transition-colors whitespace-nowrap shrink-0"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Open Video Gallery</span>
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <StudioVideoPlayer video={activeVideo} />
              <div className="mt-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div>
                  <p className="text-xs text-[#B69A70]">{activeVideo.category}</p>
                  <h3 className="mt-1 font-serif text-2xl sm:text-3xl text-[#FFFFFF]">
                    {activeVideo.title}
                  </h3>
                </div>
                <span className="text-xs tabular-nums text-[#F2EEE5]/60">
                  Duration {activeVideo.duration}
                </span>
              </div>
              <p className="mt-2.5 text-sm text-[#F2EEE5]/75 leading-relaxed max-w-2xl">
                {activeVideo.description}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-5">
              {featuredVideos.map((vid) => (
                <VideoCard
                  key={vid.id}
                  video={vid}
                  active={activeVideo.id === vid.id}
                  onSelect={(selected) => setActiveVideo(selected)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. OUR WORKS PREVIEW */}
      <section className="bg-[#171717] py-24 lg:py-32 px-6 lg:px-10 border-t border-[#B69A70]/20">
        <div className="max-w-[1360px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#B69A70]/20">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.22em] uppercase text-[#B69A70]">
                Selected Commissions
              </p>
              <h2 className="mt-3 font-serif text-4xl lg:text-5xl font-medium text-[#FFFFFF]">
                Our Completed Works
              </h2>
              <p className="mt-4 text-base text-[#F2EEE5]/75 leading-relaxed">
                Architectural placements, courtyard monoliths, and bespoke museum-grade sculpture
                installations.
              </p>
            </div>

            <Link
              to="/works"
              className="inline-flex items-center gap-2.5 text-xs tracking-[0.18em] uppercase text-[#B69A70] hover:text-[#FFFFFF] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project) => (
              <Link
                key={project.id}
                to={`/works/${project.id}`}
                className="group relative block overflow-hidden border border-[#B69A70]/20 hover:border-[#B69A70]/70 transition-colors bg-[#201E1C]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <ArtworkImage
                    src={project.coverImage}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-6 sm:p-8 flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-xs text-[#B69A70]">
                    <span>{project.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#FFFFFF] group-hover:text-[#B69A70] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#F2EEE5]/75 leading-relaxed mt-1">
                    {project.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Closing Commission CTA */}
          <div className="mt-20 border border-[#B69A70]/30 bg-[#201E1C] p-10 lg:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.22em] uppercase text-[#B69A70]">
                Private Commissions & Acquisitions
              </p>
              <h2 className="mt-3 font-serif text-3xl lg:text-4xl text-[#FFFFFF]">
                Commission a Bespoke Sculpture for Your Space
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#F2EEE5]/75 leading-relaxed">
                Speak directly with the ALA studio regarding private acquisitions, architectural
                installations, or custom scale works.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#B69A70] text-[#171717] text-xs tracking-[0.2em] uppercase font-semibold hover:bg-[#CBB38C] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Arrange a Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
