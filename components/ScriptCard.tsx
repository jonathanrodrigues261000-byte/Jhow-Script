
import React, { useState } from 'react';
import { ScriptItem } from '../types';

interface Props {
  item: ScriptItem;
  index: number;
}

export const ScriptCard: React.FC<Props> = ({ item, index }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(item.script);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 mb-6 hover:border-sky-500/50 transition-all group">
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className="text-sky-400 text-xs font-bold uppercase tracking-widest mb-1 block">Curiosidade #{index + 1}</span>
          <h3 className="text-xl font-bold text-white">{item.title}</h3>
        </div>
        <button 
          onClick={handleCopy}
          className={`px-3 py-1 rounded text-xs font-semibold transition-all ${copied ? 'bg-green-500 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}
        >
          {copied ? 'Copiado!' : 'Copiar Roteiro'}
        </button>
      </div>
      
      <div className="bg-slate-900/80 rounded-lg p-4 mono text-sm leading-relaxed text-slate-300 border-l-4 border-sky-500 whitespace-pre-wrap">
        {item.script}
      </div>
      
      <div className="mt-4 flex items-center text-slate-400 text-xs italic">
        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Tempo estimado de narração: {item.estimatedTime}
      </div>
    </div>
  );
};
