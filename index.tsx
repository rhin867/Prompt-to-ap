
import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import Layout from './components/Layout';
import FileUploader from './components/FileUploader';
import CBTInterface from './components/CBTInterface';
import AnalysisDashboard from './components/AnalysisDashboard';
import { AppView, TestSession, Subject, QuestionStatus } from './types';
import { MOCK_QUESTIONS } from './constants';
import { parsePDFToQuestions } from './services/geminiService';

const App = () => {
  const [view, setView] = useState<AppView>(AppView.LANDING);
  const [session, setSession] = useState<TestSession | null>(null);
  const [loadingMsg, setLoadingMsg] = useState('Parsing PDF...');

  const handleUpload = async (base64: string) => {
    setView(AppView.PROCESSING);
    setLoadingMsg("AI is reading your PDF and building the exam...");
    try {
      const parsedQuestions = await parsePDFToQuestions(base64);
      const newSession: TestSession = {
        metadata: {
          title: "Custom PDF Mock Test",
          type: 'JEE_MAIN',
          totalMarks: 300,
          duration: 180
        },
        questions: parsedQuestions.length > 0 ? parsedQuestions : MOCK_QUESTIONS,
        currentQuestionIndex: 0
      };
      setSession(newSession);
      setView(AppView.EXAM);
    } catch (err) {
      console.error(err);
      // Fallback to mock for demo purposes if API fails
      const fallback: TestSession = {
        metadata: { title: "JEE Main Full Test", type: 'JEE_MAIN', totalMarks: 300, duration: 180 },
        questions: MOCK_QUESTIONS,
        currentQuestionIndex: 0
      };
      setSession(fallback);
      setView(AppView.EXAM);
    }
  };

  const handleFinish = (finalSession: TestSession) => {
    setSession({ ...finalSession, endTime: Date.now() });
    setView(AppView.ANALYSIS);
  };

  return (
    <Layout>
      {view === AppView.LANDING && <FileUploader onUpload={handleUpload} />}
      
      {view === AppView.PROCESSING && (
        <div className="flex flex-col items-center justify-center h-full gap-6 px-4 text-center">
          <div className="w-24 h-24 border-4 border-t-[#bf00ff] border-gray-800 rounded-full animate-spin"></div>
          <h2 className="text-2xl font-bold neon-purple animate-pulse">{loadingMsg}</h2>
          <p className="text-gray-500 max-w-md">Our AI is extracting equations, diagrams, and structuring the question palette just like the NTA server.</p>
        </div>
      )}

      {view === AppView.EXAM && session && (
        <CBTInterface session={session} onFinish={handleFinish} />
      )}

      {view === AppView.ANALYSIS && session && (
        <AnalysisDashboard session={session} />
      )}
    </Layout>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
