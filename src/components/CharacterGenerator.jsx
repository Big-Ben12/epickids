import React, { useState, useCallback } from 'react';
import { generateCharacterIdeas } from '../services/geminiService.js';
import { SparklesIcon, ArrowPathIcon } from './icons.jsx';

const CharacterGenerator = () => {
  const [theme, setTheme] = useState('');
  const [ideas, setIdeas] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerate = useCallback(async () => {
    if (!theme.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setIdeas([]);

    try {
      const generatedIdeas = await generateCharacterIdeas(theme);
      setIdeas(generatedIdeas);
    } catch (err) {
      setError('Failed to generate ideas. Please try again later.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [theme, isLoading]);
  
  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      handleGenerate();
    }
  };

  return (
    <section id="generator" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <SparklesIcon className="w-16 h-16 mx-auto text-yellow-400" />
        <h2 className="font-bangers text-5xl md:text-6xl text-white tracking-wider mt-4">Character Idea Generator</h2>
        <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">Stuck on a theme? Let our AI help you find the perfect character for your event!</p>
        
        <div className="mt-10 max-w-2xl mx-auto flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="e.g., 'Magical Forest Adventure' or 'Space Heroes Party'"
            className="w-full px-5 py-4 bg-gray-800 border-2 border-gray-700 rounded-full text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-300"
            disabled={isLoading}
          />
          <button
            onClick={handleGenerate}
            disabled={isLoading || !theme.trim()}
            className="flex items-center justify-center bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-4 px-8 rounded-full text-lg uppercase tracking-wider transition-all duration-300 shadow-lg shadow-blue-500/50 disabled:shadow-none transform hover:scale-105"
          >
            {isLoading ? (
              <>
                <ArrowPathIcon className="animate-spin h-6 w-6 mr-3" />
                Generating...
              </>
            ) : (
              'Get Ideas'
            )}
          </button>
        </div>
        
        {error && <p className="mt-6 text-red-400">{error}</p>}
        
        {ideas.length > 0 && (
          <div className="mt-10 text-left max-w-2xl mx-auto bg-gray-800 p-6 rounded-xl">
            <h3 className="text-2xl font-bold text-white mb-4">Here are some epic ideas:</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
              {ideas.map((idea, index) => (
                <li key={index} className="flex items-center text-lg text-gray-300">
                  <SparklesIcon className="h-5 w-5 mr-3 text-yellow-400 flex-shrink-0" />
                  {idea}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};

export default CharacterGenerator;