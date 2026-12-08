import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Mail } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import ArtworkImage from '../components/ArtworkImage';
import Gallery from '../components/Gallery';
import WhatsAppButton from '../components/WhatsAppButton';

export default function WorkDetail() {
  const { id } = useParams<{ id: string }>();
  const project = PROJECTS.find((p) => p.id === id);

  useDocumentTitle(
    project ? `${project.title} | ALA Works` : 'Project Not Found | ALA',
    project?.summary
  );

  if (!project) {
    return (
      <div className="bg-[#171717] text-[#F2EEE5] pt-36 pb-28 px-6 text-center min-h-[75vh] flex flex-col items-center justify-center">
        <p className="text-xs tracking-[0.22em] uppercase text-[#B69A70]">ALA Portfolio</p>
        <h1 className="mt-3 font-serif text-4xl text-[#FFFFFF]">Project Not Found</h1>
        <Link
          to="/works"
          className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 bg-[#B69A70] text-[#171717] text-xs tracking-[0.18em] uppercase font-semibold hover:bg-[#CBB38C] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Our Works</span>
        </Link>
      </div>
    );
  }

  const enquirySubject = encodeURIComponent(`Commission Reference: ${project.title} (${project.code})`);

  return (
    <div className="bg-[#171717] text-[#F2EEE5] pt-20 min-h-screen">
      <div className="border-b border-[#B69A70]/20 px-6 lg:px-10 py-5">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between text-xs">
          <Link
            to="/works"
            className="inline-flex items-center gap-2 tracking-[0.16em] uppercase text-[#B69A70] hover:text-[#FFFFFF] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Our Works</span>
          </Link>
          <span className="text-[#F2EEE5]/55 tabular-nums">{project.code}</span>
        </div>
      </div>

      {/* Hero Monograph Header */}
      <section className="py-14 lg:py-20 px-6 lg:px-10">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex items-center gap-2.5 text-xs tracking-[0.16em] uppercase text-[#B69A70]">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.locationPlaceholder}</span>
          </div>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#FFFFFF] max-w-4xl leading-[1.08]">
            {project.title}
          </h1>

          <div className="mt-10 aspect-[16/9] w-full border border-[#B69A70]/25 overflow-hidden bg-[#201E1C]">
            <ArtworkImage
              src={project.coverImage}
              alt={project.title}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-serif text-3xl text-[#FFFFFF]">Project Overview</h2>
              <p className="text-base text-[#F2EEE5]/80 leading-[1.8] max-w-prose">
                {project.description}
              </p>
            </div>

            <div className="lg:col-span-5 bg-[#201E1C] border border-[#B69A70]/25 p-7 space-y-5">
              <h3 className="font-serif text-2xl text-[#FFFFFF]">Project Specifications</h3>
              <dl className="divide-y divide-[#F2EEE5]/10 text-sm">
                <div className="py-3">
                  <dt className="text-xs tracking-[0.14em] uppercase text-[#B69A70]">
                    Materials Used
                  </dt>
                  <dd className="mt-1 text-[#F2EEE5]">{project.materials.join(', ')}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs tracking-[0.14em] uppercase text-[#B69A70]">
                    Dimensions
                  </dt>
                  <dd className="mt-1 text-[#F2EEE5] tabular-nums">{project.dimensions}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs tracking-[0.14em] uppercase text-[#B69A70]">
                    Setting & Timeline
                  </dt>
                  <dd className="mt-1 text-[#F2EEE5]/85">
                    {project.locationPlaceholder} · {project.yearPlaceholder}
                  </dd>
                </div>
              </dl>

              <div className="pt-2 flex flex-col gap-3">
                <Link
                  to={`/contact?subject=${enquirySubject}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#B69A70] text-[#171717] text-xs tracking-[0.16em] uppercase font-semibold hover:bg-[#CBB38C] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Enquire About Similar Work</span>
                </Link>
                <WhatsAppButton
                  variant="outline"
                  label="WhatsApp Studio"
                  message={`Hello ALA Studio, I would like to discuss a commission inspired by "${project.title}" (${project.code}).`}
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Gallery with Lightbox */}
      <section className="py-16 lg:py-24 px-6 lg:px-10 bg-[#1B1917] border-t border-[#B69A70]/20">
        <div className="max-w-[1280px] mx-auto">
          <h2 className="font-serif text-3xl text-[#FFFFFF] mb-8">Project Gallery</h2>
          <Gallery images={project.gallery} columns={project.gallery.length >= 3 ? 3 : 2} />
        </div>
      </section>
    </div>
  );
}
