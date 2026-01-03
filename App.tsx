
import React, { useState, useCallback } from 'react';
import { generateDarkScript } from './services/geminiService';
import { ScriptGenerationResponse, LoadingState } from './types';
import { ScriptCard } from './components/ScriptCard';
import { SEODisplay } from './components/SEODisplay';

const App: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);
  const [result, setResult] = useState<ScriptGenerationResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoadingState(LoadingState.LOADING);
    setError(null);
    setResult(null);

    try {
      const data = await generateDarkScript(topic);
      setResult(data);
      setLoadingState(LoadingState.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setError('Ocorreu um erro ao gerar o roteiro. Tente novamente.');
      setLoadingState(LoadingState.ERROR);
    }
  };

  return (
    <div className="min-h-screen pb-20 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="pt-12 pb-8 text-center max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
          Gerador de Roteiros <span className="gradient-text">Canais Dark</span>
        </h1>
        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto">
          Crie roteiros viciantes de 1 minuto por curiosidade com SEO completo para explodir seu canal de curiosidades.
        </p>
      </header>

      {/* Search Section */}
      <main className="max-w-4xl mx-auto">
        <div className="bg-slate-800/40 backdrop-blur-md border border-slate-700/50 p-6 md:p-8 rounded-2xl shadow-2xl mb-12 sticky top-4 z-50">
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-grow">
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Ex: 10 mistérios do espaço ou Jogos mais jogados do Roblox"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all text-lg"
              />
            </div>
            <button
              type="submit"
              disabled={loadingState === LoadingState.LOADING}
              className="bg-sky-600 hover:bg-sky-500 disabled:bg-slate-700 text-white font-bold py-4 px-8 rounded-xl transition-all shadow-lg shadow-sky-900/20 whitespace-nowrap"
            >
              {loadingState === LoadingState.LOADING ? (
                <span className="flex items-center">
                  <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processando...
                </span>
              ) : 'Gerar Roteiros'}
            </button>
          </form>
        </div>

        {/* Loading / Error States */}
        {loadingState === LoadingState.LOADING && (
          <div className="text-center py-20 animate-pulse">
            <div className="text-6xl mb-4">🧠</div>
            <h2 className="text-2xl font-semibold text-slate-300">Nossa IA está roteirizando como um profissional...</h2>
            <p className="text-slate-500 mt-2">Criando ganchos, fatos curiosos e metadados de alta retenção.</p>
          </div>
        )}

        {error && (
          <div className="bg-red-900/30 border border-red-500/50 text-red-200 p-6 rounded-xl text-center mb-8">
            <p className="text-lg">{error}</p>
            <button onClick={handleSubmit} className="mt-4 text-sm underline hover:text-white">Tentar novamente</button>
          </div>
        )}

        {/* Results */}
        {result && (
          <div className="space-y-12 animate-in fade-in duration-700">
            {/* Voice Suggestion */}
            <div className="bg-gradient-to-r from-sky-900/40 to-indigo-900/40 border border-sky-500/30 p-6 rounded-2xl flex items-center justify-between">
              <div>
                <h3 className="text-sky-400 font-bold uppercase tracking-widest text-xs mb-1">Narração Sugerida</h3>
                <p className="text-2xl font-bold text-white">{result.voiceName}</p>
                <p className="text-slate-300 italic">{result.voiceStyle}</p>
              </div>
              <div className="h-16 w-16 bg-sky-500/20 rounded-full flex items-center justify-center text-3xl">
                🎙️
              </div>
            </div>

            {/* Scripts */}
            <div>
              <h2 className="text-3xl font-extrabold mb-6 flex items-center">
                <span className="bg-sky-500 h-8 w-2 rounded mr-4"></span>
                Roteiros de Alta Retenção
              </h2>
              {result.items.map((item, idx) => (
                <ScriptCard key={idx} item={item} index={idx} />
              ))}
            </div>

            {/* SEO Section */}
            <div className="border-t border-slate-700 pt-12">
              <SEODisplay seo={result.seo} />
            </div>
          </div>
        )}

        {!result && loadingState === LoadingState.IDLE && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 opacity-60">
            {[
              { icon: '🚀', title: 'Viralize mais rápido', desc: 'Ganchos otimizados para manter o espectador no vídeo.' },
              { icon: '🤖', title: 'IA Especializada', desc: 'Roteiros treinados no estilo dos maiores canais de curiosidades.' },
              { icon: '📊', title: 'SEO Completo', desc: 'Títulos e tags gerados para SEO e algoritmos de recomendação.' }
            ].map((feature, i) => (
              <div key={i} className="bg-slate-800/30 p-6 rounded-xl border border-slate-700/50 text-center">
                <div className="text-4xl mb-3">{feature.icon}</div>
                <h4 className="font-bold mb-2">{feature.title}</h4>
                <p className="text-sm text-slate-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        )}
      </main>

      <footer className="mt-20 text-center text-slate-600 text-sm">
        <p>&copy; 2024 Dark Script Master AI. Focado em resultados e retenção.</p>
      </footer>
    </div>
  );
};

export default App;
