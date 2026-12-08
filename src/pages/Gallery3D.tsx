import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Box, ArrowRight, FileCode2 } from 'lucide-react';
import { MODELS_3D } from '../data/models3d';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import SculptureViewer3D from '../components/three/SculptureViewer3D';

export default function Gallery3D() {
  useDocumentTitle(
    'Interactive 3D Gallery | ALA – The Art of Sculpture',
    'Inspect ALA sculpture models in interactive 3D with mouse or touch rotation, studio lighting, fullscreen viewing, and custom GLB loading.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const initialParam = searchParams.get('model') || 'marble-torso';
  const validInitial = MODELS_3D.some((m) => m.id === initialParam)
    ? initialParam
    : MODELS_3D[0].id;

  const [activeModelId, setActiveModelId] = useState(validInitial);

  const handleChooseFromCatalogue = (modelId: string) => {
    setActiveModelId(modelId);
    setSearchParams({ model: modelId }, { replace: true });
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#171717] text-[#F2EEE5] pt-20 min-h-screen">
      {/* Page Header */}
      <section className="py-14 lg:py-20 px-6 lg:px-10 border-b border-[#B69A70]/20">
        <div className="max-w-[1360px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.24em] uppercase text-[#B69A70]">
              Three-Dimensional Spatial Archive
            </p>
            <h1 className="mt-3 font-serif text-5xl sm:text-6xl font-medium text-[#FFFFFF]">
              Interactive 3D Gallery
            </h1>
            <p className="mt-4 text-base text-[#F2EEE5]/75 leading-relaxed">
              Orbit freely around each sculpture with mouse or touch gestures, zoom into fine
              surfaces, adjust museum lighting presets, or upload a local <code className="text-[#B69A70]">.glb</code> / <code className="text-[#B69A70]">.gltf</code> sculpture scan directly onto the gallery plinth.
            </p>
          </div>

          <p className="text-xs text-[#F2EEE5]/60 max-w-xs lg:text-right leading-relaxed">
            Currently displaying clearly labelled 3D sample sculpture studies built in Three.js
            until final scanned GLB files are configured.
          </p>
        </div>
      </section>

      {/* Primary Interactive 3D Stage */}
      <section className="py-10 lg:py-14 px-6 lg:px-10">
        <div className="max-w-[1360px] mx-auto">
          <SculptureViewer3D
            initialModelId={activeModelId}
            heightClassName="h-[72vh] min-h-[560px] max-h-[820px]"
          />
        </div>
      </section>

      {/* Curated Sample 3D Studies Index */}
      <section className="py-16 lg:py-24 px-6 lg:px-10 border-t border-[#B69A70]/20 bg-[#1B1917]">
        <div className="max-w-[1360px] mx-auto">
          <div className="mb-10">
            <p className="text-xs tracking-[0.22em] uppercase text-[#B69A70]">
              Available 3D Studies
            </p>
            <h2 className="mt-2 font-serif text-3xl lg:text-4xl text-[#FFFFFF]">
              Select a Sculpture to Inspect
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {MODELS_3D.map((model) => {
              const isCurrent = activeModelId === model.id;
              return (
                <div
                  key={model.id}
                  className={`p-6 border flex flex-col justify-between transition-colors ${
                    isCurrent
                      ? 'bg-[#23201D] border-[#B69A70]'
                      : 'bg-[#171717] border-[#B69A70]/20 hover:border-[#B69A70]/60'
                  }`}
                >
                  <div>
                    <p className="text-xs text-[#B69A70]">{model.subtitle}</p>
                    <h3 className="mt-2 font-serif text-2xl text-[#FFFFFF]">{model.title}</h3>
                    <p className="mt-2 text-xs text-[#F2EEE5]/60 tabular-nums">
                      {model.dimensions}
                    </p>
                    <p className="mt-3 text-sm text-[#F2EEE5]/75 leading-relaxed">
                      {model.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleChooseFromCatalogue(model.id)}
                    className={`mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs tracking-[0.16em] uppercase font-medium transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-[#B69A70] text-[#171717]'
                        : 'border border-[#B69A70]/50 text-[#B69A70] hover:bg-[#B69A70] hover:text-[#171717]'
                    }`}
                  >
                    <Box className="w-3.5 h-3.5" />
                    <span>{isCurrent ? 'Active on Plinth' : 'Inspect in 3D'}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Studio GLB / GLTF Configuration Guide */}
      <section className="py-16 lg:py-24 px-6 lg:px-10 border-t border-[#B69A70]/20 bg-[#171717]">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#B69A70]">
              <FileCode2 className="w-4 h-4" />
              <span>Studio Model Configuration</span>
            </div>
            <h2 className="font-serif text-3xl lg:text-4xl text-[#FFFFFF]">
              Seamless GLB & GLTF Integration
            </h2>
            <p className="text-sm sm:text-base text-[#F2EEE5]/75 leading-relaxed max-w-2xl">
              To preview your own photogrammetry scans or sculpted digital maquettes immediately,
              use the <strong>Load .GLB</strong> button inside the 3D control dock above. For
              permanent gallery hosting, place exported <code>.glb</code> files inside{' '}
              <code>public/models/</code> and assign their path to the <code>glbUrl</code> field in{' '}
              <code>src/data/models3d.ts</code>—each model is automatically centered, scaled, and
              seated flush onto the basalt pedestal.
            </p>
          </div>

          <div className="lg:col-span-5 flex lg:justify-end">
            <Link
              to="/contact?subject=3D%20Commission%20Preview%20Enquiry"
              className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#B69A70] text-[#171717] text-xs tracking-[0.18em] uppercase font-semibold hover:bg-[#CBB38C] transition-colors whitespace-nowrap"
            >
              <span>Request Custom Commission Preview</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
