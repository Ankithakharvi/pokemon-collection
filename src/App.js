import React, { useState } from 'react';
import Discovery from './Discovery';
import Collection from './Collection';
import { getCollection, saveCollection } from './storage';

export default function App() {
  const [tab, setTab] = useState('discover');
  const [collection, setCollection] = useState(getCollection());

  const addToCollection = (pokemon) => {
    if (!collection.find((p) => p.id === pokemon.id)) {
      const newCollection = [...collection, pokemon];
      setCollection(newCollection);
      saveCollection(newCollection);
    }
  };

  const removeFromCollection = (id) => {
    const newCollection = collection.filter((p) => p.id !== id);
    setCollection(newCollection);
    saveCollection(newCollection);
  };

  const reorderCollection = (newOrder) => {
    setCollection(newOrder);
    saveCollection(newOrder);
  };

  return (
    <div className="app">
      <div className="header-section">
        <h1>🔥 Pokemon Collection App</h1>
        <p>Discover, collect, and organize your favorite Pokemon!</p>

        <div className="tabs">
          <button 
            className={tab === 'discover' ? 'active' : ''} 
            onClick={() => setTab('discover')}
          >
            🔍 Discover Pokemon
          </button>
          <button 
            className={tab === 'collection' ? 'active' : ''} 
            onClick={() => setTab('collection')}
          >
            📚 My Collection ({collection.length})
          </button>
        </div>
      </div>

      <div className="main-content">
        {tab === 'discover' && <Discovery addToCollection={addToCollection} />}
        {tab === 'collection' && (
          <Collection
            collection={collection}
            removeFromCollection={removeFromCollection}
            reorderCollection={reorderCollection}
          />
        )}
      </div>
    </div>
  );
}