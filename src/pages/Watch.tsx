import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { api } from '../api';
import { VideoPlayer } from '../components/VideoPlayer';

export const Watch = () => {
  const { slug, episode } = useParams<{ slug: string; episode: string }>();
  const [streams, setStreams] = useState<any>(null);
  const [episodes, setEpisodes] = useState<any[]>([]);
  const [anime, setAnime] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  // Player state
  const [activeCategory, setActiveCategory] = useState<'sub' | 'dub' | 'hsub'>('sub');
  const [activeServer, setActiveServer] = useState<string>('');
  
  const navigate = useNavigate();

  useEffect(() => {
    if (!slug || !episode) return;
    
    const loadData = async () => {
      setLoading(true);
      try {
        const [streamData, epData, animeData] = await Promise.all([
          api.getStreams(slug, parseInt(episode)),
          api.getEpisodes(slug),
          api.getAnimeInfo(slug)
        ]);
        
        setStreams(streamData);
        if (epData && epData.episodes) setEpisodes(epData.episodes);
        setAnime(animeData);
        
        // Setup initial server
        if (streamData && streamData.embeds) {
          const categories = ['sub', 'dub', 'hsub'] as const;
          let found = false;
          for (const cat of categories) {
            if (streamData.embeds[cat] && Object.keys(streamData.embeds[cat]).length > 0) {
              setActiveCategory(cat);
              setActiveServer(Object.keys(streamData.embeds[cat])[0]);
              found = true;
              break;
            }
          }
        }
      } catch (err) {
        console.error("Failed to load stream", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [slug, episode]);

  const getCurrentStreamUrl = () => {
    if (!streams || !streams.embeds) return null;
    const serverInfo = streams.embeds[activeCategory]?.[activeServer];
    
    let url = serverInfo?.stream?.master_m3u8;
    if (!url && serverInfo?.stream?.variants && serverInfo.stream.variants.length > 0) {
      url = serverInfo.stream.variants[0].url;
    }
    
    if (url) {
      const proxyBase = import.meta.env.VITE_M3U8_PROXY_URL || 'https://animepahe-proxy-six.vercel.app/m3u8-proxy';
      return `${proxyBase}?url=${encodeURIComponent(url)}`;
    }
    return null;
  };
  
  const getCurrentEmbedUrl = () => {
    if (!streams || !streams.embeds) return null;
    const serverInfo = streams.embeds[activeCategory]?.[activeServer];
    return serverInfo?.embed_url || null;
  };

  const currentStreamUrl = getCurrentStreamUrl();
  const currentEmbedUrl = getCurrentEmbedUrl();
  const currentEp = episodes.find(e => e.episode === parseInt(episode || '1'));

  if (loading) {
    return (
      <div className="flex justify-center py-32">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-pink"></div>
      </div>
    );
  }

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-6 flex flex-col xl:flex-row gap-6">
      
      {/* Main Player Area */}
      <div className="flex-1">
        <div className="mb-4 text-sm breadcrumbs text-text-secondary flex gap-2">
          <Link to="/" className="hover:text-brand-pink">Home</Link>
          <span>/</span>
          {anime && <Link to={`/anime/${slug}`} className="hover:text-brand-pink">{anime.title}</Link>}
          <span>/</span>
          <span className="text-white">Episode {episode}</span>
        </div>

        {currentStreamUrl ? (
          <VideoPlayer src={currentStreamUrl} />
        ) : currentEmbedUrl ? (
          <div className="w-full aspect-video bg-black rounded-lg overflow-hidden shadow-[0_8px_16px_rgba(0,0,0,0.4)]">
            <iframe
              src={currentEmbedUrl}
              allowFullScreen
              className="w-full h-full border-0"
              title="Video Player"
            ></iframe>
          </div>
        ) : (
          <div className="w-full aspect-video bg-black rounded-[8px] flex items-center justify-center text-text-secondary">
            Stream not available for this server.
          </div>
        )}
        
        <div className="mt-6 bg-dark-navy/40 backdrop-blur-md border border-white/5 p-6 rounded-lg">
          <h2 className="text-2xl font-bold mb-2 text-white">
            {anime?.title}
          </h2>
          <p className="text-brand-pink mb-6 font-medium">
            Episode {episode}: <span className="text-gray-300 font-light">{currentEp?.title || 'No Title'}</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between border-t border-white/10 pt-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <span className="text-sm font-semibold uppercase tracking-wider text-gray-400">Audio:</span>
              <div className="flex flex-wrap gap-2">
              {['sub', 'dub', 'hsub'].map((cat) => (
                streams?.embeds[cat] && Object.keys(streams.embeds[cat]).length > 0 ? (
                  <button
                    key={cat}
                    onClick={() => {
                      setActiveCategory(cat as any);
                      setActiveServer(Object.keys(streams.embeds[cat])[0]);
                    }}
                    className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${activeCategory === cat ? 'bg-brand-pink text-pure-black shadow-[0_0_15px_rgba(255,186,222,0.4)]' : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white'}`}
                  >
                    {cat}
                  </button>
                ) : null
              ))}
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <span className="text-sm font-semibold uppercase tracking-wider text-gray-400">Server:</span>
              <div className="flex flex-wrap gap-2">
              {streams?.embeds[activeCategory] && Object.keys(streams.embeds[activeCategory]).map(server => (
                <button
                  key={server}
                  onClick={() => setActiveServer(server)}
                  className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${activeServer === server ? 'bg-mint-green text-pure-black shadow-[0_0_15px_rgba(42,240,204,0.3)]' : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white'}`}
                >
                  {server}
                </button>
              ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Episodes List Sidebar */}
      <div className="xl:w-80 shrink-0">
        <div className="bg-dark-navy/40 backdrop-blur-md border border-white/5 rounded-lg h-[600px] flex flex-col overflow-hidden">
          <div className="p-5 border-b border-white/10 bg-black/20">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <span className="w-1.5 h-6 bg-brand-pink rounded-full block"></span>
              Episodes ({episodes.length})
            </h3>
          </div>
          <div className="p-4 overflow-y-auto flex-1 custom-scrollbar">
            <div className="grid grid-cols-5 xl:grid-cols-4 gap-2">
              {episodes.map(ep => {
                const isActive = ep.episode === parseInt(episode || '1');
                return (
                  <button
                    key={ep.episode}
                    onClick={() => navigate(`/watch/${slug}/${ep.episode}`)}
                    title={ep.title}
                    className={`h-12 rounded-lg text-sm font-semibold flex items-center justify-center transition-all duration-300 ${isActive ? 'bg-brand-pink text-pure-black shadow-[0_4px_10px_rgba(255,186,222,0.3)] scale-105 z-10' : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white'}`}
                  >
                    {ep.episode}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
