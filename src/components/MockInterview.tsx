import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Mic,
  MicOff,
  Sparkles,
  Send,
  Award,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  ArrowRight,
  ArrowLeft,
  Volume2,
  Square,
  Layers,
  Check,
  RefreshCw,
  Trophy,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';
import {
  getMockInterviewPackForRole,
  RoleInterviewQuestion,
} from '../data/roleInterviewQuestions';
import { InterviewRecord, InterviewEvaluation } from '../types';

export const MockInterview: React.FC = () => {
  const { profile, addInterviewRecord } = useApp();

  // Directly load questions and rounds specifically tailored for the selected role
  const rolePack = useMemo(() => {
    return getMockInterviewPackForRole(profile.targetRole);
  }, [profile.targetRole]);

  const [selectedQuestionIndex, setSelectedQuestionIndex] = useState<number>(0);
  const [answerText, setAnswerText] = useState<string>('');
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [currentEvaluation, setCurrentEvaluation] = useState<InterviewEvaluation | null>(null);
  const [speechSupported, setSpeechSupported] = useState<boolean>(false);
  const [showKeypointsHint, setShowKeypointsHint] = useState<boolean>(false);

  // Audio / SpeechSynthesis states
  const [isSpeakingQuestion, setIsSpeakingQuestion] = useState<boolean>(false);
  const [isSpeakingModelAnswer, setIsSpeakingModelAnswer] = useState<boolean>(false);

  // Speech Recognition Reference
  const recognitionRef = useRef<any>(null);
  const questionCardRef = useRef<HTMLDivElement>(null);

  // When selected role changes, reset question index to 0
  useEffect(() => {
    setSelectedQuestionIndex(0);
    setAnswerText('');
    setCurrentEvaluation(null);
    setShowKeypointsHint(false);
  }, [profile.targetRole]);

  const totalQuestions = rolePack.questions.length;
  const isFinished = totalQuestions > 0 && selectedQuestionIndex >= totalQuestions;
  const activeQuestion: RoleInterviewQuestion | undefined = rolePack.questions[selectedQuestionIndex];

  // Stop any active speech synthesis
  const stopAllSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeakingQuestion(false);
      setIsSpeakingModelAnswer(false);
    }
  };

  // Text-to-speech speaker
  const speakText = (text: string, type: 'question' | 'modelAnswer') => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    if (
      (type === 'question' && isSpeakingQuestion) ||
      (type === 'modelAnswer' && isSpeakingModelAnswer)
    ) {
      stopAllSpeech();
      return;
    }

    stopAllSpeech();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const englishVoice =
      voices.find((v) => v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('Google'))) ||
      voices.find((v) => v.lang.startsWith('en'));

    if (englishVoice) {
      utterance.voice = englishVoice;
    }

    if (type === 'question') {
      setIsSpeakingQuestion(true);
      utterance.onend = () => setIsSpeakingQuestion(false);
      utterance.onerror = () => setIsSpeakingQuestion(false);
    } else {
      setIsSpeakingModelAnswer(true);
      utterance.onend = () => setIsSpeakingModelAnswer(false);
      utterance.onerror = () => setIsSpeakingModelAnswer(false);
    }

    window.speechSynthesis.speak(utterance);
  };

  // Initialize Speech Recognition for microphone input
  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (SpeechRecognition) {
      setSpeechSupported(true);
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event: any) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setAnswerText((prev) => (prev ? prev + ' ' + transcript : transcript));
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsRecording(false);
      };

      recognition.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const toggleRecording = () => {
    if (!speechSupported || !recognitionRef.current) return;

    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsRecording(true);
      } catch (e) {
        console.error('Speech error:', e);
      }
    }
  };

  // Submit and evaluate answer
  const handleEvaluate = async () => {
    if (!answerText.trim() || answerText.trim().length < 5 || !activeQuestion) return;

    if (isRecording && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsRecording(false);
    }

    setIsEvaluating(true);
    setCurrentEvaluation(null);

    try {
      const res = await fetch('/api/gemini/evaluate-interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: rolePack.normalizedRole,
          question: activeQuestion.question,
          questionType: activeQuestion.category === 'Technical' ? 'technical' : 'hr',
          studentAnswer: answerText,
        }),
      });

      const data = await res.json();
      const evalResult: InterviewEvaluation = data.evaluation;

      setCurrentEvaluation(evalResult);

      if (evalResult.score >= 80) {
        try {
          confetti({ particleCount: 60, spread: 60, origin: { y: 0.6 } });
        } catch {}
      }

      const newRecord: InterviewRecord = {
        id: `int_${Date.now()}`,
        timestamp: new Date().toISOString(),
        role: rolePack.normalizedRole,
        question: activeQuestion.question,
        category: activeQuestion.category,
        difficulty: activeQuestion.difficulty,
        studentAnswer: answerText,
        evaluation: evalResult,
      };

      addInterviewRecord(newRecord);
    } catch (err) {
      console.error('Evaluation failed:', err);
      // Fallback local evaluation
      const words = answerText.trim().split(/\s+/).length;
      const matchedCount = activeQuestion.expectedKeypoints.filter((kp) =>
        answerText.toLowerCase().includes(kp.toLowerCase())
      ).length;
      const calcScore = Math.min(
        100,
        Math.max(
          50,
          Math.round(
            55 +
              (matchedCount / Math.max(1, activeQuestion.expectedKeypoints.length)) * 35 +
              (words > 25 ? 10 : 0)
          )
        )
      );
      const fallbackEval: InterviewEvaluation = {
        score: calcScore,
        verdict: calcScore >= 80 ? 'Outstanding' : calcScore >= 65 ? 'Good' : 'Needs Improvement',
        technicalAccuracy: `Evaluated ${matchedCount} of ${activeQuestion.expectedKeypoints.length} expected concepts.`,
        communicationClarity:
          words > 30
            ? 'Structured response with good technical vocabulary.'
            : 'Concise answer. Elaborate with more technical depth.',
        missingConcepts: activeQuestion.expectedKeypoints.filter(
          (kp) => !answerText.toLowerCase().includes(kp.toLowerCase())
        ),
        strengths: ['Addressed the interviewer prompt directly'],
        modelAnswer: activeQuestion.modelAnswer || 'Exemplary recruiter answer.',
      };
      setCurrentEvaluation(fallbackEval);
    } finally {
      setIsEvaluating(false);
    }
  };

  // Move to Next Question
  const handleNextQuestion = () => {
    stopAllSpeech();
    if (isRecording && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsRecording(false);
    }
    setAnswerText('');
    setCurrentEvaluation(null);
    setShowKeypointsHint(false);
    setSelectedQuestionIndex((prev) => prev + 1);

    if (questionCardRef.current) {
      questionCardRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Move to Previous Question
  const handlePrevQuestion = () => {
    stopAllSpeech();
    if (isRecording && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsRecording(false);
    }
    setAnswerText('');
    setCurrentEvaluation(null);
    setShowKeypointsHint(false);
    setSelectedQuestionIndex((prev) => Math.max(0, prev - 1));

    if (questionCardRef.current) {
      questionCardRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRestart = () => {
    stopAllSpeech();
    setSelectedQuestionIndex(0);
    setAnswerText('');
    setCurrentEvaluation(null);
    setShowKeypointsHint(false);
  };

  const wordCount = answerText.trim() ? answerText.trim().split(/\s+/).length : 0;

  return (
    <div className="space-y-6 max-w-4xl mx-auto transition-colors duration-200">
      {/* SESSION COMPLETE SCREEN */}
      {isFinished ? (
        <div className="bg-white dark:bg-slate-900 p-8 sm:p-12 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm text-center space-y-6 transition-colors">
          <div className="w-20 h-20 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-md">
            <Trophy className="w-10 h-10" />
          </div>
          <div className="space-y-2 max-w-md mx-auto">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">
              Outstanding! Round Completed 🎉
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              You have answered all {totalQuestions} questions in this {rolePack.normalizedRole} interview session.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={handleRestart}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Practice Again from Question 1</span>
            </button>
          </div>
        </div>
      ) : activeQuestion ? (
        /* MAIN SINGLE QUESTION & ANSWER STAGE (NO SIDE QUESTIONS) - COMBINED IN ONE CARD */
        <div className="space-y-6" ref={questionCardRef}>
          {/* Unified Question & Answer Card */}
          <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6 transition-colors">
            {/* 1. Meta Tags: Round, Category, Difficulty & Speaker */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {activeQuestion.roundTitle && (
                  <span className="px-3 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 font-bold text-xs border border-indigo-100 dark:border-indigo-800 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    {activeQuestion.roundTitle}
                  </span>
                )}
                <span className="px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold">
                  {activeQuestion.category}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-md text-xs font-semibold ${
                    activeQuestion.difficulty === 'Easy'
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                      : activeQuestion.difficulty === 'Medium'
                      ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                      : 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                  }`}
                >
                  {activeQuestion.difficulty}
                </span>
              </div>

              {/* Text-To-Speech Speaker Button */}
              <button
                type="button"
                onClick={() => speakText(activeQuestion.question, 'question')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  isSpeakingQuestion
                    ? 'bg-amber-500 text-white animate-pulse shadow-md'
                    : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700'
                }`}
                title="Listen to interviewer speak this question aloud"
              >
                {isSpeakingQuestion ? (
                  <>
                    <Square className="w-3.5 h-3.5 fill-current" />
                    <span>Stop Audio</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    <span>Listen to Question</span>
                  </>
                )}
              </button>
            </div>

            {/* The Interview Question */}
            <div className="space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Interviewer Question:
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-snug">
                &ldquo;{activeQuestion.question}&rdquo;
              </h3>
            </div>

            {/* Expected Keypoints Collapsible Hint */}
            {activeQuestion.expectedKeypoints && activeQuestion.expectedKeypoints.length > 0 && (
              <div>
                <button
                  type="button"
                  onClick={() => setShowKeypointsHint(!showKeypointsHint)}
                  className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 flex items-center gap-1 cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>{showKeypointsHint ? 'Hide expected key concepts' : 'Need a hint? View expected key concepts'}</span>
                </button>
                {showKeypointsHint && (
                  <div className="mt-2.5 p-3 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/60 space-y-1.5 transition-all">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                      Key Topics Recruiters Look For:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeQuestion.expectedKeypoints.map((kp, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-800 text-indigo-900 dark:text-indigo-200 text-xs font-medium border border-indigo-200 dark:border-indigo-800 shadow-2xs"
                        >
                          ✓ {kp}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Seamless Divider between Question and Answer */}
            <div className="border-t border-slate-200/80 dark:border-slate-800 pt-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
                    <span>Your Answer</span>
                    <span className="text-xs font-normal text-slate-400">
                      (Record voice or write below)
                    </span>
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Speak into your microphone or type your response. Both work together!
                  </p>
                </div>

                {/* Voice Record Toggle Button */}
                {speechSupported ? (
                  <button
                    type="button"
                    onClick={toggleRecording}
                    className={`px-4 py-2.5 rounded-2xl font-bold text-xs flex items-center gap-2 shadow-md transition-all cursor-pointer ${
                      isRecording
                        ? 'bg-rose-600 text-white animate-pulse ring-4 ring-rose-200 dark:ring-rose-950'
                        : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                    }`}
                  >
                    {isRecording ? (
                      <>
                        <MicOff className="w-4 h-4 animate-bounce" />
                        <span>Recording... (Click to Stop)</span>
                      </>
                    ) : (
                      <>
                        <Mic className="w-4 h-4" />
                        <span>Record Voice Answer</span>
                      </>
                    )}
                  </button>
                ) : (
                  <span className="text-[11px] text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg">
                    Mic requires Chrome/Edge
                  </span>
                )}
              </div>

              {/* Pulsing Recording Audio Indicator when live recording */}
              {isRecording && (
                <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 flex items-center justify-between gap-3 text-rose-700 dark:text-rose-300 text-xs font-semibold animate-pulse">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-600 animate-ping"></span>
                    <span>Listening to your voice... Speak clearly into your mic.</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="w-1 h-3 bg-rose-500 animate-bounce"></span>
                    <span className="w-1 h-5 bg-rose-500 animate-bounce delay-75"></span>
                    <span className="w-1 h-2 bg-rose-500 animate-bounce delay-150"></span>
                    <span className="w-1 h-4 bg-rose-500 animate-bounce delay-100"></span>
                  </div>
                </div>
              )}

              {/* Answer Textarea */}
              <div className="relative">
                <textarea
                  value={answerText}
                  onChange={(e) => setAnswerText(e.target.value)}
                  placeholder="Type your answer here, or click 'Record Voice Answer' above to dictate your response in real-time..."
                  rows={6}
                  className="w-full p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm leading-relaxed outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white dark:focus:bg-slate-900 transition-all font-sans"
                />
                <div className="absolute bottom-3 right-3 text-[11px] text-slate-400 font-mono">
                  {wordCount} words
                </div>
              </div>

              {/* Action Bar inside Card */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrevQuestion}
                    disabled={selectedQuestionIndex === 0}
                    className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold transition-all disabled:opacity-40 flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAnswerText('')}
                    disabled={!answerText}
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer disabled:opacity-30"
                    title="Clear response"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleEvaluate}
                  disabled={isEvaluating || !answerText.trim() || answerText.trim().length < 5}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs shadow-md hover:shadow-lg transition-all flex items-center gap-2 disabled:opacity-40 cursor-pointer"
                >
                  {isEvaluating ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-white" />
                      <span>Evaluating with Gemini AI...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-amber-300" />
                      <span>Submit & Evaluate with Gemini AI</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* 3. Real-Time Evaluation Result & NEXT QUESTION BUTTON */}
          {currentEvaluation && (
            <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border-2 border-indigo-200 dark:border-indigo-900/80 shadow-lg space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300 transition-colors">
              {/* Score & Verdict Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl shadow-md ${
                      currentEvaluation.score >= 80
                        ? 'bg-emerald-500 text-white'
                        : currentEvaluation.score >= 60
                        ? 'bg-amber-500 text-white'
                        : 'bg-rose-500 text-white'
                    }`}
                  >
                    {currentEvaluation.score}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Interview Score
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[11px] font-extrabold ${
                          currentEvaluation.score >= 80
                            ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300'
                            : currentEvaluation.score >= 60
                            ? 'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300'
                            : 'bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-300'
                        }`}
                      >
                        {currentEvaluation.verdict}
                      </span>
                    </div>
                    <h4 className="text-lg font-extrabold text-slate-900 dark:text-white mt-0.5">
                      {currentEvaluation.score >= 80
                        ? 'Excellent Technical Response! 🎯'
                        : currentEvaluation.score >= 60
                        ? 'Solid Foundation, Minor Refinements Needed 💡'
                        : 'Key Technical Details Missing — Review Below ⚠️'}
                    </h4>
                  </div>
                </div>

                {/* Big Proceed to Next Question Button */}
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer self-start sm:self-auto shrink-0"
                >
                  <span>Next Question</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Assessment Breakdown: Accuracy & Communication */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 space-y-1.5">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    Technical Accuracy
                  </span>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {currentEvaluation.technicalAccuracy}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 space-y-1.5">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                    Communication & Clarity
                  </span>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {currentEvaluation.communicationClarity}
                  </p>
                </div>
              </div>

              {/* Strengths & Missing Concepts */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentEvaluation.strengths && currentEvaluation.strengths.length > 0 && (
                  <div className="p-4 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-900/60 space-y-2">
                    <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                      <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      Key Strengths Identified
                    </span>
                    <ul className="text-xs text-emerald-900 dark:text-emerald-200 space-y-1">
                      {currentEvaluation.strengths.map((str, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-emerald-600 font-bold">•</span>
                          <span>{str}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {currentEvaluation.missingConcepts && currentEvaluation.missingConcepts.length > 0 && (
                  <div className="p-4 rounded-2xl bg-rose-50/60 dark:bg-rose-950/40 border border-rose-200/60 dark:border-rose-900/60 space-y-2">
                    <span className="text-xs font-bold text-rose-800 dark:text-rose-300 flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                      Concepts to Mention Next Time
                    </span>
                    <ul className="text-xs text-rose-900 dark:text-rose-200 space-y-1">
                      {currentEvaluation.missingConcepts.map((mis, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-rose-600 font-bold">•</span>
                          <span>{mis}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Recruiter Model Answer */}
              {currentEvaluation.modelAnswer && (
                <div className="p-5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-indigo-900 dark:text-indigo-200 flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                      Recruiter Benchmark Model Answer
                    </span>
                    <button
                      type="button"
                      onClick={() => speakText(currentEvaluation.modelAnswer, 'modelAnswer')}
                      className={`px-3 py-1 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                        isSpeakingModelAnswer
                          ? 'bg-amber-500 text-white animate-pulse'
                          : 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100'
                      }`}
                    >
                      {isSpeakingModelAnswer ? (
                        <>
                          <Square className="w-3 h-3 fill-current" />
                          <span>Stop</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5 text-indigo-600" />
                          <span>Listen to Model Answer</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-mono bg-white/70 dark:bg-slate-900/70 p-3.5 rounded-xl border border-indigo-100 dark:border-indigo-900/40 whitespace-pre-line">
                    {currentEvaluation.modelAnswer}
                  </p>
                </div>
              )}

              {/* Bottom Next Question Callout */}
              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Ready to test the next interview scenario?
                </span>
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>Display Next Question</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl text-center text-slate-400 text-xs">
          No interview questions found for this language yet.
        </div>
      )}
    </div>
  );
};
