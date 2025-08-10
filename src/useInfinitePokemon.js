// import { useInfiniteQuery } from '@tanstack/react-query';
// import axios from 'axios';

// export const useInfinitePokemon = () => {
//   return useInfiniteQuery({
//     queryKey: ['pokemon'],
//     queryFn: async ({ pageParam = 0 }) => {
//       const limit = 6;
//       const offset = pageParam * limit;
//       const { data } = await axios.get(`https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`);
      
//       const detailed = await Promise.all(
//         data.results.map(async (p) => {
//           const details = await axios.get(p.url);
//           return {
//             id: details.data.id,
//             name: details.data.name,
//             image: details.data.sprites.other['official-artwork'].front_default,
//             types: details.data.types.map((t) => t.type.name),
//             hp: details.data.stats[0].base_stat,
//             attack: details.data.stats[1].base_stat,
//             defense: details.data.stats[2].base_stat,
//           };
//         })
//       );

//       return { pokemon: detailed, nextPage: pageParam + 1, hasMore: data.next !== null };
//     },
//     getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.nextPage : undefined),
//   });
// };
import { useInfiniteQuery } from '@tanstack/react-query';
import axios from 'axios';

export const useInfinitePokemon = () => {
  return useInfiniteQuery({
    queryKey: ['pokemon'],
    queryFn: async ({ pageParam = 0 }) => {
      // Add artificial delay (3 seconds)
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const limit = 6;
      const offset = pageParam * limit;
      const { data } = await axios.get(`https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`);
      
      const detailed = await Promise.all(
        data.results.map(async (p) => {
          const details = await axios.get(p.url);
          return {
            id: details.data.id,
            name: details.data.name,
            image: details.data.sprites.other['official-artwork'].front_default,
            types: details.data.types.map((t) => t.type.name),
            hp: details.data.stats[0].base_stat,
            attack: details.data.stats[1].base_stat,
            defense: details.data.stats[2].base_stat,
          };
        })
      );

      return { 
        pokemon: detailed, 
        nextPage: pageParam + 1, 
        hasMore: data.next !== null 
      };
    },
    getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.nextPage : undefined),
  });
};