import React from 'react';
import { type Magnet } from '../types';
import WordMagnet from './WordMagnet';

interface Props {
  magnets: Magnet[];
}

const WordBank: React.FC<Props> = ({ magnets }) => {
  const bankMagnets = magnets.filter((m) => m.status === 'bank');

  return (
    // print:hidden piilottaa tän tulostuksessa
    <div className="w-48 bg-zinc-800 rounded-2xl p-4 print:hidden">
      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Word Bank</p>
      <div className="flex flex-wrap gap-2">
        {bankMagnets.map((magnet) => (
          <WordMagnet key={magnet.id} magnet={magnet} />
        ))}
      </div>
    </div>
  );
};

export default WordBank;