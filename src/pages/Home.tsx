import React, { useEffect, useState } from 'react';
import { api } from '../api';
import { AnimeCard } from '../components/AnimeCard';
import { Link } from 'react-router-dom';
import { Play, ChevronLeft, ChevronRight, Info } from 'lucide-react';

const AnimeSection = ({ title, slugs }: { title: string, slugs: string[] }) => {
  const [animes, setAnimes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnime = async () => {
      try {
        const data = await api.getMultipleAnimeInfo(slugs);
        const validData = data.filter(d => d && d.slug);
        setAnimes(validData);
      } catch (err) {
        console.error(`Failed to load ${title}`, err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnime();
  }, [slugs, title]);

  if (loading) {
    return (
      <div className="py-10 flex justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand-pink"></div>
      </div>
    );
  }
  if (animes.length === 0) return null;

  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-[22px] font-semibold text-brand-pink">{title}</h2>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {animes.map((anime) => (
          <AnimeCard key={anime.slug} anime={anime} />
        ))}
      </div>
    </section>
  );
};

const HeroSlider = () => {
  const [animes, setAnimes] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const fetchHeroData = async () => {
      try {
        const data = await api.getMultipleAnimeInfo([
          'solo-leveling-season-2-arise-from-the-shadow',
          'attack-on-titan',
          'jujutsu-kaisen-the-culling-game-part-1',
          'one-piece'
        ]);
        const validData = data.filter(d => d && d.slug);
        setAnimes(validData);
      } catch (err) {
        console.error("Failed to load hero slider", err);
      }
    };
    fetchHeroData();
  }, []);

  useEffect(() => {
    if (animes.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % animes.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [animes.length]);

  if (animes.length === 0) return (
    <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 mb-8">
      <div className="relative h-[400px] w-full rounded-2xl overflow-hidden bg-dark-navy animate-pulse"></div>
    </section>
  );

  const currentAnime = animes[currentIndex];
  const imageUrl = currentAnime.cover || currentAnime.poster || 'https://via.placeholder.com/1200x500/1E232D/FFBADE?text=No+Cover';

  const goToNext = () => setCurrentIndex((prev) => (prev + 1) % animes.length);
  const goToPrev = () => setCurrentIndex((prev) => (prev - 1 + animes.length) % animes.length);

  return (
    <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 mb-8">
      <div className="relative h-[400px] sm:h-[450px] lg:h-[500px] w-full rounded-2xl overflow-hidden group shadow-2xl">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out"
          style={{ backgroundImage: `url(${imageUrl})` }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-bg-dark via-bg-dark/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-transparent"></div>
        
        <div className="relative z-20 h-full flex flex-col justify-center px-8 sm:px-12 lg:px-16 w-full md:w-3/4 lg:w-2/3">
          <div className="flex gap-2 mb-4">
            <span className="bg-brand-pink text-pure-black text-xs px-2.5 py-1 rounded-sm font-semibold uppercase tracking-wider">Spotlight</span>
            {currentAnime.type && (
              <span className="bg-white/10 text-white text-xs px-2.5 py-1 rounded-sm font-medium">{currentAnime.type}</span>
            )}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 leading-tight text-white drop-shadow-lg line-clamp-2">
            {currentAnime.title}
          </h1>
          <p className="text-gray-300 text-sm sm:text-base max-w-2xl mb-8 line-clamp-3 leading-relaxed drop-shadow-md font-light">
            {currentAnime.description || "Discover and stream your favorite anime anytime, anywhere. Enjoy a premium experience with the latest episodes and classic series."}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link 
              to={`/watch/${currentAnime.slug}/1`}
              className="bg-brand-pink text-pure-black px-8 py-3 rounded-full font-semibold flex items-center gap-2 hover:bg-brand-pink-hover transition-colors shadow-lg hover:shadow-brand-pink/20"
            >
              <Play size={20} fill="currentColor" />
              Watch Now
            </Link>
            <Link 
              to={`/anime/${currentAnime.slug}`}
              className="bg-white/10 backdrop-blur-md text-white px-8 py-3 rounded-full font-medium flex items-center gap-2 hover:bg-white/20 transition-colors border border-white/10"
            >
              <Info size={20} />
              Details
            </Link>
          </div>
        </div>

        {/* Controls */}
        <div className="absolute right-4 bottom-4 flex gap-2 z-30">
          <button 
            onClick={goToPrev}
            className="p-2 rounded-full bg-black/50 text-white hover:bg-brand-pink hover:text-pure-black transition-colors backdrop-blur-md border border-white/10"
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            onClick={goToNext}
            className="p-2 rounded-full bg-black/50 text-white hover:bg-brand-pink hover:text-pure-black transition-colors backdrop-blur-md border border-white/10"
          >
            <ChevronRight size={24} />
          </button>
        </div>
        
        {/* Indicators */}
        <div className="absolute bottom-6 left-8 sm:left-12 lg:left-16 flex gap-2 z-30">
          {animes.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === currentIndex ? 'w-8 bg-brand-pink' : 'w-2 bg-white/40'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const TRENDING_SLUGS = [
  'solo-leveling-season-2-arise-from-the-shadow',
  'jujutsu-kaisen-the-culling-game-part-1',
  'kaiju-no-8-season-2',
  'wind-breaker-season-2',
  'frieren-beyond-journeys-end-season-2',
  'mashle-magic-and-muscles'
];

const POPULAR_SLUGS = [
  'one-piece',
  'naruto',
  'attack-on-titan',
  'death-note',
  'bleach-thousand-year-blood-war-the-conflict',
  'vinland-saga'
];

const TOP_10_SLUGS = [
  'fullmetal-alchemist-brotherhood',
  'hunter-x-hunter-112',
  'cowboy-bebop',
  'neon-genesis-evangelion',
  'dragon-ball-z',
  'gintama'
];

const ACTION_SLUGS = [
  'demon-slayer-kimetsu-no-yaiba',
  'my-hero-academia-2992',
  'chainsaw-man-17406',
  'one-punch-man-3037',
  'tokyo-ghoul-2253',
  'black-clover-1634'
];

export const Home = () => {
  return (
    <div className="w-full">
      <HeroSlider />
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <AnimeSection title="Trending Now" slugs={TRENDING_SLUGS} />
        <AnimeSection title="Most Popular" slugs={POPULAR_SLUGS} />
        <AnimeSection title="Top 10" slugs={TOP_10_SLUGS} />
        <AnimeSection title="Action Anime" slugs={ACTION_SLUGS} />
      </div>
    </div>
  );
};
