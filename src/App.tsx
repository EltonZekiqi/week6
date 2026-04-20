import { DndContext, type DragEndEvent } from '@dnd-kit/core';
import { useMagnetStore } from './store/useMagnetStore';
import FridgeDoor from './components/FridgeDoor';
import WordBank from './components/WordBank';

export default function App() {
  const magnets = useMagnetStore((s) => s.magnets);
  const updateMagnet = useMagnetStore((s) => s.updateMagnet);
  const loadExpansionPack = useMagnetStore((s) => s.loadExpansionPack);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || over.id !== 'fridge') return;

    const magnetRect = event.active.rect.current.translated;
    const fridgeRect = event.over?.rect;

    if (!magnetRect || !fridgeRect) return;

    // lasketaan suhteelliset koordinaatit jääkaapin sisällä
    const x = magnetRect.left - fridgeRect.left;
    const y = magnetRect.top - fridgeRect.top;

    updateMagnet(active.id as string, x, y, 'fridge');
  };

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="min-h-screen bg-slate-100 p-8 font-sans">

        {/* header - piilotetaan tulostuksessa */}
        <div className="bg-zinc-800 text-white px-6 py-4 mb-6 rounded-2xl flex justify-between items-center shadow-lg print:hidden">
          <div>
            <h1 className="text-lg font-bold text-blue-400">Fridge poetry</h1>
            <p className="text-xs text-gray-400">Drag words to fridge door and locate them freely.</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={loadExpansionPack}
              className="bg-amber-400 text-black font-bold px-4 py-2 rounded-lg hover:bg-amber-300 transition-colors"
            >
              Load extra words ✨
            </button>
            <button
              onClick={() => window.print()}
              className="bg-blue-600 text-white font-bold px-4 py-2 rounded-lg hover:bg-blue-500 transition-colors"
            >
              Print the poem 🖨️
            </button>
          </div>
        </div>

        {/* main layout */}
        <div className="flex gap-6 items-start">
          <WordBank magnets={magnets} />
          <FridgeDoor magnets={magnets} />
        </div>

        <p className="text-xs text-gray-400 mt-4 text-center print:hidden">
          Tip: Press Ctrl+P to see the print view.
        </p>

      </div>
    </DndContext>
  );
}