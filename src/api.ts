const BASE_URL = import.meta.env.VITE_HIANIME_API_URL || 'https://hianime-api-silk.vercel.app/api';

export const api = {
  search: async (query: string) => {
    const res = await fetch(`${BASE_URL}/search?q=${encodeURIComponent(query)}`);
    return res.json();
  },
  getAnimeInfo: async (slug: string) => {
    const res = await fetch(`${BASE_URL}/anime/${slug}`);
    return res.json();
  },
  getFullAnimeInfo: async (slug: string) => {
    const res = await fetch(`${BASE_URL}/anime/${slug}/full`);
    return res.json();
  },
  getMultipleAnimeInfo: async (slugs: string[]) => {
    const promises = slugs.map(slug => fetch(`${BASE_URL}/anime/${slug}`).then(r => r.json()));
    return Promise.all(promises);
  },
  getEpisodes: async (slug: string) => {
    const res = await fetch(`${BASE_URL}/anime/${slug}/episodes`);
    return res.json();
  },
  getStreams: async (slug: string, ep: number) => {
    const res = await fetch(`${BASE_URL}/anime/${slug}/episode/${ep}/streams`);
    return res.json();
  }
};
