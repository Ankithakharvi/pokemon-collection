import React, { useRef, useEffect } from 'react';
import { useInfinitePokemon } from './useInfinitePokemon';
import PokemonCard from './PokemonCard';

export default function Discovery({ addToCollection }) {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfinitePokemon();
  const loader = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 1 }
    );
    if (loader.current) observer.observe(loader.current);
    return () => observer.disconnect();
  }, [hasNextPage, fetchNextPage]);

//  return (
//   <div className="grid">
//     {/* Pokemon Cards */}
//     {data?.pages.flatMap((page) =>
//       page.pokemon.map((p) => (
//         <PokemonCard key={p.id} pokemon={p} onAdd={() => addToCollection(p)} />
//       ))
//     )}
    
//     {/* Loading Indicator */}
//     {isFetchingNextPage && (
//       <div style={{
//         gridColumn: '1 / -1', // Spans all columns
//         textAlign: 'center',
//         padding: '20px 0',
//         color: 'white',
//         fontSize: '1.1rem',
//         fontWeight: 'bold'
//       }}>
//         <p>Loading more Pokemon...</p>
//       </div>
//     )}
    
//     {/* Infinite scroll trigger (hidden) */}
//     <div ref={loader} style={{ gridColumn: '1 / -1', height: '1px' }} />
//   </div>
// );}
return (
  <div className="grid">
    {/* Pokemon Cards */}
    {data?.pages.flatMap((page) =>
      page.pokemon.map((p) => (
        <PokemonCard key={p.id} pokemon={p} onAdd={() => addToCollection(p)} />
      ))
    )}
    
    {/* Loading State */}
    {isFetchingNextPage && (
      <div style={{
        gridColumn: '1 / -1', // Spans all columns
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px',
        gap: '10px'
      }}>
        <p style={{ 
          color: 'white', 
          margin: 0,
          fontSize: '1.1rem'
        }}>
          Loading more Pokemon...
        </p>
        <div style={{
          width: '20px',
          height: '20px',
          border: '4px solid rgba(255,255,255,0.3)',
          borderTop: '4px solid #f7f6f1ff', // Pokemon yellow
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }} />
      </div>
    )}
    
    {/* Infinite scroll trigger */}
    <div ref={loader} style={{ gridColumn: '1 / -1', height: '1px' }} />
  </div>
);}