import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BRAND, STUDIO_MEDIA } from '../data/media';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import ArtworkImage from '../components/ArtworkImage';
import Gallery from '../components/Gallery';
import WhatsAppButton from '../components/WhatsAppButton';

const MATERIALS_LIST = [
  {
    number: '01',
    name: 'Fine White & Veined Marble',
    description:
      'Selected for fine crystalline grain and soft light translucency, carved with traditional point, claw, and flat chisels before hand-honing.',
  },
  {
    number: '02',
    name: 'Architectural Natural Stone',
    description:
      'Basalt, sandstone, and dense granite blocks chosen for monumental permanence, outdoor resilience, and dramatic contrast between raw and dressed surfaces.',
  },
  {
    number: '03',
    name: 'Lost-Wax Cast Bronze',
    description:
      'Molten bronze cast from hand-sculpted wax positives, chased with precision tools, and finished in layered antique patinas with burnished gold highlights.',
  },
];

const CREATIVE_STAGES = [
  {
    step: '01. Spatial Dialogue & Study',
    detail:
      'Every sculpture or bespoke commission begins with drawings, scale maquettes, and an understanding of light direction and architectural sightlines. [Editable process note.]',
  },
  {
    step: '02. Material Selection',
    detail:
      'Individual stone blocks or foundry alloys are inspected for structural integrity, mineral character, and tonal harmony before carving commences. [Editable process note.]',
  },
  {
    step: '03. Primary Carving & Form',
    detail:
      'Using calipers, compasses, and hand-forged chisels, excess mass is patiently released to reveal primary volumes, balance, and gesture. [Editable process note.]',
  },
  {
    step: '04. Chasing, Honing & Patination',
    detail:
      'Weeks of fine surface refinement establish how light travels across every curve, followed by custom pedestal fitting and archival documentation. [Editable process note.]',
  },
];

const STUDIO_PHOTOS = [
  {
    src: STUDIO_MEDIA.artistStudio,
    caption: 'Fig. 1 — Main carving bench, steel chisels, brass calipers, and marble study in progress.',
  },
  {
    src: STUDIO_MEDIA.heroGallery,
    caption: 'Fig. 2 — Completed gallery presentation examining classical drapery under warm directional lighting.',
  },
  {
    src: STUDIO_MEDIA.stoneMonolith,
    caption: 'Fig. 3 — Natural sandstone and basalt monolith testing architectural shadow lines.',
  },
];

