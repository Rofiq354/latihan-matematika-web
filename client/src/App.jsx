import React, { useState } from "react";
import HomeScreen from "./components/HomeScreen";
import QuestionCountScreen from "./components/QuestionCountScreen";
import PrismaLevelsScreen from "./components/PrismaLevelsScreen";
import PrismaSubMenuScreen from "./components/PrismaSubMenuScreen";
import QuizScreen from "./components/QuizScreen";
import ResultScreen from "./components/ResultScreen";
import {
  generateMultiplicationQuestions,
  generatePrismaLevel1Questions
} from "./utils/mathUtils";

export default function App() {
  // screen: 'home' | 'mult-count' | 'prisma-levels' | 'prisma-submenu' | 'quiz' | 'result'
  const [screen, setScreen] = useState("home");
  const [activeQuizConfig, setActiveQuizConfig] = useState(null);
  const [selectedPrismaLevel, setSelectedPrismaLevel] = useState(1);
  const [questions, setQuestions] = useState([]);
  const [sessionData, setSessionData] = useState(null);

  // Mulai Latihan Perkalian
  const handleStartMultiplication = (count) => {
    const config = {
      type: "multiplication",
      label: "Perkalian 1 × 1 Digit",
      count,
      returnScreen: "mult-count"
    };
    setActiveQuizConfig(config);
    setQuestions(generateMultiplicationQuestions(count));
    setSessionData(null);
    setScreen("quiz");
  };

  // Mulai Latihan Prisma Level 1
  const handleStartPrismaSubMenu = (subMenu) => {
    const config = {
      type: "prisma",
      level: selectedPrismaLevel,
      subMenu,
      label: `Prisma Lv.${selectedPrismaLevel} • ${subMenu.title}`,
      count: subMenu.count,
      returnScreen: "prisma-submenu"
    };
    setActiveQuizConfig(config);
    setQuestions(generatePrismaLevel1Questions(subMenu.id, subMenu.count));
    setSessionData(null);
    setScreen("quiz");
  };

  // Ulangi sesi yang sama
  const handleRetry = () => {
    if (!activeQuizConfig) return;
    if (activeQuizConfig.type === "multiplication") {
      handleStartMultiplication(activeQuizConfig.count);
    } else if (activeQuizConfig.type === "prisma") {
      handleStartPrismaSubMenu(activeQuizConfig.subMenu);
    }
  };

  const handleFinishQuiz = (data) => {
    setSessionData(data);
    setScreen("result");
  };

  return (
    <main className="app-shell">
      <header className="app-header">
        <div className="brand-badge">Latihan Matematika</div>
        <h1>Berhitung Cepat</h1>
        <p className="subtitle">
          Asah kecepatan dan ketepatan berhitung dasar secara bertahap.
        </p>
      </header>

      {screen === "home" && (
        <HomeScreen
          onSelectPrisma={() => setScreen("prisma-levels")}
          onSelectMultiplication={() => setScreen("mult-count")}
        />
      )}

      {screen === "mult-count" && (
        <QuestionCountScreen
          onStartQuiz={handleStartMultiplication}
          onBack={() => setScreen("home")}
        />
      )}

      {screen === "prisma-levels" && (
        <PrismaLevelsScreen
          onSelectLevel={(lvl) => {
            setSelectedPrismaLevel(lvl);
            setScreen("prisma-submenu");
          }}
          onBack={() => setScreen("home")}
        />
      )}

      {screen === "prisma-submenu" && (
        <PrismaSubMenuScreen
          level={selectedPrismaLevel}
          onSelectSubMenu={handleStartPrismaSubMenu}
          onBack={() => setScreen("prisma-levels")}
        />
      )}

      {screen === "quiz" && activeQuizConfig && (
        <QuizScreen
          modeLabel={activeQuizConfig.label}
          questions={questions}
          onFinish={handleFinishQuiz}
          onQuit={() => setScreen(activeQuizConfig.returnScreen)}
        />
      )}

      {screen === "result" && sessionData && activeQuizConfig && (
        <ResultScreen
          modeLabel={activeQuizConfig.label}
          sessionData={sessionData}
          onRetry={handleRetry}
          onBackHome={() => setScreen("home")}
        />
      )}
    </main>
  );
}