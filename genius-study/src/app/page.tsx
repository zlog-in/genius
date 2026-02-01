'use client';

import { useState } from 'react';
import { actInfo, sections, definitions, quizQuestions } from '@/lib/content';
import { fullTranslation } from '@/lib/fullTranslation';

type Language = 'en' | 'cn';
type View = 'home' | 'glossary' | 'quiz' | 'section';

export default function Home() {
  const [lang, setLang] = useState<Language>('cn');
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const t = {
    siteTitle: lang === 'en' ? 'GENIUS Act' : 'GENIUS法案',
    siteSubtitle: lang === 'en' ? 'Learning Platform' : '学习平台',
    home: lang === 'en' ? 'Home' : '首页',
    glossary: lang === 'en' ? 'Glossary' : '术语表',
    quiz: lang === 'en' ? 'Quiz' : '测验',
    search: lang === 'en' ? 'Search' : '搜索',
    sections: lang === 'en' ? 'Sections' : '章节',
    sectionsCount: lang === 'en' ? '20 Sections' : '20 章节',
    definitionsCount: lang === 'en' ? '33 Definitions' : '33 定义',
    issuerTypes: lang === 'en' ? '3 Issuer Types' : '3 发行人类型',
    effectiveYear: lang === 'en' ? '2025 Enacted' : '2025 生效',
    exploreGlossary: lang === 'en' ? 'Explore Glossary' : '浏览术语表',
    glossaryDesc: lang === 'en' ? 'Learn key terms and definitions' : '学习关键术语和定义',
    takeQuiz: lang === 'en' ? 'Take Quiz' : '开始测验',
    quizDesc: lang === 'en' ? 'Test your knowledge' : '测试您的知识',
    searchContent: lang === 'en' ? 'Search Content' : '搜索内容',
    searchDesc: lang === 'en' ? 'Find specific information' : '查找特定信息',
    browseSections: lang === 'en' ? 'Browse Sections' : '浏览章节',
    timeline: lang === 'en' ? 'Key Timeline' : '关键时间线',
    aboutAct: lang === 'en' ? 'About the GENIUS Act' : '关于GENIUS法案',
    viewSection: lang === 'en' ? 'View Section' : '查看章节',
    backToHome: lang === 'en' ? 'Back to Home' : '返回首页',
    question: lang === 'en' ? 'Question' : '问题',
    score: lang === 'en' ? 'Score' : '得分',
    correct: lang === 'en' ? 'Correct!' : '正确！',
    incorrect: lang === 'en' ? 'Incorrect' : '错误',
    yourScore: lang === 'en' ? 'Your Score' : '您的得分',
    tryAgain: lang === 'en' ? 'Try Again' : '再试一次',
    perfect: lang === 'en' ? 'Perfect!' : '满分！',
    goodJob: lang === 'en' ? 'Good job!' : '做得好！',
    keepStudying: lang === 'en' ? 'Keep studying!' : '继续学习！',
    section: lang === 'en' ? 'Section' : '第',
    sectionSuffix: lang === 'en' ? '' : '条',
    keyPoints: lang === 'en' ? 'Key Points' : '关键要点',
    searchPlaceholder: lang === 'en' ? 'Search sections, definitions...' : '搜索章节、定义...',
    noResults: lang === 'en' ? 'No results found' : '未找到结果',
  };

  const handleAnswer = (index: number) => {
    setSelectedAnswer(index);
    if (index === quizQuestions[currentQuestion].correct) {
      setScore(score + 1);
    }
    setTimeout(() => {
      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
  };

  const timelineEvents = [
    { date: '2025.07.18', emoji: '📜', label: lang === 'en' ? 'Enacted' : '法案颁布', desc: lang === 'en' ? 'Public Law 119-27 signed' : '公法119-27签署' },
    { date: '2026.01', emoji: '📋', label: lang === 'en' ? 'Regulations Due' : '规章制定截止', desc: lang === 'en' ? '1 year after enactment' : '颁布后1年' },
    { date: '2027.01', emoji: '⚡', label: lang === 'en' ? 'Effective Date' : '生效日期', desc: lang === 'en' ? '18 months after enactment' : '颁布后18个月' },
    { date: '2028.07', emoji: '🚫', label: lang === 'en' ? 'Prohibition Begins' : '禁令开始', desc: lang === 'en' ? '3 years after enactment' : '颁布后3年' },
  ];

  const filteredSections = searchQuery
    ? sections.filter(s =>
        s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.titleCn.includes(searchQuery) ||
        s.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.summaryCn.includes(searchQuery)
      )
    : sections;

  const filteredDefinitions = searchQuery
    ? definitions.filter(d =>
        d.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.termCn.includes(searchQuery) ||
        d.definition.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.definitionCn.includes(searchQuery)
      )
    : definitions;

  const bgClass = darkMode ? 'bg-gray-900' : 'bg-gray-50';
  const textClass = darkMode ? 'text-white' : 'text-gray-900';
  const cardClass = darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200';
  const sidebarClass = darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200';

  return (
    <div className={`min-h-screen ${bgClass} ${textClass} transition-colors duration-300`}>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-blue-600 text-white shadow-lg"
      >
        {sidebarOpen ? '✕' : '☰'}
      </button>

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full w-72 ${sidebarClass} border-r z-40 transform transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 overflow-y-auto`}>
        {/* Sidebar Header */}
        <div className="p-6 border-b border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl">🏛️</span>
            <div>
              <h1 className="text-xl font-bold">{t.siteTitle}</h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{t.siteSubtitle}</p>
            </div>
          </div>

          {/* Toggle Buttons */}
          <div className="flex gap-2">
            <button
              onClick={() => setLang(lang === 'en' ? 'cn' : 'en')}
              className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'}`}
            >
              {lang === 'en' ? '中文' : 'EN'}
            </button>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`px-3 py-2 rounded-lg text-sm transition-colors ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'}`}
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4">
          <div className="space-y-1">
            {[
              { id: 'home', icon: '🏠', label: t.home },
              { id: 'glossary', icon: '📖', label: t.glossary },
              { id: 'quiz', icon: '🎮', label: t.quiz },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => { setCurrentView(item.id as View); setSidebarOpen(false); setSelectedSection(null); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left ${
                  currentView === item.id && !selectedSection
                    ? 'bg-blue-600 text-white'
                    : darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
                }`}
              >
                <span>{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </div>

          {/* Sections List */}
          <div className="mt-6">
            <h3 className={`px-4 py-2 text-sm font-semibold ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              {t.sections}
            </h3>
            <div className="space-y-1 max-h-[calc(100vh-400px)] overflow-y-auto">
              {sections.map(section => (
                <button
                  key={section.id}
                  onClick={() => { setSelectedSection(section.id); setCurrentView('section'); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-left text-sm ${
                    selectedSection === section.id
                      ? 'bg-blue-600 text-white'
                      : darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
                  }`}
                >
                  <span>{section.emoji}</span>
                  <span className="truncate">{t.section}{section.number}{t.sectionSuffix}</span>
                </button>
              ))}
            </div>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="md:ml-72 min-h-screen">
        <div className="max-w-5xl mx-auto p-6 md:p-8">

          {/* Home View */}
          {currentView === 'home' && !selectedSection && (
            <>
              {/* Stats Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                  { value: '20', label: lang === 'en' ? 'Sections' : '章节', icon: '📚' },
                  { value: '33', label: lang === 'en' ? 'Definitions' : '定义', icon: '📖' },
                  { value: '3', label: lang === 'en' ? 'Issuer Types' : '发行人类型', icon: '🏦' },
                  { value: '2025', label: lang === 'en' ? 'Enacted' : '生效年', icon: '📅' },
                ].map((stat, i) => (
                  <div key={i} className={`${cardClass} border rounded-xl p-4 text-center`}>
                    <div className="text-2xl mb-1">{stat.icon}</div>
                    <div className="text-2xl font-bold text-blue-500">{stat.value}</div>
                    <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Feature Cards */}
              <div className="grid md:grid-cols-3 gap-4 mb-8">
                <button
                  onClick={() => setCurrentView('glossary')}
                  className={`${cardClass} border rounded-xl p-6 text-left hover:border-blue-500 transition-colors group`}
                >
                  <div className="text-3xl mb-3">📖</div>
                  <h3 className="text-lg font-bold mb-2">{t.exploreGlossary}</h3>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{t.glossaryDesc}</p>
                  <span className="text-blue-500 text-sm mt-3 inline-block group-hover:translate-x-1 transition-transform">→</span>
                </button>

                <button
                  onClick={() => setCurrentView('quiz')}
                  className={`${cardClass} border rounded-xl p-6 text-left hover:border-green-500 transition-colors group`}
                >
                  <div className="text-3xl mb-3">🎮</div>
                  <h3 className="text-lg font-bold mb-2">{t.takeQuiz}</h3>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{t.quizDesc}</p>
                  <span className="text-green-500 text-sm mt-3 inline-block group-hover:translate-x-1 transition-transform">→</span>
                </button>

                <div className={`${cardClass} border rounded-xl p-6`}>
                  <div className="text-3xl mb-3">🔍</div>
                  <h3 className="text-lg font-bold mb-2">{t.searchContent}</h3>
                  <input
                    type="text"
                    placeholder={t.searchPlaceholder}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={`w-full px-3 py-2 rounded-lg border text-sm ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-300'}`}
                  />
                </div>
              </div>

              {/* Sections Browser */}
              <div className="mb-8">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  📚 {t.browseSections}
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {filteredSections.map(section => (
                    <button
                      key={section.id}
                      onClick={() => { setSelectedSection(section.id); setCurrentView('section'); }}
                      className={`${cardClass} border rounded-xl p-4 text-left hover:border-blue-500 transition-all group`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-2xl">{section.emoji}</span>
                        <div className="flex-1 min-w-0">
                          <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'} mb-1`}>
                            {t.section} {section.number}{t.sectionSuffix}
                          </div>
                          <h3 className="font-semibold mb-1 truncate">
                            {lang === 'en' ? section.title : section.titleCn}
                          </h3>
                          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} line-clamp-2`}>
                            {lang === 'en' ? section.summary : section.summaryCn}
                          </p>
                        </div>
                        <span className="text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Timeline */}
              <div className="mb-8">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  📅 {t.timeline}
                </h2>
                <div className="grid md:grid-cols-4 gap-4">
                  {timelineEvents.map((event, i) => (
                    <div key={i} className={`${cardClass} border rounded-xl p-4`}>
                      <div className="text-2xl mb-2">{event.emoji}</div>
                      <div className="text-blue-500 font-bold mb-1">{event.date}</div>
                      <div className="font-semibold text-sm mb-1">{event.label}</div>
                      <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{event.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* About Box */}
              <div className={`${cardClass} border rounded-xl p-6`}>
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  🏛️ {t.aboutAct}
                </h2>
                <div className="space-y-3">
                  <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                    <strong>{lang === 'en' ? 'Full Name:' : '全称：'}</strong> {lang === 'en' ? actInfo.fullName : actInfo.fullNameCn}
                  </p>
                  <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                    <strong>{lang === 'en' ? 'Public Law:' : '公法：'}</strong> {lang === 'en' ? actInfo.publicLaw : actInfo.publicLawCn}
                  </p>
                  <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                    <strong>{lang === 'en' ? 'Purpose:' : '目的：'}</strong> {lang === 'en' ? actInfo.purpose : actInfo.purposeCn}
                  </p>
                  <a
                    href="https://www.congress.gov/bill/119th-congress/senate-bill/1582"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-blue-500 hover:underline mt-2"
                  >
                    {lang === 'en' ? 'View on Congress.gov' : '在Congress.gov上查看'} ↗
                  </a>
                </div>
              </div>
            </>
          )}

          {/* Glossary View */}
          {currentView === 'glossary' && !selectedSection && (
            <>
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold flex items-center gap-2">
                  📖 {t.glossary}
                </h1>
                <button
                  onClick={() => setCurrentView('home')}
                  className="text-blue-500 hover:underline text-sm"
                >
                  ← {t.backToHome}
                </button>
              </div>

              <input
                type="text"
                placeholder={t.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}
              />

              <div className="grid md:grid-cols-2 gap-4">
                {filteredDefinitions.map((def, i) => (
                  <div key={i} className={`${cardClass} border rounded-xl p-4`}>
                    <h3 className="font-bold text-blue-500 mb-2">
                      {lang === 'en' ? def.term : def.termCn}
                    </h3>
                    <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      {lang === 'en' ? def.definition : def.definitionCn}
                    </p>
                  </div>
                ))}
              </div>

              {filteredDefinitions.length === 0 && (
                <div className="text-center py-12">
                  <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>{t.noResults}</p>
                </div>
              )}
            </>
          )}

          {/* Quiz View */}
          {currentView === 'quiz' && !selectedSection && (
            <>
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold flex items-center gap-2">
                  🎮 {t.quiz}
                </h1>
                <button
                  onClick={() => { setCurrentView('home'); resetQuiz(); }}
                  className="text-blue-500 hover:underline text-sm"
                >
                  ← {t.backToHome}
                </button>
              </div>

              {showResult ? (
                <div className={`${cardClass} border rounded-xl p-8 text-center max-w-lg mx-auto`}>
                  <div className="text-6xl mb-4">🏆</div>
                  <h2 className="text-2xl font-bold mb-4">{t.yourScore}</h2>
                  <div className="text-5xl font-bold text-blue-500 mb-4">
                    {score} / {quizQuestions.length}
                  </div>
                  <p className={`text-lg mb-6 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {score === quizQuestions.length ? `🎉 ${t.perfect}` : score >= quizQuestions.length / 2 ? `👍 ${t.goodJob}` : `📚 ${t.keepStudying}`}
                  </p>
                  <button
                    onClick={resetQuiz}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    {t.tryAgain}
                  </button>
                </div>
              ) : (
                <div className={`${cardClass} border rounded-xl p-6 max-w-2xl mx-auto`}>
                  <div className="flex justify-between items-center mb-4">
                    <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                      {t.question} {currentQuestion + 1} / {quizQuestions.length}
                    </span>
                    <span className="text-blue-500 font-medium">
                      {t.score}: {score}
                    </span>
                  </div>

                  <div className={`w-full rounded-full h-2 mb-6 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                    <div
                      className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
                    />
                  </div>

                  <h3 className="text-xl font-bold mb-6">
                    {lang === 'en' ? quizQuestions[currentQuestion].question : quizQuestions[currentQuestion].questionCn}
                  </h3>

                  <div className="space-y-3">
                    {(lang === 'en' ? quizQuestions[currentQuestion].options : quizQuestions[currentQuestion].optionsCn).map((option, i) => (
                      <button
                        key={i}
                        onClick={() => selectedAnswer === null && handleAnswer(i)}
                        disabled={selectedAnswer !== null}
                        className={`w-full p-4 rounded-xl text-left transition-all border ${
                          selectedAnswer === null
                            ? `${cardClass} hover:border-blue-500`
                            : selectedAnswer === i
                              ? i === quizQuestions[currentQuestion].correct
                                ? 'bg-green-500/20 border-green-500'
                                : 'bg-red-500/20 border-red-500'
                              : i === quizQuestions[currentQuestion].correct
                                ? 'bg-green-500/20 border-green-500'
                                : `${cardClass} opacity-50`
                        }`}
                      >
                        <span className="font-medium mr-2">{String.fromCharCode(65 + i)}.</span>
                        {option}
                      </button>
                    ))}
                  </div>

                  {selectedAnswer !== null && (
                    <div className={`mt-4 p-3 rounded-lg ${
                      selectedAnswer === quizQuestions[currentQuestion].correct
                        ? 'bg-green-500/20 text-green-500'
                        : 'bg-red-500/20 text-red-500'
                    }`}>
                      {selectedAnswer === quizQuestions[currentQuestion].correct ? `✅ ${t.correct}` : `❌ ${t.incorrect}`}
                    </div>
                  )}
                </div>
              )}
            </>
          )}

          {/* Section Detail View */}
          {selectedSection && (
            <>
              {(() => {
                const section = sections.find(s => s.id === selectedSection);
                if (!section) return null;

                // Get full translation data
                const sectionKey = `section${section.number}` as keyof typeof fullTranslation;
                const fullSectionRaw = fullTranslation[sectionKey];
                const fullSection = fullSectionRaw as {
                  number: string;
                  title: { en: string; cn: string };
                  uscode?: string;
                  content?: { en: string; cn: string };
                  subsections?: Record<string, { title: { en: string; cn: string }; content: { en: string; cn: string } }>;
                  intro?: { en: string; cn: string };
                  definitions?: Array<{ number: string; term: { en: string; cn: string }; definition: { en: string; cn: string } }>;
                  summary?: { en: string; cn: string };
                } | undefined;
                const hasSubsections = fullSection && 'subsections' in fullSection && fullSection.subsections;
                const hasContent = fullSection && 'content' in fullSection && fullSection.content;
                const hasDefinitions = fullSection && 'definitions' in fullSection && fullSection.definitions;

                return (
                  <>
                    <div className="flex items-center justify-between mb-6">
                      <button
                        onClick={() => { setSelectedSection(null); setCurrentView('home'); }}
                        className="text-blue-500 hover:underline text-sm"
                      >
                        ← {t.backToHome}
                      </button>
                      <a
                        href={fullTranslation.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-500 hover:underline text-sm flex items-center gap-1"
                      >
                        📄 {lang === 'en' ? 'View Original PDF' : '查看原文 PDF'} ↗
                      </a>
                    </div>

                    <div className={`${cardClass} border rounded-xl p-6 mb-6`}>
                      <div className="flex items-center gap-4 mb-4">
                        <span className="text-4xl">{section.emoji}</span>
                        <div>
                          <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            {t.section} {section.number}{t.sectionSuffix}
                            {fullSection && 'uscode' in fullSection && fullSection.uscode && (
                              <span className="ml-2 text-blue-500">({fullSection.uscode})</span>
                            )}
                          </div>
                          <h1 className="text-2xl font-bold">
                            {fullSection && fullSection.title ? (lang === 'en' ? fullSection.title.en : fullSection.title.cn) : (lang === 'en' ? section.title : section.titleCn)}
                          </h1>
                        </div>
                      </div>

                      {/* Full Content Rendering */}
                      {hasContent && fullSection.content ? (
                        // Section 1 style - simple content
                        <div className={`whitespace-pre-wrap text-sm leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                          {lang === 'en' ? fullSection.content.en : fullSection.content.cn}
                        </div>
                      ) : hasDefinitions && fullSection.definitions ? (
                        // Section 2 style - definitions list
                        <div className="space-y-4">
                          {fullSection.intro && (
                            <p className={`mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                              {lang === 'en' ? fullSection.intro.en : fullSection.intro.cn}
                            </p>
                          )}
                          {fullSection.definitions.map((def, i) => (
                            <div key={i} className={`border-l-4 border-blue-500 pl-4 py-2`}>
                              <h3 className="font-bold text-lg mb-2 text-blue-500">
                                {def.number} {lang === 'en' ? def.term.en : def.term.cn}
                              </h3>
                              <div className={`whitespace-pre-wrap text-sm leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                {lang === 'en' ? def.definition.en : def.definition.cn}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : hasSubsections && fullSection.subsections ? (
                        // Sections 3-20 style - subsections
                        <div className="space-y-6">
                          {Object.entries(fullSection.subsections).map(([key, subsection]) => {
                            const sub = subsection as {
                              title: { en: string; cn: string };
                              content?: { en: string; cn: string };
                              paragraphs?: Record<string, { title: { en: string; cn: string }; content: { en: string; cn: string } }>;
                            };
                            return (
                              <div key={key} className={`border-l-4 border-blue-500 pl-4 py-2`}>
                                <h3 className="font-bold text-lg mb-2 text-blue-500">
                                  {key !== 'main' && `(${key}) `}{lang === 'en' ? sub.title.en : sub.title.cn}
                                </h3>
                                {sub.content ? (
                                  <div className={`whitespace-pre-wrap text-sm leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                    {lang === 'en' ? sub.content.en : sub.content.cn}
                                  </div>
                                ) : sub.paragraphs ? (
                                  <div className="space-y-4 mt-3">
                                    {Object.entries(sub.paragraphs).map(([pKey, para]) => (
                                      <div key={pKey} className={`border-l-2 border-gray-400 pl-3`}>
                                        <h4 className={`font-semibold mb-1 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                                          ({pKey}) {lang === 'en' ? para.title.en : para.title.cn}
                                        </h4>
                                        <div className={`whitespace-pre-wrap text-sm leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                          {lang === 'en' ? para.content.en : para.content.cn}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                ) : null}
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        // Fallback - use summary and key points
                        <>
                          <p className={`text-lg mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                            {lang === 'en' ? section.summary : section.summaryCn}
                          </p>
                          <div>
                            <h3 className="font-bold mb-3 flex items-center gap-2">
                              🔑 {t.keyPoints}
                            </h3>
                            <ul className="space-y-2">
                              {(lang === 'en' ? section.keyPoints : section.keyPointsCn).map((point, i) => (
                                <li key={i} className={`flex items-start gap-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                  <span className="text-green-500 mt-1">✓</span>
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </>
                      )}
                    </div>

                    {/* Navigation between sections */}
                    <div className="flex justify-between">
                      {parseInt(section.number) > 1 && (
                        <button
                          onClick={() => setSelectedSection(`section-${parseInt(section.number) - 1}`)}
                          className={`${cardClass} border rounded-lg px-4 py-2 hover:border-blue-500 transition-colors`}
                        >
                          ← {t.section} {parseInt(section.number) - 1}{t.sectionSuffix}
                        </button>
                      )}
                      <div></div>
                      {parseInt(section.number) < 20 && (
                        <button
                          onClick={() => setSelectedSection(`section-${parseInt(section.number) + 1}`)}
                          className={`${cardClass} border rounded-lg px-4 py-2 hover:border-blue-500 transition-colors`}
                        >
                          {t.section} {parseInt(section.number) + 1}{t.sectionSuffix} →
                        </button>
                      )}
                    </div>
                  </>
                );
              })()}
            </>
          )}

        </div>

        {/* Footer */}
        <footer className={`border-t ${darkMode ? 'border-gray-800' : 'border-gray-200'} mt-12`}>
          <div className="max-w-5xl mx-auto p-6 text-center">
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              📜 {lang === 'en' ? 'Based on' : '基于'} Public Law 119-27 - GENIUS Act
            </p>
            <p className={`text-xs mt-2 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
              {lang === 'en'
                ? 'Educational resource for understanding U.S. stablecoin regulations'
                : '了解美国稳定币法规的教育资源'}
            </p>
          </div>
        </footer>
      </main>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
