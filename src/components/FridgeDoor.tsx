import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { type Magnet } from '../types';
import WordMagnet from './WordMagnet';

interface Props {
  magnets: Magnet[];
}

const FridgeDoor: React.FC<Props> = ({ magnets }) => {
  const { setNodeRef, isOver } = useDroppable({ id: 'fridge' });

  const fridgeMagnets = magnets.filter((m) => m.status === 'fridge');

  return (
    <div
      ref={setNodeRef}
      // position relative tärkeä et absolute magneetit pysyy sisällä
      className={`
        relative flex-1 min-h-[400px] rounded-2xl border-2 border-dashed transition-colors
        ${isOver ? 'bg-blue-50 border-blue-400' : 'bg-gray-50 border-gray-300'}
      `}
    >
      {fridgeMagnets.length === 0 && (
        <p className="absolute inset-0 flex items-center justify-center text-gray-300 font-medium pointer-events-none">
          Pudota sanoja tähän
        </p>
      )}

      {fridgeMagnets.map((magnet) => (
        <WordMagnet key={magnet.id} magnet={magnet} />
      ))}
    </div>
  );
};

export default FridgeDoor;