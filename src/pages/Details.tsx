import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../api';
import { Play, Info, Star, Calendar, Clock, Film } from 'lucide-react';
import { AnimeCard } from '../components/AnimeCard';

export const Details = () => {
  const { slug } = useParams<{ slug: string }>();
  const [anime, setAnime] = useState<any>(null);
  const [episodes, setEpisodes] = useState<any[]>([]);
  const [recommended, setRecommended] = useState<any[]>([]);
  const [related, setRelated] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    
    const fetchDetails = async () => {
      setLoading(true);
      try {
        const [animeData, epData] = await Promise.all([
          api.getAnimeInfo(slug),
          api.getEpisodes(slug)
        ]);
        
        if (animeData) {
          setAnime(animeData);
        }
        if (epData && epData.episodes) {
          setEpisodes(epData.episodes);
        }
        
        // Fetch recommendations & related based on the anime title
        if (animeData?.title) {
          const searchWord = animeData.title.split(' ').slice(0, 2).join(' ');
          const recData = await api.search(searchWord);
          if (recData && recData.results) {
            const allResults = recData.results.filter((a: any) => a.slug !== slug);
            // Related content: movies, ovas, specials matching the title
            const relatedContent = allResults.filter((a: any) => 
              a.type === 'Movie' || a.type === 'OVA' || a.type === 'Special' || a.title.includes('Season')
            );
            setRelated(relatedContent.slice(0, 6));
            
            // Other recommendations
            const otherRecs = allResults.filter((a: any) => !relatedContent.includes(a));
            setRecommended(otherRecs.slice(0, 12));
          }
        }
      } catch (err) {
        console.error("Failed to load details", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
    window.scrollTo(0, 0);
  }, [slug]);

  if (loading) {
    return (
      <div className="flex justify-center py-32">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-pink"></div>
      </div>
    );
  }

  if (!anime) {
    return <div className="text-center py-32 text-white">Anime not found</div>;
  }

  const imageUrl = anime.cover || anime.poster || 'https://via.placeholder.com/300x400/1E232D/FFBADE?text=No+Poster';

  return (
    <div className="w-full">
      {/* Hero Banner with blur */}
      <div className="relative w-full h-[450px] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${imageUrl})` }}
        ></div>
        <div className="absolute inset-0 bg-bg-dark/60 backdrop-blur-md"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/80 to-transparent"></div>
        
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 max-w-[1600px] mx-auto flex flex-col md:flex-row gap-8 items-end">
          <img 
            src={imageUrl} 
            alt={anime.title} 
            className="w-56 rounded-lg shadow-[0_8px_30px_rgb(0,0,0,0.5)] border border-white/10 hidden md:block"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = 'https://via.placeholder.com/300x400/1E232D/FFBADE?text=No+Poster';
            }}
          />
          <div className="flex-1">
            <div className="flex flex-wrap gap-2 mb-4">
              {anime.pg_rating && (
                <span className="bg-soft-lavender text-pure-black text-xs px-2.5 py-1 rounded-sm font-semibold">
                  {anime.pg_rating}
                </span>
              )}
              {anime.type && (
                <span className="bg-mint-green text-pure-black text-xs px-2.5 py-1 rounded-sm font-semibold">
                  {anime.type}
                </span>
              )}
              {anime.sub_episodes && (
                <span className="bg-aqua-teal text-pure-black text-xs px-2.5 py-1 rounded-sm font-semibold">
                  Sub {anime.sub_episodes}
                </span>
              )}
              {anime.dub_episodes && (
                <span className="bg-brand-pink text-pure-black text-xs px-2.5 py-1 rounded-sm font-semibold">
                  Dub {anime.dub_episodes}
                </span>
              )}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-2 text-white drop-shadow-md leading-tight">{anime.title}</h1>
            {anime.jp_title && <p className="text-gray-300 text-sm mb-6 italic">{anime.jp_title}</p>}
            
            <div className="flex flex-wrap gap-4 mt-8">
              {episodes.length > 0 && (
                <Link 
                  to={`/watch/${slug}/${episodes[0].episode}`}
                  className="inline-flex items-center gap-3 bg-brand-pink text-pure-black px-10 py-4 rounded-full font-bold text-lg hover:bg-brand-pink-hover hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(255,186,222,0.4)]"
                >
                  <Play fill="currentColor" size={24} />
                  Watch Now
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-12">
        
        {/* Top Section: Information Banner */}
        <div className="bg-dark-navy/40 backdrop-blur-md border border-white/5 p-6 rounded-lg grid grid-cols-2 md:grid-cols-4 gap-6">
          {anime.info?.status && (
            <div className="flex items-start gap-3 text-sm">
              <div className="text-brand-pink mt-0.5"><Info size={20} /></div>
              <div>
                <span className="block text-gray-400 font-medium mb-0.5">Status</span>
                <span className="text-white text-base">{anime.info.status}</span>
              </div>
            </div>
          )}
          
          {anime.info?.aired && (
            <div className="flex items-start gap-3 text-sm">
              <div className="text-brand-pink mt-0.5"><Calendar size={20} /></div>
              <div>
                <span className="block text-gray-400 font-medium mb-0.5">Aired</span>
                <span className="text-white text-base">{anime.info.aired.split(' to ')[0] || anime.info.aired}</span>
              </div>
            </div>
          )}

          {anime.info?.duration && (
            <div className="flex items-start gap-3 text-sm">
              <div className="text-brand-pink mt-0.5"><Clock size={20} /></div>
              <div>
                <span className="block text-gray-400 font-medium mb-0.5">Duration</span>
                <span className="text-white text-base">{anime.info.duration}</span>
              </div>
            </div>
          )}

          {anime.info?.['mal score'] && anime.info['mal score'] !== '0.' && (
            <div className="flex items-start gap-3 text-sm">
              <div className="text-brand-pink mt-0.5"><Star size={20} /></div>
              <div>
                <span className="block text-gray-400 font-medium mb-0.5">MAL Score</span>
                <span className="text-white text-base">{anime.info['mal score']}</span>
              </div>
            </div>
          )}
        </div>

        {/* Synopsis & Studios */}
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-3/4">
            <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2 text-brand-pink">
              <Info size={24} />
              Synopsis
            </h2>
            <p className="text-gray-300 font-light leading-relaxed mb-12 text-lg">
              {anime.description}
            </p>
          </div>

          {/* Right Sidebar for Genres & Producers */}
          <div className="lg:w-1/4 space-y-6">
            <div className="bg-dark-navy/40 backdrop-blur-md border border-white/5 p-6 rounded-lg">
              {anime.info?.studios && anime.info.studios.length > 0 && (
                <div className="mb-6">
                  <span className="block text-gray-400 font-medium mb-1 text-sm">Studios</span>
                  <span className="text-white text-base">{anime.info.studios.map((s: any) => s.name).join(', ')}</span>
                </div>
              )}

              {anime.info?.producers && anime.info.producers.length > 0 && (
                <div className="mb-6">
                  <span className="block text-gray-400 font-medium mb-1 text-sm">Producers</span>
                  <span className="text-white text-base">{anime.info.producers.map((s: any) => s.name).join(', ')}</span>
                </div>
              )}

              {anime.info?.genres && anime.info.genres.length > 0 && (
                <div className="pt-4 border-t border-white/10">
                  <span className="block text-gray-400 font-medium mb-3 text-sm">Genres</span>
                  <div className="flex flex-wrap gap-2">
                    {anime.info.genres.map((g: any) => (
                      <span key={g.name} className="bg-white/5 border border-white/10 text-gray-300 text-xs px-2.5 py-1 rounded-sm hover:bg-white/10 transition-colors">
                        {g.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Content (OVA, Special, Season 2, etc.) */}
        {related.length > 0 && (
          <div>
            <h2 className="text-2xl font-semibold mb-6 text-brand-pink">Related Content</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {related.map((recAnime) => (
                <AnimeCard key={recAnime.slug} anime={recAnime} />
              ))}
            </div>
          </div>
        )}

        {/* Recommended Content */}
        {recommended.length > 0 && (
          <div>
            <h2 className="text-2xl font-semibold mb-6 text-brand-pink">Recommended Anime</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {recommended.map((recAnime) => (
                <AnimeCard key={recAnime.slug} anime={recAnime} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