export default function About() {
  useDocumentTitle(
    'About Artist | ALA – The Art of Sculpture',
    'Discover the artistic philosophy, materials, creative process, and studio craftsmanship of ALA.'
  );

  return (
    <div className="bg-[#171717] text-[#F2EEE5] pt-20">
      {/* Editorial Hero Banner */}
      <section className="py-20 lg:py-28 px-6 lg:px-10 border-b border-[#B69A70]/20">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7">
            <p className="text-xs tracking-[0.24em] uppercase text-[#B69A70]">
              About ALA · Artist Profile
            </p>
            <h1 className="mt-4 font-serif text-5xl sm:text-6xl lg:text-[68px] font-medium text-[#FFFFFF] leading-[1.06]">
              Quiet Mastery in Stone, Bronze & Form
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="font-serif italic text-xl text-[#B69A70] leading-relaxed">
              “{BRAND.tagline}”
            </p>
            <p className="mt-4 text-sm text-[#F2EEE5]/70 leading-relaxed">
              Note: Artist biography, studio milestones, and personal narrative below are structured
              as editable placeholder copy ready for your finalized profile text.
            </p>
          </div>
        </div>
      </section>

      {/* About ALA & Artist Introduction (Ivory Cream Editorial Section) */}
      <section className="bg-[#F2EEE5] text-[#171717] py-24 lg:py-32 px-6 lg:px-10">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-6">
            <div className="h-full min-h-[420px] border border-[#654B3B]/20 p-3 bg-[#FFFFFF]">
              <ArtworkImage
                src={STUDIO_MEDIA.artistStudio}
                alt="Sculptor crafting a marble work in the ALA studio"
                containerClassName="w-full h-full min-h-[400px]"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#654B3B]">
                Artist Introduction
              </p>
              <h2 className="mt-2 font-serif text-4xl font-medium text-[#171717]">
                About ALA
              </h2>
            </div>

            <p className="text-base text-[#171717]/85 leading-[1.8] max-w-prose first-letter:text-5xl first-letter:font-serif first-letter:font-medium first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#654B3B]">
              ALA is a dedicated sculpture practice devoted to creating enduring three-dimensional
              works that honor classical form while belonging naturally to contemporary spaces.
              [Editable placeholder introduction — replace with the artist’s full name, background,
              and personal statement once finalized.]
            </p>

            <p className="text-base text-[#171717]/80 leading-[1.8] max-w-prose">
              Working directly with raw stone blocks, marble, and cast bronze, the studio approaches
              each sculpture as a slow conversation between proportion, shadow, and tactile surface.
              Whether conceived for an intimate gallery plinth or a monumental architectural atrium,
              every work carries the unhurried mark of the hand.
            </p>
          </div>
        </div>
      </section>

      {/* Artist Journey & Artistic Vision */}
      <section className="bg-[#171717] py-24 lg:py-32 px-6 lg:px-10 border-t border-[#B69A70]/20">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs tracking-[0.22em] uppercase text-[#B69A70]">
              Artist Journey
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl font-medium text-[#FFFFFF]">
              A Practice Shaped by Patience & Craft
            </h2>
            <p className="text-base text-[#F2EEE5]/80 leading-[1.8] max-w-prose">
              [Editable artist journey placeholder: Share the artist’s formative years, early
              encounters with stone carving or bronze casting, apprenticeships, and the founding
              story of ALA without inventing unverified credentials.]
            </p>
            <p className="text-base text-[#F2EEE5]/75 leading-[1.8] max-w-prose">
              Over years of dedicated studio practice, the discipline of observing how natural light
              moves over carved surfaces has remained the guiding measure of every completed piece.
            </p>
          </div>

          <div className="lg:col-span-6 space-y-5 lg:border-l lg:border-[#B69A70]/20 lg:pl-14">
            <p className="text-xs tracking-[0.22em] uppercase text-[#B69A70]">
              Artistic Vision
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl font-medium text-[#FFFFFF]">
              Bridging Heritage & Contemporary Architecture
            </h2>
            <p className="text-base text-[#F2EEE5]/80 leading-[1.8] max-w-prose">
              ALA envisions sculpture not as fleeting ornament, but as quiet permanence—an anchor
              within a room, courtyard, or cultural institution that deepens in presence across
              generations. [Editable artistic vision statement.]
            </p>
            <p className="text-base text-[#F2EEE5]/75 leading-[1.8] max-w-prose">
              By pairing classical figurative sensitivity with architectural clarity, each piece is
              conceived to hold stillness amid modern spaces.
            </p>
          </div>
        </div>

        {/* Sculpture Philosophy Pull Quote */}
        <div className="max-w-4xl mx-auto mt-20 py-12 border-y border-[#B69A70]/30 text-center">
          <p className="text-xs tracking-[0.24em] uppercase text-[#B69A70] mb-5">
            Sculpture Philosophy
          </p>
          <blockquote className="font-serif italic text-2xl sm:text-3xl lg:text-4xl text-[#F2EEE5] leading-relaxed">
            “True sculpture is revealed by what is patiently removed—leaving only balance, silence,
            and light resting upon stone and bronze.”
          </blockquote>
        </div>
      </section>

      {/* Materials & Craftsmanship (Ivory Cream Section) */}
      <section className="bg-[#F2EEE5] text-[#171717] py-24 lg:py-32 px-6 lg:px-10">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl pb-12 border-b border-[#654B3B]/20">
            <p className="text-xs tracking-[0.22em] uppercase text-[#654B3B]">
              Materials & Craftsmanship
            </p>
            <h2 className="mt-3 font-serif text-4xl lg:text-5xl font-medium text-[#171717]">
              Noble Materials Chosen for Permanence
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10">
            {MATERIALS_LIST.map((mat) => (
              <div
                key={mat.number}
                className="bg-[#FFFFFF] border border-[#654B3B]/15 p-8 flex flex-col"
              >
                <span className="font-serif text-3xl text-[#B69A70] tabular-nums">
                  {mat.number}
                </span>
                <h3 className="mt-4 font-serif text-2xl font-medium text-[#171717]">
                  {mat.name}
                </h3>
                <p className="mt-3 text-sm text-[#171717]/75 leading-relaxed">
                  {mat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Creative Process */}
      <section className="bg-[#171717] py-24 lg:py-32 px-6 lg:px-10 border-t border-[#B69A70]/20">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl pb-12 border-b border-[#B69A70]/20">
            <p className="text-xs tracking-[0.22em] uppercase text-[#B69A70]">
              Creative Process
            </p>
            <h2 className="mt-3 font-serif text-4xl lg:text-5xl font-medium text-[#FFFFFF]">
              From Initial Study to Final Placement
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-10">
            {CREATIVE_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="pb-8 border-b border-[#F2EEE5]/10"
              >
                <h3 className="font-serif text-2xl text-[#B69A70]">{stage.step}</h3>
                <p className="mt-3 text-sm sm:text-base text-[#F2EEE5]/80 leading-relaxed max-w-prose">
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Photography */}
      <section className="bg-[#1C1A18] py-24 lg:py-28 px-6 lg:px-10 border-t border-[#B69A70]/20">
        <div className="max-w-[1280px] mx-auto">
          <div className="mb-10">
            <p className="text-xs tracking-[0.22em] uppercase text-[#B69A70]">
              Inside the Studio
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium text-[#FFFFFF]">
              Studio Photography
            </h2>
          </div>

          <Gallery images={STUDIO_PHOTOS} columns={3} />
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-[#171717] py-20 lg:py-24 px-6 lg:px-10 border-t border-[#B69A70]/20">
        <div className="max-w-[1120px] mx-auto text-center space-y-6">
          <p className="text-xs tracking-[0.24em] uppercase text-[#B69A70]">
            Private Studio Enquiries
          </p>
          <h2 className="font-serif text-4xl lg:text-5xl font-medium text-[#FFFFFF]">
            Discuss an Acquisition or Bespoke Commission
          </h2>
          <p className="text-base text-[#F2EEE5]/75 max-w-2xl mx-auto leading-relaxed">
            Connect directly with ALA to schedule a studio conversation, review available works, or
            explore a site-specific sculptural commission.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#B69A70] text-[#171717] text-xs tracking-[0.2em] uppercase font-semibold hover:bg-[#CBB38C] transition-colors"
            >
              <span>Contact ALA Studio</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <WhatsAppButton
              variant="outline"
              label="WhatsApp Enquiry"
              message="Hello ALA Studio, I visited the About Artist page and would like to enquire about your sculpture works."
              className="w-full sm:w-auto py-4"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
