
import React, { useState, useCallback, useEffect } from 'react';
import { useUser } from './contexts/UserContext';
import Login from './components/Login';
import Header from './components/Header';
import UpgradeModal from './components/UpgradeModal';
import TopicInput from './components/TopicInput';
import QuizComponent from './components/Quiz';
import Results from './components/Results';
import { generateQuiz } from './services/geminiService';
import type { Quiz, QuizState } from './types';

const App: React.FC = () => {
    const { user, isTrialActive, upgradeToPro } = useUser();
    const [quizState, setQuizState] = useState<QuizState>('idle');
    const [quizData, setQuizData] = useState<Quiz | null>(null);
    const [userAnswers, setUserAnswers] = useState<(number | null)[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [topic, setTopic] = useState<string>('');
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);
    const [showLoginModal, setShowLoginModal] = useState(false);
    const [guestQuizCount, setGuestQuizCount] = useState(0);

    useEffect(() => {
        // Sync guest count from local storage on initial load
        if (!user || !user.isLoggedIn) {
            const count = parseInt(localStorage.getItem('guestQuizCount') || '0', 10);
            setGuestQuizCount(count);
        }
    }, [user]);

    const handleGenerateQuiz = useCallback(async (newTopic: string) => {
        if (user && user.isLoggedIn) {
            const trialStillActive = isTrialActive();
            if (!user.isPro && !trialStillActive) {
                setShowUpgradeModal(true);
                return;
            }
        } else {
            // Guest user logic
            if (guestQuizCount >= 3) {
                setShowLoginModal(true);
                return;
            }
        }

        setQuizState('loading');
        setError(null);
        setQuizData(null);
        setTopic(newTopic);
        try {
            const data = await generateQuiz(newTopic);
            setQuizData(data);
            setUserAnswers(new Array(data.questions.length).fill(null));
            setQuizState('active');
            
            // If it was a guest, increment their count
            if (!user || !user.isLoggedIn) {
                const newCount = guestQuizCount + 1;
                localStorage.setItem('guestQuizCount', newCount.toString());
                setGuestQuizCount(newCount);
            }

        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
            setQuizState('idle');
        }
    }, [user, isTrialActive, guestQuizCount]);
    
    const handleUpgrade = () => {
        upgradeToPro();
        setShowUpgradeModal(false);
    };

    const handleSelectAnswer = (questionIndex: number, answerIndex: number) => {
        setUserAnswers(prevAnswers => {
            const newAnswers = [...prevAnswers];
            newAnswers[questionIndex] = answerIndex;
            return newAnswers;
        });
    };

    const handleSubmit = () => {
        setQuizState('submitted');
    };

    const handleTryAgain = () => {
        setQuizState('idle');
        setQuizData(null);
        setUserAnswers([]);
        setError(null);
        setTopic('');
    };

    const renderContent = () => {
        switch (quizState) {
            case 'loading':
            case 'idle':
                return <TopicInput onGenerate={handleGenerateQuiz} isLoading={quizState === 'loading'} />;
            case 'active':
                if (!quizData) return null;
                return (
                    <div className="w-full">
                         <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 text-center capitalize">{topic} Quiz</h2>
                        <QuizComponent
                            quizData={quizData}
                            userAnswers={userAnswers}
                            submitted={false}
                            onSelectAnswer={handleSelectAnswer}
                            onSubmit={handleSubmit}
                        />
                    </div>
                );
            case 'submitted':
                if (!quizData) return null;
                 return (
                    <div className="w-full">
                        <Results quizData={quizData} userAnswers={userAnswers} onTryAgain={handleTryAgain} />
                        <div className="my-8 h-px bg-slate-700"></div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 text-center capitalize">Review Your Answers</h2>
                        <QuizComponent
                            quizData={quizData}
                            userAnswers={userAnswers}
                            submitted={true}
                            onSelectAnswer={() => {}}
                            onSubmit={() => {}}
                        />
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <>
            <Login 
                isOpen={showLoginModal}
                onClose={() => setShowLoginModal(false)}
            />
            <UpgradeModal 
                isOpen={showUpgradeModal} 
                onClose={() => setShowUpgradeModal(false)}
                onUpgrade={handleUpgrade}
            />
            <div className="min-h-screen bg-slate-900 text-white font-sans flex flex-col items-center p-4 sm:p-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900 to-sky-900/50"></div>
                <div className="z-10 w-full max-w-5xl flex flex-col items-center flex-grow">
                     <Header 
                        onUpgradeClick={() => setShowUpgradeModal(true)} 
                        onLoginClick={() => setShowLoginModal(true)}
                        guestQuizCount={guestQuizCount}
                     />
                    <main className="w-full flex flex-col items-center justify-center flex-grow">
                        {error && (
                            <div className="w-full max-w-xl bg-red-500/20 border border-red-500 text-red-200 p-4 rounded-lg mb-8 text-center" role="alert">
                                <p className="font-bold">Error</p>
                                <p>{error}</p>
                            </div>
                        )}
                        
                        {renderContent()}
                    </main>
                    <footer className="z-10 text-center text-slate-500 mt-12 pb-4">
                        <p>Powered by the Google Gemini API.</p>
                    </footer>
                </div>
            </div>
        </>
    );
};

export default App;
