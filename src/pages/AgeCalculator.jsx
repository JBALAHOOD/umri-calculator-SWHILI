
import React, { useState, useEffect } from 'react';

const AgeCalculator = () => {
  const [birthDate, setBirthDate] = useState('');
  const [ageResult, setAgeResult] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [showResults, setShowResults] = useState(false);

  // SEO and Meta tags
  useEffect(() => {
    document.title = '🕒 Kikokotoo cha Umri - Hesabu Umri Wako';
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Weka tarehe yako ya kuzaliwa ili kuhesabu umri wako kwa miaka, miezi, na siku. Kikokotoo cha umri cha kisasa na cha haraka.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Weka tarehe yako ya kuzaliwa ili kuhesabu umri wako kwa miaka, miezi, na siku. Kikokotoo cha umri cha kisasa na cha haraka.';
      document.getElementsByTagName('head')[0].appendChild(meta);
    }

    // Add keywords meta tag
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      const keywords = document.createElement('meta');
      keywords.name = 'keywords';
      keywords.content = 'kikokotoo cha umri, hesabu umri, age calculator, umri calculator, tarehe ya kuzaliwa';
      document.getElementsByTagName('head')[0].appendChild(keywords);
    }
  }, []);

  const calculateAge = () => {
    if (!birthDate) return;
    
    setIsCalculating(true);
    setShowResults(false);
    
    setTimeout(() => {
      const birth = new Date(birthDate);
      const today = new Date();
      
      let years = today.getFullYear() - birth.getFullYear();
      let months = today.getMonth() - birth.getMonth();
      let days = today.getDate() - birth.getDate();
      
      if (days < 0) {
        months--;
        const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += prevMonth.getDate();
      }
      
      if (months < 0) {
        years--;
        months += 12;
      }
      
      // Calculate next birthday
      const nextBirthday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
      if (nextBirthday < today) {
        nextBirthday.setFullYear(today.getFullYear() + 1);
      }
      const daysToNextBirthday = Math.ceil((nextBirthday - today) / (1000 * 60 * 60 * 24));
      
      setAgeResult({
        years,
        months, 
        days,
        daysToNextBirthday
      });
      setIsCalculating(false);
      setTimeout(() => setShowResults(true), 100);
    }, 800);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`min-h-screen transition-all duration-500 ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-900 via-purple-900 to-gray-800' 
        : 'bg-gradient-to-br from-blue-400 via-purple-500 to-purple-600'
    } py-12 px-4`}>
      {/* Dark Mode Toggle */}
      <div className="fixed top-4 right-4 z-10">
        <button
          onClick={toggleDarkMode}
          className={`p-3 rounded-full transition-all duration-300 ${
            darkMode 
              ? 'bg-yellow-400 text-gray-900 hover:bg-yellow-300' 
              : 'bg-gray-800 text-yellow-400 hover:bg-gray-700'
          } shadow-lg`}
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>

      <div className="max-w-md mx-auto">
        {/* Main Card */}
        <div className={`backdrop-blur-sm rounded-2xl shadow-2xl p-8 transition-all duration-500 ${
          darkMode 
            ? 'bg-gray-800/80 border border-gray-700' 
            : 'bg-white/90 border border-white/20'
        }`}>
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className={`text-3xl font-bold mb-2 transition-colors duration-300 ${
              darkMode ? 'text-white' : 'text-gray-800'
            }`}>
              🕒 Kikokotoo cha Umri
            </h1>
            <p className={`text-sm transition-colors duration-300 ${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Weka tarehe yako ya kuzaliwa ili kuhesabu umri wako kwa miaka, miezi, na siku
            </p>
          </div>
          
          <div className="space-y-6">
            {/* Date Input */}
            <div>
              <label className={`block text-sm font-medium mb-3 transition-colors duration-300 ${
                darkMode ? 'text-gray-200' : 'text-gray-700'
              }`}>
                📅 Tarehe ya Kuzaliwa
              </label>
              <input
                type="date"
                id="birthDate"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 ${
                  darkMode 
                    ? 'bg-gray-700 border-gray-600 text-white focus:border-purple-400 focus:ring-purple-400/20' 
                    : 'bg-white border-gray-200 text-gray-800 focus:border-blue-400 focus:ring-blue-400/20'
                } shadow-sm`}
              />
            </div>
            
            {/* Calculate Button */}
            <button
              onClick={calculateAge}
              disabled={!birthDate || isCalculating}
              className={`w-full py-4 px-6 rounded-xl font-semibold text-white transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none ${
                darkMode
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg hover:shadow-purple-500/25'
                  : 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg hover:shadow-blue-500/25'
              }`}
            >
              {isCalculating ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Inahesabu...</span>
                </div>
              ) : (
                '🔘 Hesabu Umri'
              )}
            </button>
          </div>
          
          {/* Results */}
          {ageResult && (
            <div className={`mt-8 transition-all duration-700 transform ${
              showResults ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}>
              <div className="grid grid-cols-2 gap-4">
                {/* Years Card */}
                <div className={`p-4 rounded-xl transition-all duration-300 ${
                  darkMode 
                    ? 'bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30' 
                    : 'bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200'
                } shadow-lg hover:shadow-xl transform hover:scale-105`}>
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">👤</span>
                    <div>
                      <p className={`text-sm font-medium ${
                        darkMode ? 'text-gray-300' : 'text-gray-600'
                      }`}>Miaka</p>
                      <p className={`text-2xl font-bold ${
                        darkMode ? 'text-white' : 'text-gray-800'
                      }`}>{ageResult.years}</p>
                    </div>
                  </div>
                </div>

                {/* Months Card */}
                <div className={`p-4 rounded-xl transition-all duration-300 ${
                  darkMode 
                    ? 'bg-gradient-to-r from-green-600/20 to-blue-600/20 border border-green-500/30' 
                    : 'bg-gradient-to-r from-green-50 to-blue-50 border border-green-200'
                } shadow-lg hover:shadow-xl transform hover:scale-105`}>
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">📆</span>
                    <div>
                      <p className={`text-sm font-medium ${
                        darkMode ? 'text-gray-300' : 'text-gray-600'
                      }`}>Miezi</p>
                      <p className={`text-2xl font-bold ${
                        darkMode ? 'text-white' : 'text-gray-800'
                      }`}>{ageResult.months}</p>
                    </div>
                  </div>
                </div>

                {/* Days Card */}
                <div className={`p-4 rounded-xl transition-all duration-300 ${
                  darkMode 
                    ? 'bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30' 
                    : 'bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200'
                } shadow-lg hover:shadow-xl transform hover:scale-105`}>
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">🗓️</span>
                    <div>
                      <p className={`text-sm font-medium ${
                        darkMode ? 'text-gray-300' : 'text-gray-600'
                      }`}>Siku</p>
                      <p className={`text-2xl font-bold ${
                        darkMode ? 'text-white' : 'text-gray-800'
                      }`}>{ageResult.days}</p>
                    </div>
                  </div>
                </div>

                {/* Days to Next Birthday Card */}
                <div className={`p-4 rounded-xl transition-all duration-300 ${
                  darkMode 
                    ? 'bg-gradient-to-r from-yellow-600/20 to-orange-600/20 border border-yellow-500/30' 
                    : 'bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200'
                } shadow-lg hover:shadow-xl transform hover:scale-105`}>
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">🎂</span>
                    <div>
                      <p className={`text-xs font-medium ${
                        darkMode ? 'text-gray-300' : 'text-gray-600'
                      }`}>Siku hadi siku ya kuzaliwa</p>
                      <p className={`text-2xl font-bold ${
                        darkMode ? 'text-white' : 'text-gray-800'
                      }`}>{ageResult.daysToNextBirthday}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* SEO Article Section */}
        <article className="mt-16 max-w-4xl mx-auto">
          <div className={`rounded-2xl p-8 ${darkMode ? 'bg-gray-800/50' : 'bg-white/80'} backdrop-blur-sm shadow-xl border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <header className="mb-8">
              <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                📚 Kuelewa Uhesabuji wa Umri
              </h2>
              <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'} leading-relaxed`}>
                Kikokotoo hiki cha umri ni chombo cha kisasa kinachokusaidia kuhesabu umri wako kwa usahihi mkuu. 
                Hapa chini ni maelezo ya kina kuhusu jinsi unavyoweza kutumia kikokotoo hiki na umuhimu wa kujua umri wako.
              </p>
            </header>

            <section className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                  🎯 <span>Jinsi ya Kutumia Kikokotoo</span>
                </h3>
                <div className={`p-6 rounded-xl ${darkMode ? 'bg-gray-700/50' : 'bg-blue-50'} border-l-4 border-blue-500`}>
                  <ol className={`list-decimal list-inside space-y-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    <li><strong>Chagua Tarehe:</strong> Bonyeza kwenye uwanda wa tarehe na uchague siku yako ya kuzaliwa</li>
                    <li><strong>Bonyeza Kitufe:</strong> Finya kitufe cha "Hesabu Umri Wangu" ili kuanza mahesabu</li>
                    <li><strong>Angalia Matokeo:</strong> Utaona umri wako kwa miaka, miezi, na siku</li>
                    <li><strong>Tumia Dark Mode:</strong> Unaweza kubadilisha hali ya usiku kwa kubonyeza kitufe cha juu</li>
                  </ol>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                  🧮 <span>Jinsi Mahesabu Yanavyofanywa</span>
                </h3>
                <div className={`p-6 rounded-xl ${darkMode ? 'bg-gray-700/50' : 'bg-green-50'} border-l-4 border-green-500`}>
                  <p className={`mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Kikokotoo hiki kinatumia algorithm ya kisasa ya kuhesabu umri kwa kuzingatia:
                  </p>
                  <ul className={`list-disc list-inside space-y-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    <li><strong>Miaka:</strong> Tofauti kati ya mwaka wa sasa na mwaka wa kuzaliwa</li>
                    <li><strong>Miezi:</strong> Hesabu ya miezi kutoka siku ya kuzaliwa</li>
                    <li><strong>Siku:</strong> Idadi halisi ya siku ulizozishi duniani</li>
                    <li><strong>Siku za Kuzaliwa:</strong> Siku zilizobaki hadi siku yako ijayo ya kuzaliwa</li>
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                  💡 <span>Umuhimu wa Kujua Umri Wako</span>
                </h3>
                <div className={`grid md:grid-cols-2 gap-6`}>
                  <div className={`p-6 rounded-xl ${darkMode ? 'bg-gray-700/50' : 'bg-purple-50'} border-l-4 border-purple-500`}>
                    <h4 className="font-semibold mb-3 text-purple-600 dark:text-purple-400">🏥 Afya na Matibabu</h4>
                    <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      Umri ni kipimo muhimu katika matibabu, kutoa dawa, na kufuata maendeleo ya afya.
                    </p>
                  </div>
                  <div className={`p-6 rounded-xl ${darkMode ? 'bg-gray-700/50' : 'bg-orange-50'} border-l-4 border-orange-500`}>
                    <h4 className="font-semibold mb-3 text-orange-600 dark:text-orange-400">📋 Hati za Kisheria</h4>
                    <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      Umri unahitajika katika kujaza fomu, kupata hati, na shughuli za kisheria.
                    </p>
                  </div>
                  <div className={`p-6 rounded-xl ${darkMode ? 'bg-gray-700/50' : 'bg-blue-50'} border-l-4 border-blue-500`}>
                    <h4 className="font-semibold mb-3 text-blue-600 dark:text-blue-400">🎓 Elimu na Kazi</h4>
                    <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      Umri ni sharti muhimu katika kujiandikisha shuleni, chuo, au kuomba kazi.
                    </p>
                  </div>
                  <div className={`p-6 rounded-xl ${darkMode ? 'bg-gray-700/50' : 'bg-red-50'} border-l-4 border-red-500`}>
                    <h4 className="font-semibold mb-3 text-red-600 dark:text-red-400">🎉 Sherehe na Matukio</h4>
                    <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      Kujua umri wako kunasaidia kupanga sherehe za siku ya kuzaliwa na matukio mengine.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                  🔒 <span>Usalama wa Data</span>
                </h3>
                <div className={`p-6 rounded-xl ${darkMode ? 'bg-gray-700/50' : 'bg-yellow-50'} border-l-4 border-yellow-500`}>
                  <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    <strong>Tunajali usalama wako!</strong> Kikokotoo hiki kinafanya mahesabu yote kwenye kivinjari chako tu. 
                    Hakuna data yoyote inayotumwa kwenye seva zetu. Tarehe yako ya kuzaliwa inabaki kuwa siri yako.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                  ❓ <span>Maswali Yanayoulizwa Mara kwa Mara</span>
                </h3>
                <div className="space-y-4">
                  <details className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'} cursor-pointer`}>
                    <summary className="font-semibold mb-2">Je, kikokotoo hiki ni cha bure?</summary>
                    <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      Ndio! Kikokotoo hiki ni cha bure kabisa na hakuna malipo yoyote yanayohitajika.
                    </p>
                  </details>
                  <details className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'} cursor-pointer`}>
                    <summary className="font-semibold mb-2">Je, ninaweza kutumia kikokotoo hiki kwenye simu yangu?</summary>
                    <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      Ndio! Kikokotoo hiki kimejengwa kwa njia ya responsive na kinafanya kazi vizuri kwenye simu, kompyuta kibao, na kompyuta za mezani.
                    </p>
                  </details>
                  <details className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'} cursor-pointer`}>
                    <summary className="font-semibold mb-2">Je, mahesabu ni ya usahihi?</summary>
                    <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      Ndio! Tunatumia algorithm za kisasa za JavaScript zinazozingatia mwaka wa kuruka na siku za kila mwezi.
                    </p>
                  </details>
                </div>
              </div>
            </section>
          </div>
        </article>

        {/* Footer with backlinks */}
        <footer className="mt-16 text-center text-sm opacity-75">
          <div className="flex flex-wrap justify-center gap-4 mb-4">
            <a href="https://base44.com" className="hover:text-blue-400 transition-colors">
              Base44 - Web Development
            </a>
            <span>•</span>
            <a href="https://github.com" className="hover:text-blue-400 transition-colors">
              GitHub
            </a>
            <span>•</span>
            <a href="https://tailwindcss.com" className="hover:text-blue-400 transition-colors">
              Tailwind CSS
            </a>
          </div>
          <p>© 2024 Kikokotoo cha Umri. Haki zote zimehifadhiwa.</p>
        </footer>
      </div>
    </div>
  );
};

export default AgeCalculator;
