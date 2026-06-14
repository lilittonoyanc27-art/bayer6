/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  BookOpen, 
  Search, 
  Sparkles, 
  Award, 
  ArrowRight, 
  CheckCircle2, 
  XCircle, 
  RefreshCw, 
  Flame, 
  HelpCircle, 
  Layers, 
  Lightbulb, 
  Check, 
  AlertCircle, 
  Volume2,
  Bookmark,
  ChevronDown,
  ChevronUp,
  Sliders,
  CheckCircle,
  Undo2,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { prepositionsList, sixKeyExpressions, prepositionDifferences, quizQuestions } from './prepositionsData';
import { PrepositionItem, QuizQuestion } from './types';

const getAccentClass = (id: string) => {
  if (['a', 'para', 'hacia', 'hasta'].includes(id)) {
    return {
      text: 'text-red-500',
      bg: 'bg-red-50',
      border: 'border-red-100',
      badge: 'bg-red-100 text-red-600 border-red-200'
    };
  }
  if (['en', 'sobre', 'entre', 'encima_de', 'debajo_de', 'delante_de', 'detrás_de', 'al_lado_de', 'cerca_de', 'lejos_de', 'frente_a', 'alrededor_de', 'junto_a'].includes(id)) {
    return {
      text: 'text-blue-500',
      bg: 'bg-blue-50',
      border: 'border-blue-100',
      badge: 'bg-blue-100 text-blue-600 border-blue-200'
    };
  }
  if (['de', 'desde', 'antes_de', 'despues_de', 'durante', 'sin', 'con', 'por'].includes(id)) {
    return {
      text: 'text-emerald-500',
      bg: 'bg-emerald-50',
      border: 'border-emerald-100',
      badge: 'bg-emerald-100 text-emerald-600 border-emerald-200'
    };
  }
  return {
    text: 'text-slate-600',
    bg: 'bg-slate-50',
    border: 'border-slate-100',
    badge: 'bg-slate-100 text-slate-600 border-slate-200'
  };
};

