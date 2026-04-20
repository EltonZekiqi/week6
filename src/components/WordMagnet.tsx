import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { type Magnet } from '../types';

interface Props {
  magnet: Magnet;
}

const WordMagnet: React.FC<Props> = ({ magnet }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: magnet.id,
  });

  // jääkaapissa absolute, pankissa relative
  const style: React.CSSProperties =
    magnet.status === 'fridge'
      ? {
          position: 'absolute',
          left: magnet.x,
          top: magnet.y,
          transform: CSS.Translate.toString(transform),
          zIndex: isDragging ? 999 : 1,
        }
      : {
          position: 'relative',
          transform: CSS.Translate.toString(transform),
          zIndex: isDragging ? 999 : 1,
        };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`
        px-3 py-1.5 bg-white border border-gray-300 rounded text-sm font-medium
        cursor-grab active:cursor-grabbing select-none shadow-sm
        hover:shadow-md hover:border-gray-400 transition-shadow
        ${isDragging ? 'opacity-50 shadow-lg' : 'opacity-100'}
      `}
    >
      {magnet.word}
    </div>
  );
};

export default WordMagnet;