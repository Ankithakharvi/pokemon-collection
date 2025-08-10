// import React from 'react';
// import PokemonCard from './PokemonCard';
// import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
// import { useNotification } from './NotificationContext';
// export default function Collection({ collection, removeFromCollection, reorderCollection }) {
//   const onDragEnd = (result) => {
//     if (!result.destination) return;
//     const items = Array.from(collection);
//     const [moved] = items.splice(result.source.index, 1);
//     items.splice(result.destination.index, 0, moved);
//     reorderCollection(items);
//   };
//   const showNotification = useNotification();
  
//   const addToCollection = (pokemon) => {
//     if (!collection.find((p) => p.id === pokemon.id)) {
//       const newCollection = [...collection, pokemon];
//       setCollection(newCollection);
//       saveCollection(newCollection);
//       showNotification(`${pokemon.name} added to your collection!`);
//     } else {
//       showNotification(`${pokemon.name} is already in your collection!`);
//     }
//   };

//   return (
//     <DragDropContext onDragEnd={onDragEnd}>
//       <Droppable droppableId="collection" direction="horizontal">
//         {(provided) => (
//           <div className="grid" ref={provided.innerRef} {...provided.droppableProps}>
//             {collection.map((p, index) => (
//               <Draggable key={p.id} draggableId={p.id.toString()} index={index}>
//                 {(provided) => (
//                   <div ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps}>
//                     <PokemonCard pokemon={p} onRemove={() => removeFromCollection(p.id)} />
//                   </div>
//                 )}
//               </Draggable>
//             ))}
//             {provided.placeholder}
//           </div>
//         )}
//       </Droppable>
//     </DragDropContext>
//   );
// }
 import React from 'react';
import PokemonCard from './PokemonCard';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';

export default function Collection({ 
  collection, 
  removeFromCollection,
  reorderCollection
}) {
  const onDragEnd = (result) => {
    if (!result.destination) return;
    
    const items = Array.from(collection);
    const [moved] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, moved);
    
    reorderCollection(items);
  };

  return (
    <div className="collection-container">
      {collection.length === 0 ? (
        <div className="empty-collection">
          <p>Your collection is empty. Discover some Pokemon to add!</p>
        </div>
      ) : (
        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId="collection" direction="horizontal">
            {(provided) => (
              <div 
                className="grid" 
                ref={provided.innerRef} 
                {...provided.droppableProps}
              >
                {collection.map((p, index) => (
                  <Draggable key={p.id} draggableId={p.id.toString()} index={index}>
                    {(provided) => (
                      <div 
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className="draggable-card"
                      >
                        <PokemonCard 
                          pokemon={p} 
                          onRemove={() => removeFromCollection(p.id)} 
                        />
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      )}
    </div>
  );
}