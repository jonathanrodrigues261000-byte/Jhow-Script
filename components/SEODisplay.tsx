
import React, { useState } from 'react';
import { SEOMetadata } from '../types';

interface Props {
  seo: SEOMetadata;
}

export const SEODisplay: React.FC<Props> = ({ seo }) => {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const copyToClipboard = (text: string, section: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(section);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  return (
    <div className="mt-8 space-y-8">
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold flex items-center">
            <span className="bg-sky-500 p-1 rounded mr-2">🔥</span>
            Títulos Magnéticos (CTR Alto)
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {seo.titles.map((title, idx) => (
            <div 
              key={idx} 
              className="bg-slate-800 border border-slate-700 p-3 rounded-lg text-sm flex justify-between items-center group cursor-pointer hover:bg-slate-700"
              onClick={() => copyToClipboard(title, `title-${idx}`)}
            >
              <span className="text-slate-200">#{idx + 1} {title}</span>
              <span className="text-[10px] text-sky-400 opacity-0 group-hover:opacity-100 transition-opacity">
                {copiedSection === `title-${idx}` ? 'Copiado!' : 'Clique p/ copiar'}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold flex items-center">
            <span className="bg-purple-500 p-1 rounded mr-2">📝</span>
            Descrição Estratégica
          </h2>
          <button 
            onClick={() => copyToClipboard(seo.description, 'desc')}
            className="text-xs text-sky-400 hover:underline"
          >
            {copiedSection === 'desc' ? 'Copiado!' : 'Copiar tudo'}
          </button>
        </div>
        <div className="bg-slate-800 border border-slate-700 p-4 rounded-lg text-sm leading-relaxed italic text-slate-300">
          {seo.description}
          <div className="mt-2 text-[10px] text-slate-500">Contagem: {seo.description.split(' ').length} palavras</div>
        </div>
      </section>

      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold flex items-center">
            <span className="bg-emerald-500 p-1 rounded mr-2">🏷️</span>
            Tags (Palavras-Chave)
          </h2>
          <button 
            onClick={() => copyToClipboard(seo.tags.join(', '), 'tags')}
            className="text-xs text-sky-400 hover:underline"
          >
            {copiedSection === 'tags' ? 'Copiado!' : 'Copiar tags'}
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {seo.tags.map((tag, idx) => (
            <span key={idx} className="bg-slate-700 text-slate-300 px-2 py-1 rounded text-xs border border-slate-600">
              {tag}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
};
