import React from 'react';
import { Link } from 'react-router-dom';

interface AnimeCardProps {
  anime: {
    title: string;
    slug: string;
    poster?: string;
    cover?: string;
    type?: string;
    year?: string;
    sub?: string | number;
    dub?: string | number;
    sub_episodes?: string | number;
    dub_episodes?: string | number;
  };
}

export const AnimeCard: React.FC<AnimeCardProps> = ({ anime }) => {
  const imageUrl = anime.poster || anime.cover || 'https://via.placeholder.com/300x400/1E232D/FFBADE?text=No+Poster';
  const subEp = anime.sub || anime.sub_episodes;
  const dubEp = anime.dub || anime.dub_episodes;

  return (
    <Link to={`/anime/${anime.slug}`} className="block group">
      <div className="bg-dark-navy/40 backdrop-blur-md rounded-lg p-3 transition-all duration-300 border border-white/5 hover:border-brand-pink hover:shadow-[0_6px_12px_rgba(255,186,222,0.2)] h-full flex flex-col">
        <div className="relative aspect-[3/4] overflow-hidden rounded-[4px] mb-3">
          <img
            src={imageUrl}
            alt={anime.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = 'https://via.placeholder.com/300x400/1E232D/FFBADE?text=No+Poster';
            }}
          />
          <div className="absolute bottom-2 left-2 flex gap-1 flex-wrap">
            {subEp && (
              <span className="bg-mint-green text-pure-black text-xs px-2 py-0.5 rounded-[4px] font-medium leading-[14.4px]">
                Sub {subEp}
              </span>
            )}
            {dubEp && (
              <span className="bg-soft-lavender text-pure-black text-xs px-2 py-0.5 rounded-[4px] font-medium leading-[14.4px]">
                Dub {dubEp}
              </span>
            )}
          </div>
        </div>
        <h3 className="text-[14.4px] font-medium leading-[21.6px] text-white line-clamp-2 group-hover:text-brand-pink transition-colors">
          {anime.title}
        </h3>
        <div className="mt-auto pt-2 flex items-center justify-between text-xs text-text-secondary">
          <span>{anime.type || 'TV'}</span>
          {anime.year && <span>{anime.year}</span>}
        </div>
      </div>
    </Link>
  );
};
