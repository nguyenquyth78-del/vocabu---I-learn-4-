import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, GraduationCap, LayoutGrid, Search, Play, Volume2, ArrowLeft, ArrowRight, Book, Sparkles, X, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { units, vocabulary } from './data/vocabulary';
import { VocabularyItem, Unit } from './types';
import { explainWord } from './services/geminiService';

const speak = (text: string) => {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 0.9;
  window.speechSynthesis.speak(utterance);
};

export default function App() {
  const [selectedUnit, setSelectedUnit] = useState<number>(5);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'flashcard'>('grid');
  const [currentPage, setCurrentPage] = useState(0);
  const [aiExplanation, setAiExplanation] = useState<{ word: string, text: string } | null>(null);
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  const filteredVocab = useMemo(() => {
    return vocabulary.filter(v => 
      v.unit === selectedUnit && 
      (v.word.toLowerCase().includes(searchTerm.toLowerCase()) || 
       v.meaning_vi.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [selectedUnit, searchTerm]);

  const currentUnit = units.find(u => u.id === selectedUnit);

  const handleNextCard = () => {
    setCurrentPage((prev) => (prev + 1) % filteredVocab.length);
  };

  const handlePrevCard = () => {
    setCurrentPage((prev) => (prev - 1 + filteredVocab.length) % filteredVocab.length);
  };

  const handleExplain = async (word: string, example: string) => {
    setIsLoadingAi(true);
    const explanation = await explainWord(word, example);
    setAiExplanation({ word, text: explanation });
    setIsLoadingAi(false);
  };

  return (
    <div className="flex h-screen bg-[#F8F9FA] text-[#2D3436] font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-[#E9ECEF] flex flex-col hidden md:flex shrink-0">
        <div className="p-6 border-b border-[#E9ECEF]">
          <div className="flex items-center gap-3 text-[#0984E3]">
            <div className="bg-[#E1F5FE] p-2 rounded-xl">
              <Book className="w-6 h-6" />
            </div>
            <h1 className="font-bold text-xl tracking-tight">VocabFlow</h1>
          </div>
        </div>
        
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          <p className="text-[10px] uppercase font-bold text-[#636E72] px-3 mb-2 tracking-widest">Learning Units</p>
          {units.map((unit) => (
            <button
              key={unit.id}
              onClick={() => { setSelectedUnit(unit.id); setCurrentPage(0); }}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all text-sm font-medium ${
                selectedUnit === unit.id 
                  ? 'bg-[#E1F5FE] text-[#0984E3]' 
                  : 'text-[#636E72] hover:bg-[#F8F9FA] hover:text-[#2D3436]'
              }`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                selectedUnit === unit.id ? 'bg-[#0984E3] text-white shadow-lg shadow-blue-200' : 'bg-[#F1F3F5]'
              }`}>
                {unit.id}
              </div>
              <span className="truncate">{unit.title}</span>
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-[#E9ECEF]">
          <div className="bg-[#E1F5FE] p-4 rounded-2xl flex items-center gap-3">
            <div className="bg-white p-2 rounded-lg shadow-sm">
              <GraduationCap className="w-5 h-5 text-[#0984E3]" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-[#0984E3] uppercase tracking-wider">Progress</p>
              <p className="text-xs font-medium">{vocabulary.filter(v => v.unit === selectedUnit).length} Words</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 relative">
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-[#E9ECEF] flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold">{currentUnit?.title}</h2>
            <span className="text-xs font-semibold px-3 py-1 bg-[#F1F3F5] rounded-full text-[#636E72]">
              Unit {selectedUnit}
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono font-bold tracking-tighter">
              <span className="bg-[#e9ecef] px-3 py-1.5 rounded-lg border border-[#dee2e6]">VOCAB-MASTER-V1</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#B2BEC3]" />
              <input 
                type="text" 
                placeholder="Search words..."
                className="pl-10 pr-4 py-2 bg-[#F1F3F5] border-none rounded-xl text-sm w-64 focus:ring-2 focus:ring-[#0984E3] transition-all outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex bg-[#F1F3F5] p-1 rounded-xl">
              <button 
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-[#0984E3]' : 'text-[#636E72]'}`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button 
               onClick={() => setViewMode('flashcard')}
               className={`p-1.5 rounded-lg transition-all ${viewMode === 'flashcard' ? 'bg-white shadow-sm text-[#0984E3]' : 'text-[#636E72]'}`}
              >
                <BookOpen className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            {viewMode === 'grid' ? (
              <motion.div 
                key="grid"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
                {filteredVocab.map((word) => (
                  <WordCard 
                    key={word.id} 
                    word={word} 
                    onExplain={() => handleExplain(word.word, word.example)} 
                  />
                ))}
                {filteredVocab.length === 0 && (
                  <div className="col-span-full flex flex-col items-center justify-center py-20 text-[#B2BEC3]">
                    <Search className="w-12 h-12 mb-4 opacity-20" />
                    <p>No words found matching your search.</p>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div 
                key="flashcard"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="h-full flex flex-col items-center justify-center"
              >
                {filteredVocab.length > 0 ? (
                  <div className="w-full max-w-2xl flex flex-col items-center gap-8">
                    <div className="relative w-full aspect-[4/3] perspective-1000">
                      <Flashcard 
                        word={filteredVocab[currentPage]} 
                        onExplain={() => handleExplain(filteredVocab[currentPage].word, filteredVocab[currentPage].example)} 
                      />
                    </div>
                    <div className="flex items-center gap-6">
                      <button 
                        onClick={handlePrevCard}
                        className="p-3 rounded-full bg-white border border-[#E9ECEF] hover:bg-[#F8F9FA] transition-all shadow-sm"
                      >
                        <ArrowLeft className="w-6 h-6" />
                      </button>
                      <span className="font-mono text-sm font-bold text-[#636E72]">
                        {currentPage + 1} / {filteredVocab.length}
                      </span>
                      <button 
                        onClick={handleNextCard}
                        className="p-3 rounded-full bg-white border border-[#E9ECEF] hover:bg-[#F8F9FA] transition-all shadow-sm"
                      >
                        <ArrowRight className="w-6 h-6" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-[#B2BEC3]">
                    <p>No words available in this unit.</p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* AI Sidebar/Modal Overlay */}
        <AnimatePresence>
          {aiExplanation && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/20 backdrop-blur-sm z-50 flex justify-end"
              onClick={() => setAiExplanation(null)}
            >
              <motion.div 
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-6 border-b border-[#E9ECEF] flex items-center justify-between">
                  <div className="flex items-center gap-3 text-[#0984E3]">
                    <Sparkles className="w-5 h-5" />
                    <h3 className="font-bold text-lg">AI Explanation</h3>
                  </div>
                  <button 
                     onClick={() => setAiExplanation(null)}
                     className="p-2 hover:bg-[#F1F3F5] rounded-xl transition-all"
                  >
                    <X className="w-5 h-5 text-[#636E72]" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto p-8">
                  <div className="mb-6">
                    <p className="text-[10px] font-bold text-[#0984E3] uppercase tracking-widest mb-1">Studying</p>
                    <h4 className="text-3xl font-black text-[#2D3436] tracking-tight">{aiExplanation.word}</h4>
                  </div>
                  <div className="prose prose-sm prose-slate max-w-none prose-headings:mb-2 prose-p:leading-relaxed prose-li:my-1 prose-strong:text-[#0984E3]">
                    <ReactMarkdown>{aiExplanation.text}</ReactMarkdown>
                  </div>
                </div>
                <div className="p-6 border-t border-[#E9ECEF] bg-[#F8F9FA]">
                  <p className="text-[10px] text-center text-[#B2BEC3] uppercase font-bold tracking-widest leading-none">
                    Powered by Gemini AI Studio
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Loading Overlay */}
        <AnimatePresence>
          {isLoadingAi && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/10 backdrop-blur-[2px] z-[60] flex items-center justify-center"
            >
              <div className="bg-white p-6 rounded-3xl shadow-xl flex flex-col items-center gap-4">
                <Loader2 className="w-8 h-8 text-[#0984E3] animate-spin" />
                <p className="text-sm font-bold text-[#636E72]">Consulting AI Teacher...</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function WordCard({ word, onExplain }: { word: VocabularyItem, onExplain: () => void }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white rounded-3xl p-6 border border-[#E9ECEF] shadow-sm hover:shadow-md transition-all flex flex-col group"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-black text-[#2D3436]">{word.word}</h3>
          <p className="text-xs font-mono text-[#636E72] mt-1">{word.ipa}</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={onExplain}
            className="p-2 rounded-xl bg-white border border-[#E9ECEF] text-[#B2BEC3] hover:text-[#0984E3] hover:border-[#0984E3] transition-all"
            title="AI Explanation"
          >
            <Sparkles className="w-4 h-4" />
          </button>
          <button 
            onClick={() => speak(word.word)}
            className="p-2 rounded-xl bg-[#F8F9FA] text-[#0984E3] hover:bg-[#0984E3] hover:text-white transition-all shadow-sm"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex-1">
        <p className="text-sm font-bold text-[#0984E3] bg-[#E1F5FE] inline-block px-3 py-1 rounded-lg mb-3">
          {word.meaning_vi}
        </p>
        <p className="text-xs italic text-[#636E72] line-clamp-2 leading-relaxed h-8">
          "{word.example}"
        </p>
      </div>

      {word.image_url && (
        <div className="mt-4 aspect-video rounded-2xl overflow-hidden bg-[#F1F3F5] border border-[#E9ECEF]">
          <img 
            src={word.image_url} 
            alt={word.word} 
            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-500 scale-100 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
        </div>
      )}
    </motion.div>
  );
}

function Flashcard({ word, onExplain }: { word: VocabularyItem, onExplain: () => void }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className={`relative w-full h-full transition-all duration-700 preserve-3d cursor-pointer ${isFlipped ? 'rotate-y-180' : ''}`}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      {/* Front */}
      <div className="absolute inset-0 backface-hidden bg-white rounded-[40px] shadow-2xl border-2 border-[#F1F3F5] flex flex-col items-center justify-center p-12 text-center overflow-hidden">
        <div className="absolute top-10 right-10">
          <button 
            onClick={(e) => { e.stopPropagation(); speak(word.word); }}
            className="p-4 rounded-2xl bg-[#F8F9FA] text-[#0984E3] hover:bg-[#E1F5FE] transition-all"
          >
            <Volume2 className="w-6 h-6" />
          </button>
        </div>
        <div className="mb-8 p-6 bg-[#F8F9FA] rounded-3xl">
          <Book className="w-12 h-12 text-[#0984E3]" />
        </div>
        <h2 className="text-6xl font-black mb-4 tracking-tighter text-[#2D3436]">{word.word}</h2>
        <p className="text-2xl font-mono text-[#636E72] tracking-[0.2em]">{word.ipa}</p>
        <div className="mt-auto text-[10px] font-black text-[#B2BEC3] uppercase tracking-[0.3em] flex items-center gap-2">
           <div className="w-8 h-[1px] bg-[#E9ECEF]" />
           Click to Reveal
           <div className="w-8 h-[1px] bg-[#E9ECEF]" />
        </div>
      </div>

      {/* Back */}
      <div className="absolute inset-0 backface-hidden bg-[#0984E3] rounded-[40px] shadow-2xl flex flex-col items-center justify-center p-12 text-center text-white rotate-y-180">
        <div className="absolute top-10 right-10 flex gap-3">
          <button 
            onClick={(e) => { e.stopPropagation(); onExplain(); }}
            className="p-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white transition-all backdrop-blur-md"
          >
            <Sparkles className="w-6 h-6" />
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); speak(word.word); }}
            className="p-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white transition-all backdrop-blur-md"
          >
            <Volume2 className="w-6 h-6" />
          </button>
        </div>
        
        <div className="space-y-10">
          <div>
            <p className="text-[10px] font-black text-[#E1F5FE] uppercase tracking-widest mb-3 opacity-60">Vietnamese Meaning</p>
            <h3 className="text-5xl font-black tracking-tight">{word.meaning_vi}</h3>
          </div>
          <div className="max-w-md">
            <p className="text-[10px] font-black text-[#E1F5FE] uppercase tracking-widest mb-3 opacity-60">Example Usage</p>
            <p className="text-2xl font-medium leading-tight text-[#E1F5FE]/90">"{word.example}"</p>
          </div>
        </div>
        <div className="mt-16 w-32 h-1 bg-white/20 rounded-full" />
      </div>
    </div>
  );
}
