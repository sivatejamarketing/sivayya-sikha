import { Play } from 'lucide-react';
import type { StudioVideoItem } from '../data/videos';
import ArtworkImage from './ArtworkImage';

interface VideoCardProps {
  video: StudioVideoItem;
  active?: boolean;
  onSelect: (video: StudioVideoItem) => void;
}

export default function VideoCard({ video, active = false, onSelect }: VideoCardProps) {
  return (
    <article
      className={`group flex flex-col border transition-colors duration-200 bg-[#201E1C] ${
        active
          ? 'border-[#B69A70]'
          : 'border-[#B69A70]/20 hover:border-[#B69A70]/60'
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(video)}
        aria-label={`Play video: ${video.title}`}
        className="relative aspect-video w-full overflow-hidden bg-[#171717] text-left cursor-pointer"
      >
        <ArtworkImage
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-[#171717]/20 to-transparent" />
        <span className="absolute inset-0 flex items-center justify-center">
          <span
            className={`w-13 h-13 rounded-full flex items-center justify-center border transition-all duration-200 ${
              active
                ? 'bg-[#B69A70] text-[#171717] border-[#B69A70]'
                : 'bg-[#171717]/80 text-[#B69A70] border-[#B69A70]/80 group-hover:bg-[#B69A70] group-hover:text-[#171717]'
            }`}
          >
            <Play className="w-5 h-5 fill-current ml-0.5" />
          </span>
        </span>
        <span className="absolute bottom-3 right-3 text-xs tabular-nums tracking-[0.1em] text-[#F2EEE5] bg-[#171717]/85 px-2.5 py-1 border border-[#B69A70]/30">
          {video.duration}
        </span>
      </button>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-2 text-xs text-[#B69A70]">
          <span>{video.category}</span>
          <span aria-hidden="true">·</span>
          <span>{video.videoUrl ? 'Studio Film' : 'Sample Reel'}</span>
        </div>

        <h3 className="mt-2 font-serif text-xl font-medium text-[#FFFFFF] leading-snug">
          <button
            type="button"
            onClick={() => onSelect(video)}
            className="text-left hover:text-[#B69A70] transition-colors cursor-pointer"
          >
            {video.title}
          </button>
        </h3>

        <p className="mt-2 text-sm text-[#F2EEE5]/70 leading-relaxed line-clamp-2 flex-1">
          {video.description}
        </p>
      </div>
    </article>
  );
}