export default function App() {
  // State for navigational tabs
  const [activeTab, setActiveTab] = useState<'theory' | 'six_verbs' | 'comparisons' | 'flashcards' | 'quiz' | 'sandbox'>('theory');

  // Interactive Learning Stats (persisted in localStorage)
  const [streak, setStreak] = useState<number>(() => {
    const saved = localStorage.getItem('preposiciones_streak');
    return saved ? parseInt(saved, 10) : 3; // Default starting streak for motivation
  });
  const [completedQuizCount, setCompletedQuizCount] = useState<number>(() => {
    const saved = localStorage.getItem('preposiciones_quizzes_done');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [bestScore, setBestScore] = useState<number>(() => {
    const saved = localStorage.getItem('preposiciones_best_score');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [bookmarkedList, setBookmarkedList] = useState<string[]>(() => {
    const saved = localStorage.getItem('preposiciones_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });
  const [learnedPreps, setLearnedPreps] = useState<string[]>(() => {
    const saved = localStorage.getItem('preposiciones_learned');
    return saved ? JSON.parse(saved) : ["a", "en", "de"]; // Some default initial familiar ones
  });

  // Theory Tab States
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedPrep, setExpandedPrep] = useState<string | null>(null);
  const [selectedUsageFilter, setSelectedUsageFilter] = useState<'all' | 'direction' | 'time' | 'location' | 'reason' | 'bookmarked'>('all');

  // Speak pronunciation helper
  const [playingId, setPlayingId] = useState<string | null>(null);
  const speakSpanish = (text: string, id: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      utterance.rate = 0.85; // slightly slower for learners
      utterance.onstart = () => setPlayingId(id);
      utterance.onend = () => setPlayingId(null);
      utterance.onerror = () => setPlayingId(null);
      window.speechSynthesis.speak(utterance);
    } else {
      // fallback alert effect if speech is blocked
      setPlayingId(id);
      setTimeout(() => setPlayingId(null), 1000);
    }
  };

  // Flip state for bookmarks & storage tracking
  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setBookmarkedList(prev => {
      const next = prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id];
      localStorage.setItem('preposiciones_bookmarks', JSON.stringify(next));
      return next;
    });
  };

  const toggleLearned = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLearnedPreps(prev => {
      const next = prev.includes(id) ? prev.filter(l => l !== id) : [...prev, id];
      localStorage.setItem('preposiciones_learned', JSON.stringify(next));
      return next;
    });
  };

  // Filter 30 prepositions listing
  const filteredPrepositions = useMemo(() => {
    return prepositionsList.filter(item => {
      const query = searchQuery.toLowerCase().trim();
      
      // Text match
      const mathcesQuery = 
        item.spanish.toLowerCase().includes(query) ||
        item.armenian.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);

      if (!mathcesQuery) return false;

      // Filter category match
      if (selectedUsageFilter === 'bookmarked') {
        return bookmarkedList.includes(item.id);
      }
      if (selectedUsageFilter === 'direction') {
        return ['a', 'para', 'hacia', 'hasta'].includes(item.id);
      }
      if (selectedUsageFilter === 'time') {
        return ['a', 'en', 'de', 'para', 'por', 'sobre', 'hasta', 'desde', 'durante', 'antes_de', 'despues_de', 'hacia'].includes(item.id);
      }
      if (selectedUsageFilter === 'location') {
        return ['en', 'sobre', 'entre', 'encima_de', 'debajo_de', 'delante_de', 'detrás_de', 'al_lado_de', 'cerca_de', 'lejos_de', 'frente_a', 'alrededor_de', 'junto_a'].includes(item.id);
      }
      if (selectedUsageFilter === 'reason') {
        return ['por', 'para', 'contra', 'segun', 'a_traves_de'].includes(item.id);
      }

      return true;
    });
  }, [searchQuery, selectedUsageFilter, bookmarkedList]);

  // 6 Expressions Match game state
  const [matchSelectedVerb, setMatchSelectedVerb] = useState<string | null>(null);
  const [matchSelectedPrep, setMatchSelectedPrep] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [matchError, setMatchError] = useState<boolean>(false);
  const [showMatchCelebration, setShowMatchCelebration] = useState(false);

  // Match option sets
  const matchVerbs = useMemo(() => {
    return [
      { id: "sonar", label: "Soñar (երազել...)" },
      { id: "pensar", label: "Pensar (մտածել...)" },
      { id: "depender", label: "Depender (կախված լինել...)" },
      { id: "enamorarse", label: "Enamorarse (սիրահարվել...)" },
      { id: "aprender", label: "Aprender (սովորել անել...)" },
      { id: "consistir", label: "Consistir (բաղկացած լինել...)" }
    ].sort(() => Math.random() - 0.5);
  }, []);

  const matchPreps = useMemo(() => {
    return [
      { id: "sonar", label: "con" },
      { id: "pensar", label: "en" },
      { id: "depender", label: "de" },
      { id: "enamorarse", label: "de [alguien]" },
      { id: "aprender", label: "a [hacer]" },
      { id: "consistir", label: "en [algo]" }
    ].sort(() => Math.random() - 0.5);
  }, []);

  const handleMatchSelect = (type: 'verb' | 'prep', id: string) => {
    if (type === 'verb') {
      setMatchSelectedVerb(id);
      if (matchSelectedPrep === id) {
        setMatchedPairs(prev => [...prev, id]);
        setMatchSelectedVerb(null);
        setMatchSelectedPrep(null);
      } else if (matchSelectedPrep) {
        setMatchError(true);
        setTimeout(() => {
          setMatchError(false);
          setMatchSelectedVerb(null);
          setMatchSelectedPrep(null);
        }, 800);
      }
    } else {
      setMatchSelectedPrep(id);
      if (matchSelectedVerb === id) {
        setMatchedPairs(prev => [...prev, id]);
        setMatchSelectedVerb(null);
        setMatchSelectedPrep(null);
      } else if (matchSelectedVerb) {
        setMatchError(true);
        setTimeout(() => {
          setMatchError(false);
          setMatchSelectedVerb(null);
          setMatchSelectedPrep(null);
        }, 800);
      }
    }
  };

  useEffect(() => {
    if (matchedPairs.length === 6) {
      setShowMatchCelebration(true);
    }
  }, [matchedPairs]);

  const resetMatchGame = () => {
    setMatchedPairs([]);
    setMatchSelectedVerb(null);
    setMatchSelectedPrep(null);
    setShowMatchCelebration(false);
  };


  // Flashcards TAB states
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [flashcardDeck, setFlashcardDeck] = useState<PrepositionItem[]>(() => {
    return [...prepositionsList];
  });

  const shuffleDeck = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setFlashcardDeck(prev => [...prev].sort(() => Math.random() - 0.5));
      setCurrentCardIndex(0);
    }, 150);
  };

  // Quiz TAB states
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizQuestionsList, setQuizQuestionsList] = useState<QuizQuestion[]>([]);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedQuizAnswer, setSelectedQuizAnswer] = useState<string | null>(null);
  const [answeredState, setAnsweredState] = useState<'idle' | 'submitted'>('idle');
  const [quizScore, setQuizScore] = useState(0);
  const [showQuizResult, setShowQuizResult] = useState(false);
  const [wrongAnswers, setWrongAnswers] = useState<QuizQuestion[]>([]);

  const startNewQuiz = () => {
    // Select 10 randomized questions
    const shuffled = [...quizQuestions].sort(() => Math.random() - 0.5).slice(0, 10);
    setQuizQuestionsList(shuffled);
    setCurrentQuestionIdx(0);
    setSelectedQuizAnswer(null);
    setAnsweredState('idle');
    setQuizScore(0);
    setWrongAnswers([]);
    setShowQuizResult(false);
    setQuizStarted(true);
  };

  const handleQuizAnswerSelection = (option: string) => {
    if (answeredState === 'submitted') return;
    setSelectedQuizAnswer(option);
  };

  const submitQuizAnswer = () => {
    if (!selectedQuizAnswer || answeredState === 'submitted') return;
    
    setAnsweredState('submitted');
    const question = quizQuestionsList[currentQuestionIdx];
    if (selectedQuizAnswer === question.correctAnswer) {
      setQuizScore(prev => prev + 1);
    } else {
      setWrongAnswers(prev => [...prev, question]);
    }
  };

  const nextQuizQuestion = () => {
    if (currentQuestionIdx < quizQuestionsList.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
      setSelectedQuizAnswer(null);
      setAnsweredState('idle');
    } else {
      // Finished
      setShowQuizResult(true);
      const scorePercentage = Math.round((quizScore / quizQuestionsList.length) * 100);
      setCompletedQuizCount(prev => {
        const next = prev + 1;
        localStorage.setItem('preposiciones_quizzes_done', next.toString());
        return next;
      });
      if (quizScore > bestScore) {
        setBestScore(quizScore);
        localStorage.setItem('preposiciones_best_score', quizScore.toString());
      }
      // Increment streak
      setStreak(prev => {
        const next = prev + 1;
        localStorage.setItem('preposiciones_streak', next.toString());
        return next;
      });
    }
  };


  // Comparisons TAB state
  const [activeDiffId, setActiveDiffId] = useState<string>('para_por');


  // Sandbox Interactive Sentence Builder
  const sandboxExercises = [
    {
      id: "sb1",
      sentence: "Vivimos _____ un apartamento muy amplio cerca del parque.",
      translation: "Մենք ապրում ենք այգու մոտ գտնվող շատ ընդարձակ բնակարանում:",
      options: ["en", "de", "a", "sobre"],
      correct: "en",
      successHint: "Ճիշտ է! 'en' նախդիրն օգտագործվում է գտնվելու վայրը (բնակարանանՈՒՄ) նշելու համար:"
    },
    {
      id: "sb2",
      sentence: "Tengo que levantarme temprano _____ tomar el tren de las siete.",
      translation: "Ես պետք է շուտ արթնանամ ժամը յոթի գնացքը նստելու համար (նպատակով):",
      options: ["para", "por", "hacia", "con"],
      correct: "para",
      successHint: "Հրաշալի է! 'para' նախդիրը ցույց է տալիս գործողության նպատակը (para + infinitivo):"
    },
    {
      id: "sb3",
      sentence: "No salimos a pasear _____ la fuerte tormenta de esta tarde.",
      translation: "Մենք այսօր կեսօրից հետո զբոսանքի չգնացինք ուժեղ փոթորկի պատճառով:",
      options: ["para", "por", "sin", "desde"],
      correct: "por",
      successHint: "Ճիշտ է! 'por' նախդիրն արտահայտում է գործողության պատճառը կամ շարժառիթը:"
    },
    {
      id: "sb4",
      sentence: "Este regalo especial es _____ mi querido maestro.",
      translation: "Այս հատուկ նվերը իմ սիրելի ուսուցչի համար է:",
      options: ["de", "por", "para", "a"],
      correct: "para",
      successHint: "Գերազանց! 'para' նախդիրն օգտագործվում է հասցեատիրոջը կամ ստացողին նշելու համար:"
    },
    {
      id: "sb5",
      sentence: "Él siempre sueña _____ convertirse en un guitarrista profesional.",
      translation: "Նա միշտ երազում է պրոֆեսիոնալ կիթառահար դառնալու մասին:",
      options: ["de", "con", "en", "sobre"],
      correct: "con",
      successHint: "Լիովին ճիշտ է! 'Soñar con' բայի կայուն կառույցն է, որը նշանակում է երազել ինչ-որ բանի մասին:"
    },
    {
      id: "sb6",
      sentence: "Estoy _____ la oficina trabajando en un nuevo proyecto.",
      translation: "Ես գրասենյակում եմ, աշխատում եմ նոր նախագծի վրա:",
      options: ["a", "en", "de", "con"],
      correct: "en",
      successHint: "Ճիշտ է! 'en' նախդիրն օգտագործվում է ստատիկ վիճակում գտնվելու տեղը նշելիս:"
    }
  ];

  const [sandboxIdx, setSandboxIdx] = useState(0);
  const [selectedSandboxOption, setSelectedSandboxOption] = useState<string | null>(null);
  const [sandboxFeedback, setSandboxFeedback] = useState<string | null>(null);
  const [sandboxIsCorrect, setSandboxIsCorrect] = useState<boolean | null>(null);

  const handleSandboxSubmit = (option: string) => {
    setSelectedSandboxOption(option);
    const item = sandboxExercises[sandboxIdx];
    if (option === item.correct) {
      setSandboxIsCorrect(true);
      setSandboxFeedback(item.successHint);
    } else {
      setSandboxIsCorrect(false);
      setSandboxFeedback("Սխալ է, փորձիր նորից: Հուշում՝ ուշադիր կարդա նախադասության հայերեն թարգմանությունն ու բացատրությունը:");
    }
  };

  const nextSandboxExercise = () => {
    setSelectedSandboxOption(null);
    setSandboxFeedback(null);
    setSandboxIsCorrect(null);
    setSandboxIdx(prev => (prev + 1) % sandboxExercises.length);
  };


  return (
    <div className="min-h-screen bg-[#f1f5f9] text-slate-800 antialiased font-sans flex flex-col">
      
      {/* Visual Top Decorative Ribbon (Spain theme/Bento accent solid) */}
      <div className="h-1 bg-[#ef4444] w-full" id="brand-decor" />

      {/* Main Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-[0_2px_8px_rgba(0,0,0,0.02)]" id="app-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <div className="bg-[#ef4444] text-white p-2.5 rounded-xl shadow-sm">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold font-display text-slate-900 tracking-tight flex items-center gap-2">
                <span className="text-[#ef4444]">Preposiciones</span> <span className="text-slate-350 font-normal font-sans hidden sm:inline">|</span>
                <span className="text-slate-800 font-sans text-lg sm:text-xl font-bold">Իսպաներենի նախդիրներ</span>
              </h1>
              <p className="text-xs text-slate-400 mt-1">Իսպաներենի նախդիրների ինտերակտիվ ուսուցման համակարգ հայերեն բացատրություններով</p>
            </div>
          </div>

          {/* Quick Metrics Badge Ribbon in Bento style */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="bg-red-50 border border-red-100 px-3 py-1.5 rounded-xl flex items-center gap-1.5 text-xs text-red-700 font-semibold shadow-2xs">
              <Flame className="w-3.5 h-3.5 text-red-500 fill-red-400" />
              <span>{streak} Օր Անընդմեջ</span>
            </div>
            <div className="bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-xl flex items-center gap-1.5 text-xs text-blue-700 font-semibold shadow-2xs">
              <Award className="w-3.5 h-3.5 text-blue-500" />
              <span>Լավագույնը: {bestScore}/10</span>
            </div>
            <div className="bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-xl flex items-center gap-1.5 text-xs text-emerald-700 font-semibold shadow-2xs">
              <Bookmark className="w-3.5 h-3.5 text-emerald-500 fill-emerald-100" />
              <span>Պահպանված՝ {bookmarkedList.length}</span>
            </div>
          </div>

        </div>
      </header>

      {/* Main Dynamic Workspace Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">

        {/* Global Nav Bar Tabs */}
        <section className="bg-white p-1 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap gap-1" id="nav-tabs-wrapper">
          <button
            onClick={() => setActiveTab('theory')}
            className={`flex-1 min-w-[120px] py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
              activeTab === 'theory'
                ? 'bg-[#ef4444] text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>1. Տեսություն (30)</span>
          </button>
          
          <button
            onClick={() => setActiveTab('six_verbs')}
            className={`flex-1 min-w-[120px] py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
              activeTab === 'six_verbs'
                ? 'bg-[#ef4444] text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Lightbulb className="w-4 h-4" />
            <span>2. 6 Կարևոր Բայեր</span>
          </button>

          <button
            onClick={() => setActiveTab('comparisons')}
            className={`flex-1 min-w-[120px] py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
              activeTab === 'comparisons'
                ? 'bg-[#ef4444] text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Sliders className="w-4 h-4" />
            <span>3. Համեմատություններ</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('flashcards');
              setIsFlipped(false);
            }}
            className={`flex-1 min-w-[120px] py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
              activeTab === 'flashcards'
                ? 'bg-[#ef4444] text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>4. Ֆլեշ քարտեր</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('quiz');
              setQuizStarted(false);
            }}
            className={`flex-1 min-w-[120px] py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
              activeTab === 'quiz'
                ? 'bg-[#ef4444] text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>5. Թեստ (Quiz)</span>
          </button>

          <button
            onClick={() => setActiveTab('sandbox')}
            className={`flex-1 min-w-[120px] py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
              activeTab === 'sandbox'
                ? 'bg-[#ef4444] text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>6. Սիմուլյատոր</span>
          </button>
        </section>


        {/* TAB CORE PANEL VIEWS */}
        <div className="flex-1">

          {/* TAB 1: THEORY & DICTIONARY */}
          {activeTab === 'theory' && (
            <div className="flex flex-col gap-6">
              
              {/* Quick Grammar Contracting Tip Box */}
              <div className="bg-white border border-slate-200 rounded-3xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-[0_4px_12px_rgba(0,0,0,0.02)]" id="contraction-tip-box">
                <div className="flex items-start gap-4">
                  <div className="bg-red-50 text-red-500 p-2.5 rounded-2xl border border-red-100 shrink-0">
                    <Sparkles className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm font-display uppercase tracking-wide">Ուշադրություն՝ Իսպաներենի კրճատումներ (Contracciones)</h4>
                    <p className="text-xs text-slate-500 mt-2 max-w-3xl leading-relaxed">
                      Իսպաներենում <b className="text-[#ef4444]">a</b> և <b className="text-emerald-500">de</b> նախդիրները միանում են արական սեռի <b>el</b> որոշյալ հոդին՝ կազմելով մեկ կուռ բառ.
                      <br/>
                      <span className="inline-block mt-2.5 font-mono text-[11px] bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-150 text-slate-700">
                        <code className="text-red-500 font-bold">a</code> + el = <code className="text-red-550 font-bold">al</code> <span className="text-slate-400 font-sans ml-1 text-[10px]">(Vamos al centro ✅)</span>
                      </span>
                      <span className="text-slate-350 mx-2 hidden sm:inline">|</span>
                      <span className="inline-block mt-2.5 font-mono text-[11px] bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-150 text-slate-700">
                        <code className="text-emerald-500 font-bold">de</code> + el = <code className="text-emerald-500 font-bold">del</code> <span className="text-slate-400 font-sans ml-1 text-[10px]">(Vengo del trabajo ✅)</span>
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Advanced Search Options */}
              <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4" id="search-bar-config">
                
                {/* Search input field */}
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Որոնել նախդիր (օր.՝ a, en, por, de, կողքին)..."
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:bg-white transition-all text-slate-800"
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 bg-slate-200 px-2 py-0.5 rounded-md"
                    >
                      Մաքրել
                    </button>
                  )}
                </div>

                {/* Filter chip selectors */}
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-xs font-semibold text-slate-400 mr-1.5 uppercase tracking-wider">Ֆիլտրել՝</span>
                  {[
                    { id: 'all', label: 'Բոլորը' },
                    { id: 'direction', label: 'Ուղղություն' },
                    { id: 'time', label: 'Ժամանակ' },
                    { id: 'location', label: 'Տեղ/Դիրք' },
                    { id: 'reason', label: 'Պատճառ / ըստ' },
                    { id: 'bookmarked', label: '⭐ ⭐ ⭐' }
                  ].map(btn => (
                    <button
                      key={btn.id}
                      onClick={() => setSelectedUsageFilter(btn.id as any)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                        selectedUsageFilter === btn.id
                           ? 'bg-[#ef4444] text-white'
                           : 'bg-slate-100 text-slate-600 hover:bg-slate-250 hover:text-slate-900'
                      }`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>

              </div>

              {/* Total indicator */}
              <div className="flex items-center justify-between px-1">
                <p className="text-slate-400 text-xs">
                  Ցուցադրված է <b className="text-slate-600">{filteredPrepositions.length}</b> նախդիր-թղթապանակ
                </p>
                {selectedUsageFilter !== 'all' && (
                  <button 
                    onClick={() => setSelectedUsageFilter('all')}
                    className="text-amber-600 text-xs hover:underline flex items-center gap-1"
                  >
                    Չեղարկել ֆիլտրը
                  </button>
                )}
              </div>

              {/* Prepositions Grid Accordion */}
              {filteredPrepositions.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-3xl py-12 px-6 text-center select-none shadow-sm">
                  <div className="bg-amber-50 text-amber-500 p-4 rounded-full w-14 h-14 mx-auto flex items-center justify-center mb-4">
                    <Search className="w-7 h-7" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 font-display">Ոչինչ չի գտնվել</h3>
                  <p className="text-slate-500 text-sm mt-1 max-w-sm mx-auto">
                    Փորձեք փոխել որոնման բառը կամ ընտրել այլ ֆիլտր՝ ամբողջական ցուցակը տեսնելու համար:
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4" id="preposition-accordion-list">
                  {filteredPrepositions.map((item) => {
                    const isExpanded = expandedPrep === item.id;
                    const isBookmarked = bookmarkedList.includes(item.id);
                    const isLearnt = learnedPreps.includes(item.id);

                    const accents = getAccentClass(item.id);
                    return (
                      <div 
                        key={item.id}
                        onClick={() => setExpandedPrep(isExpanded ? null : item.id)}
                        className={`bg-white rounded-3xl border transition-all duration-200 cursor-pointer overflow-hidden ${
                          isExpanded 
                            ? 'ring-2 ring-slate-800 border-transparent shadow-[0_8px_24px_rgba(0,0,0,0.04)]' 
                            : 'border-slate-200 hover:border-slate-300 shadow-[0_2px_4px_rgba(0,0,0,0.01)]'
                        }`}
                        id={`prep-card-${item.id}`}
                      >
                        {/* Card Header row */}
                        <div className="p-5 flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3.5">
                            <div className={`${accents.bg} ${accents.text} ${accents.border} border font-mono text-lg font-bold px-3 py-1.5 rounded-2xl shadow-3xs flex items-center justify-center min-w-[52px] h-[44px]`}>
                              {item.spanish}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="font-extrabold text-slate-900 text-lg leading-tight font-display">{item.spanish}</h3>
                                {isLearnt && (
                                  <span className="bg-emerald-50 text-emerald-700 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md font-bold flex items-center gap-0.5 border border-emerald-150">
                                    <Check className="w-2.5 h-2.5" /> Սովորած
                                  </span>
                                )}
                              </div>
                              <p className="text-slate-600 font-medium text-sm mt-1 leading-normal">
                                {item.armenian}
                              </p>
                            </div>
                          </div>

                          {/* Quick interactions */}
                          <div className="flex items-center gap-1.5" onClick={e => e.stopPropagation()}>
                            <button
                              onClick={(e) => toggleLearned(item.id, e)}
                              title={isLearnt ? "Նշել որպես չսովորած" : "Նշել որպես սովորած"}
                              className={`p-1.5 rounded-lg border transition-all ${
                                isLearnt 
                                  ? 'bg-emerald-50 border-emerald-200 text-emerald-600' 
                                  : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-600 hover:bg-slate-100'
                              }`}
                            >
                              <CheckCircle className="w-4 h-4" />
                            </button>
                            <button
                              onClick={(e) => toggleBookmark(item.id, e)}
                              title="Հիշել այլ առիթով"
                              className={`p-1.5 rounded-lg border transition-all ${
                                isBookmarked 
                                  ? 'bg-rose-50 border-rose-200 text-rose-500' 
                                  : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-rose-500 hover:bg-slate-100'
                              }`}
                            >
                              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-rose-500' : ''}`} />
                            </button>
                            <div className="text-slate-400">
                              {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                            </div>
                          </div>
                        </div>

                        {/* Brief descriptive text */}
                        <div className="px-5 pb-5">
                          <p className="text-slate-500 text-xs line-clamp-2 italic leading-relaxed">
                            {item.description}
                          </p>
                        </div>

                        {/* Expandable Theory Detail block */}
                        {isExpanded && (
                          <div className="bg-slate-50/50 border-t border-slate-100 p-5 flex flex-col gap-5 cursor-default" onClick={e => e.stopPropagation()}>
                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Կիրառման հիմնական դեպքերն ու օրինակները</h4>
                            
                            <div className="flex flex-col gap-4">
                              {item.usages.map((usage, uIdx) => (
                                <div key={uIdx} className="bg-white p-4 rounded-2xl border border-slate-200/60 shadow-[0_2px_6px_rgba(0,0,0,0.01)] flex flex-col gap-3">
                                  <div>
                                    <h5 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                                      <span className={`w-2 h-2 rounded-full ${accents.text.replace('text-', 'bg-')}`} />
                                      {usage.title}
                                    </h5>
                                    <p className="text-xs text-slate-500 mt-1.5 leading-relaxed pl-3.5 border-l-2 border-slate-200">
                                      {usage.explanation}
                                    </p>
                                  </div>

                                  <div className="space-y-2.5 mt-1 bg-slate-50/70 p-2.5 rounded-xl border border-slate-100">
                                    {usage.examples.map((ex, exIdx) => {
                                      const keyAudio = `${item.id}-${uIdx}-${exIdx}`;
                                      const isPlaying = playingId === keyAudio;
                                      return (
                                        <div key={exIdx} className="flex items-start justify-between gap-3 text-xs border-b border-dashed border-slate-150 last:border-b-0 pb-2 last:pb-0">
                                          <div className="flex-1">
                                            <p className="font-bold text-slate-900 font-mono text-sm leading-tight select-all flex items-center gap-1">
                                              <span>{ex.es}</span>
                                            </p>
                                            <p className="text-slate-550 mt-1">{ex.hy}</p>
                                          </div>
                                          <button
                                            onClick={() => speakSpanish(ex.es, keyAudio)}
                                            className={`p-1.5 rounded-full transition-all shrink-0 ${
                                              isPlaying 
                                                ? 'bg-[#ef4444] text-white shadow-xs' 
                                                : 'text-slate-400 hover:text-slate-700 hover:bg-slate-200'
                                            }`}
                                            title="Արտասանել"
                                          >
                                            <Volume2 className="w-3.5 h-3.5" />
                                          </button>
                                        </div>
                                      );
                                    })}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

            </div>
          )}


          {/* TAB 2: THE 6 CRUCIAL ARMENIAN TO SPANISH VERB FORMULAS */}
          {activeTab === 'six_verbs' && (
            <div className="flex flex-col gap-6" id="six-verbs-panel">
              
              <div className="bg-slate-900 text-slate-100 p-6 rounded-3xl shadow-[0_4px_12px_rgba(0,0,0,0.04)] flex flex-col md:flex-row items-center justify-between gap-6" id="six-verbs-banner bg">
                <div>
                  <span className="bg-[#ef4444] text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider inline-block mb-3">Հատուկ Բլոկ</span>
                  <h3 className="text-xl sm:text-2xl font-extrabold font-display leading-tight text-white">6 Կարևոր բայեր նախդիրներով</h3>
                  <p className="text-slate-300 text-xs sm:text-sm mt-1.5 max-w-2xl leading-relaxed">
                    Իսպաներենում կան բայեր, որոնք պահանջում են այնպիսի նախդիրներ, որոնք զարմացնում են հայախոսներին, քանի որ չեն համընկնում մեր հոլովների կամ «մասին» / «-ին» ակնկալիքների հետ: Ներկայացված են ամենաօգտագործվող 6-ը.
                  </p>
                </div>
                <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700 flex items-center justify-center shrink-0">
                  <Lightbulb className="w-10 h-10 text-yellow-400 fill-yellow-400/20" />
                </div>
              </div>

              {/* Six expressions Display Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {sixKeyExpressions.map((item, index) => (
                  <div 
                    key={item.id}
                    className="bg-white border border-slate-200 rounded-3xl p-5 shadow-[0_2px_8px_rgba(0,0,0,0.01)] hover:shadow-md transition-all flex flex-col justify-between relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 bg-slate-55 border-l border-b border-slate-200 px-3 py-1 text-xs text-slate-400 font-mono text-center font-bold rounded-bl-xl">
                      {index + 1}
                    </div>

                    <div>
                      <div className="bg-slate-100 border border-slate-205 rounded-xl p-2.5 w-fit mb-3">
                        <span className="font-extrabold text-[#ef4444] font-mono text-base">{item.verb}</span>
                      </div>

                      <h4 className="font-bold text-slate-900 text-sm mt-1 leading-normal flex items-start gap-1.5">
                        <ArrowRight className="w-4 h-4 text-[#ef4444] shrink-0 mt-0.5" />
                        <span>{item.translation}</span>
                      </h4>

                      <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 mt-4">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Օրինակ՝</span>
                          <button 
                            onClick={() => speakSpanish(item.exampleEs, `six-${item.id}`)}
                            className="text-slate-400 hover:text-slate-700 p-1"
                            title="Արտասանել"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="font-bold text-xs font-mono text-slate-900 mt-1 select-all">{item.exampleEs}</p>
                        <p className="text-slate-500 text-xs mt-0.5">{item.exampleHy}</p>
                      </div>
                    </div>

                    <div className="mt-5 pt-3 border-t border-slate-100">
                      <p className="text-slate-500 text-xs bg-slate-50 p-2.5 rounded-lg border border-slate-150 leading-relaxed italic">
                        <b>Կանոն՝</b> {item.tip}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Simple Interactive mini match game to anchor these 6 verbs */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-[0_2px_8px_rgba(0,0,0,0.01)] mt-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-5">
                  <div>
                    <h4 className="font-bold text-slate-900 text-base font-display flex items-center gap-1.5">
                      <Sparkles className="w-5 h-5 text-[#ef4444] fill-red-100" />
                      <span>Ամրապնդել 6 բայերի կառույցները (Matching Game)</span>
                    </h4>
                    <p className="text-slate-500 text-xs mt-0.5">
                      Միացրու համապատասխան իսպաներեն բայը իր ճիշտ նախդիրի հետ մի քանի արագ քլիքով:
                    </p>
                  </div>
                  <button 
                    onClick={resetMatchGame}
                    className="text-xs text-red-600 flex items-center gap-1 font-bold bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg border border-red-100 transition-all"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Վերսկսել խաղը</span>
                  </button>
                </div>

                {showMatchCelebration ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center shadow-xs">
                    <div className="bg-emerald-100 text-emerald-600 w-12 h-12 rounded-full mx-auto flex items-center justify-center mb-3">
                      <Award className="w-6 h-6" />
                    </div>
                    <h5 className="font-bold text-emerald-900 text-base">Կեցցե՜ս, հիանալի է:</h5>
                    <p className="text-slate-600 text-xs max-w-md mx-auto mt-1 leading-relaxed">
                      Դու հաջողությամբ զուգադրեցիր բոլոր 6 դժվարին բայերն իրենց համապատասխան նախդիրների հետ: Այժմ դու չես սխալվի Soñar con, Enamorarse de, կամ Pensar en կիրառելիս:
                    </p>
                    <button
                      onClick={resetMatchGame}
                      className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-semibold hover:bg-emerald-700 transition-all shadow-xs"
                    >
                      Խաղալ նորից
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* Verbs Column */}
                    <div className="flex flex-col gap-2.5">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1 pl-1">Բայեր (Verbos)</span>
                      {matchVerbs.map((item) => {
                        const isMatched = matchedPairs.includes(item.id);
                        const isSelected = matchSelectedVerb === item.id;
                        return (
                          <button
                            key={item.id}
                            disabled={isMatched}
                            onClick={() => handleMatchSelect('verb', item.id)}
                            className={`w-full text-left p-3 rounded-xl border text-xs font-medium transition-all flex items-center justify-between ${
                              isMatched 
                                ? 'bg-emerald-50 border-emerald-100 text-emerald-500 opacity-60 pointer-events-none'
                                : isSelected
                                ? 'bg-slate-800 border-slate-900 text-white font-bold transform translate-x-1 shadow-sm'
                                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100/80 hover:border-slate-300'
                            }`}
                          >
                            <span className="font-mono text-sm">{item.label}</span>
                            {isMatched && <CheckCircle2 className="w-4 h-4 text-emerald-500 fill-emerald-100" />}
                          </button>
                        );
                      })}
                    </div>

                    {/* Prepositions Column */}
                    <div className="flex flex-col gap-2.5">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1 pl-1">Նախդիրներ (Preposiciones)</span>
                      {matchPreps.map((item) => {
                        const isMatched = matchedPairs.includes(item.id);
                        const isSelected = matchSelectedPrep === item.id;
                        return (
                          <button
                            key={item.id}
                            disabled={isMatched}
                            onClick={() => handleMatchSelect('prep', item.id)}
                            className={`w-full text-left p-3 rounded-xl border text-xs font-medium transition-all flex items-center justify-between ${
                              isMatched 
                                ? 'bg-emerald-50 border-emerald-100 text-emerald-500 opacity-60 pointer-events-none'
                                : isSelected
                                ? 'bg-slate-800 border-slate-900 text-white font-bold transform -translate-x-1 shadow-sm'
                                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100/80 hover:border-slate-300'
                            }`}
                          >
                            <span className="font-mono text-sm font-bold">{item.label}</span>
                            {isMatched && <CheckCircle2 className="w-4 h-4 text-emerald-500 fill-emerald-100" />}
                          </button>
                        );
                      })}
                    </div>

                  </div>
                )}

                {matchError && (
                  <div className="mt-4 p-2.5 bg-rose-50 border border-rose-200 rounded-xl text-center flex items-center justify-center gap-2 text-rose-700 text-xs font-semibold animate-pulse">
                    <XCircle className="w-4 h-4" />
                    <span>Սխալ զուգադրում։ Փորձե՛ս նորից, հիշի՛ր կանոնը։</span>
                  </div>
                )}

              </div>

            </div>
          )}


          {/* TAB 3: tricky comparisons PREPOSITIONS (PARA vs POR, etc.) */}
          {activeTab === 'comparisons' && (
            <div className="flex flex-col gap-6" id="comparisons-panel">
              
              {/* Diff selector subbar */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none border-b border-slate-205">
                {prepositionDifferences.map(diff => (
                  <button
                    key={diff.id}
                    onClick={() => setActiveDiffId(diff.id)}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                      activeDiffId === diff.id
                        ? 'bg-[#ef4444] text-white shadow-xs'
                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {diff.title}
                  </button>
                ))}
              </div>

              {/* Diff details viewer */}
              {prepositionDifferences.map(diff => {
                if (diff.id !== activeDiffId) return null;

                return (
                  <div key={diff.id} className="flex flex-col gap-6 animate-fadeIn">
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Left Side preposition info board */}
                      <div className="bg-white border-l-4 border-l-emerald-500 border border-slate-200 rounded-3xl p-6 shadow-[0_2px_8px_rgba(0,0,0,0.01)]">
                        <div className="flex items-center justify-between mb-4">
                          <span className="bg-emerald-50 text-emerald-600 font-mono font-extrabold text-lg px-3 py-1 rounded-xl border border-emerald-150">
                            {diff.leftTitle}
                          </span>
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Դասական Կիրառում</span>
                        </div>
                        <h4 className="font-extrabold text-slate-900 font-display text-sm uppercase tracking-wider mb-2">Երբ է կիրառվում.</h4>
                        <p className="text-slate-600 text-xs leading-relaxed font-sans font-medium">{diff.leftDesc}</p>
                      </div>

                      {/* Right Side preposition info board */}
                      <div className="bg-white border-l-4 border-l-blue-500 border border-slate-200 rounded-3xl p-6 shadow-[0_2px_8px_rgba(0,0,0,0.01)]">
                        <div className="flex items-center justify-between mb-4">
                          <span className="bg-blue-50 text-blue-650 font-mono font-extrabold text-lg px-3 py-1 rounded-xl border border-blue-150">
                            {diff.rightTitle}
                          </span>
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Դասական Կիրառում</span>
                        </div>
                        <h4 className="font-extrabold text-slate-900 font-display text-sm uppercase tracking-wider mb-2">Երբ է կիրառվում.</h4>
                        <p className="text-slate-600 text-xs leading-relaxed font-sans font-medium">{diff.rightDesc}</p>
                      </div>

                    </div>

                    {/* Point to Point Comparisons list with clear bilingual phrases */}
                    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col gap-4">
                      <h4 className="font-extrabold text-slate-900 text-sm border-b border-slate-100 pb-3 flex items-center gap-1.5 font-display uppercase tracking-wider">
                        <Sliders className="w-4 h-4 text-[#ef4444]" />
                        <span>Համեմատական օրինակների վերլուծություն</span>
                      </h4>

                      <div className="flex flex-col gap-4">
                        {diff.comparisonPoints.map((pt, pIdx) => (
                           <div key={pIdx} className="border border-slate-200 rounded-2xl overflow-hidden shadow-2xs bg-slate-50/50">
                            
                            {/* Context bar header */}
                            <div className="bg-slate-100 px-4 py-2 border-b border-slate-150 text-slate-500 text-[10px] uppercase font-bold tracking-wider">
                              Հակադրություն՝ {pt.context}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2">
                              
                              {/* Left side example and speech synthesis */}
                              <div className="p-4 border-b md:border-b-0 md:border-r border-slate-205 flex flex-col justify-between">
                                <div>
                                  <span className="text-[10px] text-emerald-650 font-bold uppercase">{diff.leftTitle}</span>
                                  <p className="font-bold text-base text-slate-900 font-mono mt-0.5 select-all">{pt.leftEs}</p>
                                  <p className="text-slate-500 text-xs mt-1 leading-relaxed">{pt.leftHy}</p>
                                </div>
                                <div className="mt-3 text-right">
                                  <button
                                    onClick={() => speakSpanish(pt.leftEs, `diff-left-${diff.id}-${pIdx}`)}
                                    className="text-slate-500 hover:text-emerald-600 p-1 bg-white hover:bg-emerald-50 rounded-lg border border-slate-200 transition-all inline-flex items-center gap-1 text-[11px]"
                                  >
                                    <Volume2 className="w-3.5 h-3.5" />
                                    <span>լսել</span>
                                  </button>
                                </div>
                              </div>

                              {/* Right side example and speech synthesis */}
                              <div className="p-4 flex flex-col justify-between">
                                <div>
                                  <span className="text-[10px] text-blue-650 font-bold uppercase">{diff.rightTitle}</span>
                                  <p className="font-bold text-base text-slate-900 font-mono mt-0.5 select-all">{pt.rightEs}</p>
                                  <p className="text-slate-500 text-xs mt-1 leading-relaxed">{pt.rightHy}</p>
                                </div>
                                <div className="mt-3 text-right">
                                  <button
                                    onClick={() => speakSpanish(pt.rightEs, `diff-right-${diff.id}-${pIdx}`)}
                                    className="text-slate-500 hover:text-blue-600 p-1 bg-white hover:bg-blue-50 rounded-lg border border-slate-200 transition-all inline-flex items-center gap-1 text-[11px]"
                                  >
                                    <Volume2 className="w-3.5 h-3.5" />
                                    <span>լսել</span>
                                  </button>
                                </div>
                              </div>

                            </div>

                          </div>
                        ))}
                      </div>

                    </div>

                  </div>
                );
              })}

            </div>
          )}


          {/* TAB 4: FLASHCARDS STUDY WORKSPACE */}
          {activeTab === 'flashcards' && (
            <div className="flex flex-col items-center justify-center gap-6 max-w-2xl mx-auto py-4">
              
              <div className="text-center">
                <span className="bg-red-50 text-[#ef4444] border border-red-100 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Ֆլեշ Քարտեր (Tarjetas)</span>
                <h3 className="text-2xl font-extrabold font-display text-slate-900 mt-2">Հիշողության Մարզում</h3>
                <p className="text-slate-500 text-xs sm:text-xs mt-1.5 leading-relaxed">
                  Կտտացրու քարտին՝ այն պտտելու և հայերեն նշանակությունն ու բացատրությունը տեսնելու համար:
                </p>
              </div>

              {/* Progress counter */}
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div 
                  className="bg-[#ef4444] h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentCardIndex + 1) / flashcardDeck.length) * 100}%` }}
                />
              </div>

              <div className="w-full flex items-center justify-between text-xs text-slate-400">
                <span>Քարտ՝ <b className="text-slate-700">{currentCardIndex + 1}</b> / {flashcardDeck.length}</span>
                <button onClick={shuffleDeck} className="text-slate-650 hover:text-slate-900 flex items-center gap-1 font-bold">
                  <RefreshCw className="w-3 h-3" />
                  <span>Խառնել քարտերը</span>
                </button>
              </div>

              {/* Interactive Flippable card container */}
              <div 
                onClick={() => setIsFlipped(!isFlipped)}
                className="w-full h-80 cursor-pointer [perspective:1000px] select-none group"
                id="flashcard-interactive-wrapper"
              >
                <div className={`relative w-full h-full transition-transform duration-500 [transform-style:preserve-3d] ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}>
                  
                  {/* FRONT side of the card (SPANISH) */}
                  <div className="absolute w-full h-full [backface-visibility:hidden] bg-white border border-slate-200 rounded-[2rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.03)] flex flex-col justify-between">
                    
                    <div className="flex items-center justify-between w-full">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Իսպաներեն (Spanish)</span>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          speakSpanish(flashcardDeck[currentCardIndex].spanish, 'flash-front');
                        }}
                        className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-800 transition-all"
                        title="Արտասանել"
                      >
                        <Volume2 className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="text-center my-auto">
                      <h2 className="text-5xl sm:text-6xl font-black font-display text-slate-900 tracking-tight">
                        {flashcardDeck[currentCardIndex].spanish}
                      </h2>
                      <p className="text-[#ef4444] text-xs mt-6 font-bold tracking-wide uppercase transition-colors">
                        Կտտացրու քարտին՝ թարգմանությունը տեսնելու համար
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-300 font-mono w-full">
                      <span>PREPOSICIÓN</span>
                      <span className="flex items-center gap-1 font-bold">FLIP CARD <RefreshCw className="w-3 h-3" /></span>
                    </div>

                  </div>

                  {/* BACK side of the card (ARMENIAN + EXPLANATIONS) */}
                  <div className="absolute w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-slate-900 text-white rounded-[2rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.03)] border border-slate-800 flex flex-col justify-between">
                    
                    <div className="flex items-center justify-between w-full">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Հայերեն (Bilingual explanations)</span>
                      <span className="bg-slate-800 text-[#ef4444] px-3.5 py-1 font-mono rounded-xl text-base font-extrabold border border-slate-700">
                        {flashcardDeck[currentCardIndex].spanish}
                      </span>
                    </div>

                    <div className="my-auto text-center flex flex-col gap-3">
                      <h4 className="text-2xl font-extrabold font-sans text-amber-300 leading-snug">
                        {flashcardDeck[currentCardIndex].armenian}
                      </h4>
                      <p className="text-slate-300 text-xs max-w-md mx-auto leading-relaxed italic line-clamp-3">
                        {flashcardDeck[currentCardIndex].description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-400 font-mono w-full">
                      <span>ՀԱՅԱՍՏԱՆ ↔ ESPAÑA</span>
                      <span className="flex items-center gap-1 font-bold text-red-400">FLIP BACK <RefreshCw className="w-3 h-3" /></span>
                    </div>

                  </div>

                </div>
              </div>

              {/* Card deck control buttons */}
              <div className="flex items-center gap-4 w-full">
                <button
                  disabled={currentCardIndex === 0}
                  onClick={() => {
                    setIsFlipped(false);
                    setTimeout(() => {
                      setCurrentCardIndex(prev => prev - 1);
                    }, 150);
                  }}
                  className="flex-1 py-3.5 bg-white border border-slate-200 text-slate-600 hover:text-slate-800 text-xs font-bold rounded-xl hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  Նախորդը
                </button>

                <button
                  onClick={() => {
                    if (currentCardIndex < flashcardDeck.length - 1) {
                      setIsFlipped(false);
                      setTimeout(() => {
                        setCurrentCardIndex(prev => prev + 1);
                      }, 150);
                    } else {
                      // Restart deck
                      setIsFlipped(false);
                      setTimeout(() => {
                        setCurrentCardIndex(0);
                      }, 150);
                    }
                  }}
                  className="flex-1 py-3.5 bg-[#ef4444] text-white hover:bg-slate-900 text-xs font-bold rounded-xl transition-all shadow-sm"
                >
                  {currentCardIndex === flashcardDeck.length - 1 ? 'Վերսկսել սկզբից' : 'Հաջորդ քարտը'}
                </button>
              </div>

            </div>
          )}


          {/* TAB 5: COMPREHENSIVE INTERACTIVE QUIZ PORTAL */}
          {activeTab === 'quiz' && (
            <div className="max-w-3xl mx-auto flex flex-col gap-6" id="quiz-portal-view">
              
              {!quizStarted ? (
                <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center shadow-[0_2px_8px_rgba(0,0,0,0.01)] flex flex-col items-center gap-5">
                  <div className="bg-red-50 text-[#ef4444] p-4.5 rounded-full shadow-3xs border border-red-100/55 animate-bounce">
                    <Award className="w-10 h-10" />
                  </div>
                  
                  <div>
                    <h3 className="text-2xl font-extrabold font-display text-slate-900">Պատրա՞ստ ես փորձարկել գիտելիքներդ</h3>
                    <p className="text-slate-500 text-sm mt-1.5 max-w-lg mx-auto leading-relaxed">
                      Մեր ինտերակտիվ թեստը բաղկացած է պատահական սկզբունքով ընտրված 10 նախադասություններից։ Դրանք ներկայացնում են իրական կյանքի իրավիճակներ, որտեղ պետք է ընտրել ճիշտ նախդիրը։
                    </p>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-2xl w-full max-w-md border border-slate-200 text-left space-y-2.5 text-xs">
                    <p className="text-slate-900 font-bold text-center mb-1 uppercase tracking-wider text-[10px]">Թեստի կանոնները՝</p>
                    <p className="text-slate-600 font-medium flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> 10 պատահական ընտրված հարցեր</p>
                    <p className="text-slate-600 font-medium flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Անմիջապես ճիշտ տարբերակի բացահայտում</p>
                    <p className="text-slate-600 font-medium flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Մանրամասն հայերեն բացատրություն յուրաքանչյուր հարցից հետո</p>
                  </div>

                  <button
                    onClick={startNewQuiz}
                    className="px-6 py-3.5 bg-[#ef4444] hover:bg-slate-900 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-2"
                  >
                    <span>Սկսել Թեստը</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : showQuizResult ? (
                // QUIZ RESULT PANEL
                <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-[0_2px_8px_rgba(0,0,0,0.01)] flex flex-col gap-6">
                  
                  <div className="text-center flex flex-col items-center gap-2.5">
                    <div className="bg-red-50 text-[#ef4444] border border-red-150 w-16 h-16 rounded-2xl flex items-center justify-center shadow-3xs font-black text-xl">
                      {quizScore}/10
                    </div>
                    <h3 className="text-2xl font-extrabold font-display text-slate-900 mt-2">
                      {quizScore >= 8 ? 'Բրավո՛, հիանալի արդյունք է:' : quizScore >= 5 ? 'Լավ է, բայց կարող ես ավելին:' : 'Անհրաժեշտ է մի փոքր էլ կրկնել տեսությունը:'}
                    </h3>
                    <p className="text-slate-500 text-xs sm:text-xs">
                      Դու պատասխանեցիր <b>{quizScore}</b> հարցի ճիշտ՝ հնարավոր 10-ից։
                    </p>
                  </div>

                  {/* Summary progress circle background */}
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col gap-3">
                    <p className="text-slate-700 text-xs font-semibold uppercase tracking-wider text-[10px] text-slate-400">Քո վիճակագրությունը՝</p>
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-3xs">
                        <span className="text-slate-400 font-medium">Ճիշտ պատասխաններ՝</span>
                        <p className="text-lg font-black text-emerald-600 mt-0.5">{quizScore} / 10 ({quizScore * 10}%)</p>
                      </div>
                      <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-3xs">
                        <span className="text-slate-400 font-medium">Սխալ պատասխաններ՝</span>
                        <p className="text-lg font-black text-rose-500 mt-0.5">{10 - quizScore}</p>
                      </div>
                    </div>
                  </div>

                  {/* Review of wrong questions with their Armenian explanations to encourage learning */}
                  {wrongAnswers.length > 0 && (
                    <div className="space-y-3.5 mt-2">
                      <h4 className="font-extrabold text-[#ef4444] text-sm flex items-center gap-1.5 font-display uppercase tracking-wider">
                        <AlertCircle className="w-4 h-4 text-[#ef4444]" />
                        <span>Վերանայենք այն հարցերը, որոնցում սխալվել ես.</span>
                      </h4>
                      <div className="space-y-3">
                        {wrongAnswers.map((q, idx) => (
                          <div key={idx} className="bg-rose-50/20 border border-rose-100 p-4 rounded-2xl flex flex-col gap-2">
                            <div>
                              <p className="font-bold text-xs text-slate-900 font-mono">
                                {q.sentence.replace('_____', `[ ${q.correctAnswer} ]`)}
                              </p>
                              <p className="text-slate-500 text-[11px] mt-1">{q.translationHy}</p>
                            </div>
                            <p className="text-slate-600 text-[11px] bg-white p-2.5 rounded-xl border border-slate-200 leading-relaxed italic">
                              💡 <b>Բացատրություն՝</b> {q.explanation}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row items-center gap-3 mt-4">
                    <button
                      onClick={startNewQuiz}
                      className="w-full py-3.5 bg-[#ef4444] hover:bg-[#d93838] text-white rounded-xl text-xs font-bold transition-all shadow-sm"
                    >
                      Անցնել նոր թեստ
                    </button>
                    <button
                      onClick={() => setQuizStarted(false)}
                      className="w-full py-3.5 bg-slate-100 text-slate-700 hover:bg-slate-250 rounded-xl text-xs font-bold transition-all border border-slate-200"
                    >
                      Վերադառնալ սկիզբ
                    </button>
                  </div>

                </div>
              ) : (
                // ACTIVE QUIZ RUNNING CARD
                <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-[0_2px_8px_rgba(0,0,0,0.01)] flex flex-col gap-5">
                  
                  {/* Status header progress info */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Հարց {currentQuestionIdx + 1}՝ 10-ից</span>
                    <div className="flex items-center gap-1.5 text-xs text-red-650 bg-red-50 px-2.5 py-1 rounded-lg font-bold border border-red-100">
                      <Flame className="w-3.5 h-3.5 fill-current" />
                      <span>Ընթացիկ միավոր՝ {quizScore}</span>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div 
                      className="bg-[#ef4444] h-1.5 rounded-full transition-all duration-300"
                      style={{ width: `${((currentQuestionIdx) / 10) * 100}%` }}
                    />
                  </div>

                  {/* Question Body */}
                  <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl flex flex-col gap-3">
                    
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Լրացրու բացատը՝</span>
                      <h3 className="font-extrabold text-slate-900 font-mono text-xl leading-relaxed mt-1 select-all">
                        {quizQuestionsList[currentQuestionIdx]?.sentence}
                      </h3>
                      <p className="text-slate-550 text-xs mt-1.5 italic">
                        {quizQuestionsList[currentQuestionIdx]?.translationHy}
                      </p>
                    </div>

                    <div className="text-right">
                      <button
                        onClick={() => speakSpanish(quizQuestionsList[currentQuestionIdx]?.sentence.replace('_____', '...'), 'quiz-speak')}
                        className="text-slate-550 hover:text-slate-800 p-1.5 bg-white border border-slate-200 rounded-lg inline-flex items-center gap-1 text-[11px]"
                        title="Արտասանել"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>լսել</span>
                      </button>
                    </div>

                  </div>

                  {/* Options List */}
                  <div className="grid grid-cols-2 gap-3">
                    {quizQuestionsList[currentQuestionIdx]?.options.map((opt) => {
                      const isSelected = selectedQuizAnswer === opt;
                      const isCorrect = opt === quizQuestionsList[currentQuestionIdx].correctAnswer;
                      const hasSubmitted = answeredState === 'submitted';

                      let btnStyle = 'border-slate-200 hover:bg-slate-50 hover:border-slate-350 text-slate-700 bg-white';
                      
                      if (hasSubmitted) {
                        if (isCorrect) {
                          btnStyle = 'bg-emerald-50 border-emerald-400 text-emerald-800 font-black';
                        } else if (isSelected) {
                          btnStyle = 'bg-rose-50 border-rose-400 text-rose-800 font-bold';
                        } else {
                          btnStyle = 'opacity-40 bg-slate-50 border-slate-150';
                        }
                      } else if (isSelected) {
                        btnStyle = 'border-slate-800 bg-slate-50 text-slate-900 font-extrabold ring-1 ring-slate-800';
                      }

                      return (
                        <button
                          key={opt}
                          disabled={hasSubmitted}
                          onClick={() => handleQuizAnswerSelection(opt)}
                          className={`w-full py-4.5 px-4 rounded-xl border text-base font-mono font-bold transition-all flex items-center justify-center gap-2 ${btnStyle}`}
                        >
                          <span>{opt}</span>
                          {hasSubmitted && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                          {hasSubmitted && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  {/* Submit / Explanations section */}
                  {answeredState === 'submitted' && (
                    <div className="bg-slate-50 p-4.5 rounded-2xl border border-slate-200 flex flex-col gap-2.5 animate-fadeIn">
                      
                      <div className="flex items-center gap-2">
                        {selectedQuizAnswer === quizQuestionsList[currentQuestionIdx].correctAnswer ? (
                          <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-emerald-150 flex items-center gap-1">
                            <Check className="w-3 h-3" /> ՃԻՇՏ Է
                          </span>
                        ) : (
                          <span className="bg-rose-50 text-rose-700 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-rose-150 flex items-center gap-1">
                            <XCircle className="w-3 h-3" /> ՍԽԱԼ Է
                          </span>
                        )}
                        <span className="text-slate-400 text-xs font-semibold">Ճիշտ պատասխանն է՝ <b className="font-mono bg-white px-1.5 py-0.5 rounded border border-slate-150 text-[#ef4444]">{quizQuestionsList[currentQuestionIdx].correctAnswer}</b></span>
                      </div>

                      <p className="text-slate-600 text-xs leading-relaxed italic border-l-2 border-slate-300 pl-3">
                        💡 <b>Ինչո՞ւ այս նախդիրը.</b> {quizQuestionsList[currentQuestionIdx].explanation}
                      </p>

                    </div>
                  )}

                  {/* Submission buttons */}
                  <div className="flex gap-2.5 mt-3 justify-end">
                    {answeredState === 'idle' ? (
                      <button
                        onClick={submitQuizAnswer}
                        disabled={!selectedQuizAnswer}
                        className="py-3 px-6 bg-slate-900 text-white hover:bg-slate-800 rounded-xl text-xs font-bold disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-xs"
                      >
                        Հաստատել պատասխանը
                      </button>
                    ) : (
                      <button
                        onClick={nextQuizQuestion}
                        className="py-3 px-6 bg-[#ef4444] hover:bg-slate-900 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1"
                      >
                        <span>{currentQuestionIdx === quizQuestionsList.length - 1 ? 'Տեսնել Արդյունքները' : 'Հաջորդ հարցը'}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                </div>
              )}

            </div>
          )}


          {/* TAB 6: SENTENCE BUILDER / SANDBOX BOARD */}
          {activeTab === 'sandbox' && (
            <div className="max-w-2xl mx-auto flex flex-col gap-6" id="sandbox-panel-view">
              
              <div className="text-center">
                <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider inline-block">Նախադասությունների Կոնստրուկտոր</span>
                <h3 className="text-xl sm:text-2xl font-bold font-display text-slate-900 mt-2">Ինտերակտիվ Սիմուլյատոր</h3>
                <p className="text-slate-500 text-xs sm:text-xs mt-1 leading-relaxed">
                  Ընտրիր ներքևի նախդիրներից այն մեկը, որը լրացնում է նախադասությունը՝ ամրապնդելով գործնական գիտելիքները:
                </p>
              </div>

              {/* Sandbox Card panel */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col gap-5">
                
                <div className="flex items-center justify-between border-b border-indigo-50 pb-3">
                  <span className="text-slate-400 text-xs">Վարժություն՝ {sandboxIdx + 1} / {sandboxExercises.length}</span>
                  <button 
                    onClick={nextSandboxExercise}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-800 bg-slate-50 border border-slate-200 px-3 py-1 rounded-lg transition-all"
                  >
                    Բաց թողնել / Հաջորդը
                  </button>
                </div>

                {/* Simulated Phrase Box */}
                <div className="bg-slate-50/70 p-5 rounded-2xl border border-slate-100 text-center flex flex-col gap-3">
                  
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Նախադասություն՝</span>
                  
                  <h3 className="font-bold text-slate-900 font-mono text-lg sm:text-xl leading-relaxed max-w-lg mx-auto">
                    {sandboxExercises[sandboxIdx].sentence.split('_____').map((part, index, array) => (
                      <React.Fragment key={index}>
                        {part}
                        {index < array.length - 1 && (
                          <span className={`inline-block px-3 py-0.5 mx-1 font-mono text-base font-black rounded-lg border-2 border-dashed ${
                            selectedSandboxOption 
                              ? sandboxIsCorrect 
                                ? 'bg-emerald-100 border-emerald-500 text-emerald-800 animate-bounce' 
                                : 'bg-rose-100 border-rose-400 text-rose-700 animate-shake' 
                              : 'bg-white border-slate-350 text-slate-300'
                          }`}>
                            {selectedSandboxOption ? selectedSandboxOption : '_____'}
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </h3>

                  <p className="text-slate-500 text-xs mt-1 leading-relaxed max-w-md mx-auto">
                    <b>Թարգմանություն՝</b> {sandboxExercises[sandboxIdx].translation}
                  </p>

                  <div className="text-right">
                    <button
                      onClick={() => speakSpanish(sandboxExercises[sandboxIdx].sentence.replace('_____', selectedSandboxOption || '...'), 'sandbox-speak')}
                      className="text-slate-400 hover:text-slate-700 p-1 text-[11px] bg-white border border-slate-200 rounded-lg inline-flex items-center gap-1"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>լսել նախադասությունը</span>
                    </button>
                  </div>

                </div>

                {/* Option blocks to select and complete */}
                <div className="flex flex-col gap-2.5">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider pl-1">Կլիկով ընտրիր ճիշտ տարբերակը՝</span>
                  <div className="grid grid-cols-2 gap-3">
                    {sandboxExercises[sandboxIdx].options.map(opt => {
                      const isSelected = selectedSandboxOption === opt;
                      const hasSelected = selectedSandboxOption !== null;

                      let btnBorder = 'border-slate-200 bg-slate-50/50 hover:bg-slate-100 text-slate-800';
                      if (isSelected) {
                        btnBorder = sandboxIsCorrect 
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-800 ring-2 ring-emerald-400' 
                          : 'bg-rose-50 border-rose-400 text-rose-800 ring-2 ring-rose-400';
                      }

                      return (
                        <button
                          key={opt}
                          disabled={hasSelected && sandboxIsCorrect === true}
                          onClick={() => handleSandboxSubmit(opt)}
                          className={`py-3.5 px-4 rounded-xl border text-sm font-mono font-bold font-sans transition-all flex items-center justify-center gap-1.5 ${btnBorder}`}
                        >
                          <span className="text-base">{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Interactive Feedback box */}
                {sandboxFeedback && (
                  <div className={`p-4 rounded-2xl border transition-all animate-fadeIn ${
                    sandboxIsCorrect 
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800' 
                      : 'bg-rose-50 border-rose-200 text-rose-700'
                  }`}>
                    <div className="flex items-start gap-2 text-xs">
                      {sandboxIsCorrect ? <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" /> : <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />}
                      <p className="leading-relaxed">{sandboxFeedback}</p>
                    </div>

                    {sandboxIsCorrect && (
                      <div className="text-right mt-3">
                        <button
                          onClick={nextSandboxExercise}
                          className="px-4 py-1.5 bg-emerald-600 text-white rounded-lg text-xs font-semibold hover:bg-emerald-700 transition"
                        >
                          Հաջորդ վարժությունը
                        </button>
                      </div>
                    )}
                  </div>
                )}

              </div>

            </div>
          )}

        </div>

      </main>

      {/* Full comprehensive static theory facts footer listing */}
      <footer className="bg-white border-t border-slate-200 mt-12 py-10" id="app-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-xs text-slate-500">
            
            <div className="flex flex-col gap-2">
              <span className="font-extrabold text-slate-800 uppercase tracking-wider">Դասական ցանկեր</span>
              <p className="leading-relaxed">
                Իսպաներենում նախդիրները չփոփոխվող խոսքի մասեր են, որոնք ապահովում են նախադասության միտքը, կապելով տարբեր իրավիճակային կետեր:
              </p>
              <p className="text-[11px] text-amber-600">
                Այս ինտերակտիվ համակարգը կառուցված է հայախոս լսարանին առավել հասկանալի ձևաչափով մատուցելու համար։
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-extrabold text-slate-800 uppercase tracking-wider">Ամենաօգտակար նախդիրների ցանկ</span>
              <div className="grid grid-cols-3 gap-1 text-[10px] font-mono select-all">
                <span>a — դեպի, ժամը</span>
                <span>en — մեջ, վրա</span>
                <span>de — -ից, պատկանելություն</span>
                <span>con — հետ, միջոցով</span>
                <span>sin — առանց</span>
                <span>para — համար, նպատակ</span>
                <span>por — պատճառով, միջոցով</span>
                <span>sobre — վրա, մասին</span>
                <span>entre — միջև</span>
                <span>hasta — մինչև</span>
                <span>desde — սկսած</span>
                <span>durante — ընթացքում</span>
              </div>
            </div>

            <div className="flex flex-col gap-2 bg-slate-50 p-3.5 rounded-xl border border-slate-150">
              <span className="font-bold text-slate-900 flex items-center gap-1 text-[11px]">
                <Info className="w-3.5 h-3.5 text-indigo-600" />
                <span>Ինչպե՞ս սովորել արդյունավետ.</span>
              </span>
              <p className="leading-relaxed text-[10px]">
                1. Կարդա՛ տեսությունը և քլիքով լսի՛ր ճիշտ արտասանությունները:
                <br/>
                2. Քարտերով (Flashcards) ստուգի՛ր ինքդ քեզ:
                <br/>
                3. Անցի՛ր Թեստը (Quiz) և գրանցի՛ր բարձր ռեկորդներ:
              </p>
              <p className="text-[10px] text-indigo-700 font-bold mt-1">Հաջողություն ենք մաղթում ուսումնառության մեջ: ¡Buena suerte!</p>
            </div>

          </div>

          <div className="border-t border-slate-200 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400">
            <p>© 2026 Preposiciones Castellanas — Spanish Prepositions Master. All rights reserved.</p>
            <p className="mt-2 sm:mt-0">Bilingual Armenian - Spanish Study Manual</p>
          </div>

        </div>
      </footer>

    </div>
  );
}
