import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import ArtworkImage from '../components/ArtworkImage';
import Gallery from '../components/Gallery';

export default function Works() {
  useDocumentTitle(
    'Our Works | ALA – The Art of Sculpture',
    'Portfolio of completed sculpture projects, architectural placements, and bespoke installations by ALA.'
  );

  const combinedGallery = PROJECTS.flatMap((p) =>
    p.gallery.map((img) => ({
      src: img.src,
      caption: `${p.title} — ${img.caption}`,
    }))
  );

  return (
    <div className="bg-[#171717] text-[#F2EEE5] pt-20 min-h-screen">
      {/* Header */}
      <section className="py-16 lg:py-24 px-6 lg:px-10 border-b border-[#B69A70]/20">
        <div className="max-w-[1360px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.24em] uppercase text-[#B69A70]">
              Selected Portfolio
            </p>
            <h1 className="mt-3 font-serif text-5xl sm:text-6xl font-medium text-[#FFFFFF]">
              Our Completed Works
            </h1>
            <p className="mt-4 text-base text-[#F2EEE5]/75 leading-relaxed">
              An editorial showcase of sculpture placements across architectural interiors,
              courtyards, and private collections. All entries use editable studio placeholders ready
              for final commission records.
            </p>
          </div>

          <Link
            to="/contact?subject=Commission%20Portfolio%20Enquiry"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-[#B69A70] text-[#B69A70] text-xs tracking-[0.18em] uppercase font-medium hover:bg-[#B69A70] hover:text-[#171717] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Discuss a Commission</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Editorial Asymmetric Portfolio Grid */}
      <section className="py-16 lg:py-24 px-6 lg:px-10">
        <div className="max-w-[1360px] mx-auto space-y-16 lg:space-y-24">
          {PROJECTS.map((project, index) => {
            const reverse = index % 2 === 1;
            return (
              <article
                key={project.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch border-b border-[#F2EEE5]/10 pb-16 lg:pb-24 last:border-b-0 last:pb-0"
              >
                <div className={`lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
                  <Link
                    to={`/works/${project.id}`}
                    className="group block h-full min-h-[320px] sm:min-h-[420px] border border-[#B69A70]/25 overflow-hidden bg-[#201E1C]"
                  >
                    <ArtworkImage
                      src={project.coverImage}
                      alt={project.title}
                      containerClassName="w-full h-full min-h-[320px] sm:min-h-[420px]"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </Link>
                </div>

                <div
                  className={`lg:col-span-5 flex flex-col justify-center ${
                    reverse ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="flex items-center gap-2.5 text-xs tracking-[0.14em] uppercase text-[#B69A70]">
                    <span className="tabular-nums">{project.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                  </div>

                  <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-[#FFFFFF] leading-tight">
                    <Link
                      to={`/works/${project.id}`}
                      className="hover:text-[#B69A70] transition-colors"
                    >
                      {project.title}
                    </Link>
                  </h2>

                  <p className="mt-4 text-sm sm:text-base text-[#F2EEE5]/80 leading-relaxed">
                    {project.summary}
                  </p>

                  <dl className="mt-6 pt-5 border-t border-[#F2EEE5]/10 space-y-2.5 text-sm">
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-xs tracking-[0.14em] uppercase text-[#B69A70] shrink-0">
                        Materials
                      </dt>
                      <dd className="text-right text-[#F2EEE5]/85">
                        {project.materials.join(' · ')}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-xs tracking-[0.14em] uppercase text-[#B69A70] shrink-0">
                        Dimensions
                      </dt>
                      <dd className="text-right text-[#F2EEE5]/85 tabular-nums">
                        {project.dimensions}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-xs tracking-[0.14em] uppercase text-[#B69A70] shrink-0">
                        Setting
                      </dt>
                      <dd className="text-right text-[#F2EEE5]/70">
                        {project.locationPlaceholder}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-8">
                    <Link
                      to={`/works/${project.id}`}
                      className="inline-flex items-center gap-2.5 text-xs tracking-[0.18em] uppercase font-medium text-[#B69A70] hover:text-[#FFFFFF] transition-colors"
                    >
                      <span>View Project Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Complete Lightbox Image Index */}
      <section className="py-20 lg:py-28 px-6 lg:px-10 bg-[#1B1917] border-t border-[#B69A70]/20">
        <div className="max-w-[1360px] mx-auto">
          <div className="mb-12">
            <p className="text-xs tracking-[0.22em] uppercase text-[#B69A70]">
              Photographic Index
            </p>
            <h2 className="mt-2 font-serif text-3xl lg:text-4xl text-[#FFFFFF]">
              Project Gallery & Lightbox
            </h2>
            <p className="mt-2 text-sm text-[#F2EEE5]/70">
              Select any photograph to inspect full-resolution detail in the lightbox viewer.
            </p>
          </div>

          <Gallery images={combinedGallery.slice(0, 6)} columns={3} />
        </div>
      </section>
    </div>
  );
}
