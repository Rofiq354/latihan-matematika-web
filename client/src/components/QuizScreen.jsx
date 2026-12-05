import React, { useState, useEffect, useRef } from "react";
import { formatDuration } from "../utils/mathUtils";

const FEEDBACK_DELAY_MS = 450;

export default function QuizScreen({ modeLabel, questions, onFinish, onQuit }) {
  const totalQuestions = questions.length;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [results, setResults] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [feedback, setFeedback] = useState(null); // { type: 'correct' | 'wrong', text: string }
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);

  const sessionStartRef = useRef(performance.now());
  const questionStartRef = useRef(performance.now());
  const inputRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedMs(performance.now() - sessionStartRef.current);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isTransitioning && inputRef.current) {
      inputRef.current.focus();
    }
  }, [currentIndex, isTransitioning]);

  const currentQuestion = questions[currentIndex];
  const progressPercent = ((currentIndex + 1) / totalQuestions) * 100;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isTransitioning) return;

    const trimmed = inputValue.trim();
    if (trimmed === "") {
      inputRef.current?.focus();
      return;
    }

    const userAnswer = Number(trimmed);
    if (!Number.isFinite(userAnswer)) {
      inputRef.current?.focus();
      return;
    }

    setIsTransitioning(true);
    const durationMs = performance.now() - questionStartRef.current;
    const isCorrect = userAnswer === currentQuestion.answer;
    const nextCorrectCount = isCorrect ? correctCount + 1 : correctCount;

    if (isCorrect) {
      setCorrectCount(nextCorrectCount);
      setFeedback({ type: "correct", text: "Benar!" });
    } else {
      setFeedback({
        type: "wrong",
        text: `Salah. Jawaban benar: ${currentQuestion.answer}`
      });
    }

    const updatedResults = [
      ...results,
      {
        question: currentQuestion.text,
        correctAnswer: currentQuestion.answer,
        userAnswer,
        isCorrect,
        durationMs
      }
    ];
    setResults(updatedResults);

    setTimeout(() => {
      const nextIndex = currentIndex + 1;
      if (nextIndex >= totalQuestions) {
        const totalElapsedMs = performance.now() - sessionStartRef.current;
        onFinish({
          totalQuestions,
          correctCount: nextCorrectCount,
          totalElapsedMs,
          results: updatedResults
        });
      } else {
        setCurrentIndex(nextIndex);
        setInputValue("");
        setFeedback(null);
        setIsTransitioning(false);
        questionStartRef.current = performance.now();
      }
    }, FEEDBACK_DELAY_MS);
  };

  return (
    <section className="card" aria-live="polite">
      <div className="quiz-topbar">
        <span className="pill">{modeLabel}</span>
        <div className="quiz-metrics">
          <span className="metric-chip">
            Soal {currentIndex + 1} / {totalQuestions}
          </span>
          <span className="metric-chip">Benar: {correctCount}</span>
          <span className="metric-chip timer-chip" aria-label="Waktu berjalan">
            {formatDuration(elapsedMs)}
          </span>
        </div>
      </div>

      <div className="progress-track" aria-hidden="true">
        <div
          className="progress-fill"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="question-stage">
        <div
          className={`question-expression ${
            currentQuestion.text.length > 14 ? "is-chained" : ""
          }`}
        >
          {currentQuestion.text} = ?
        </div>

        <form className="answer-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="answer-input" className="sr-only">
            Jawaban Anda
          </label>
          <input
            ref={inputRef}
            id="answer-input"
            type="number"
            inputMode="numeric"
            autoComplete="off"
            placeholder="Ketik jawaban..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isTransitioning}
            required
          />
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isTransitioning}
          >
            Jawab
          </button>
        </form>

        <p
          className={`feedback-banner ${
            feedback
              ? feedback.type === "correct"
                ? "is-correct"
                : "is-wrong"
              : ""
          }`}
          role="status"
        >
          {feedback ? feedback.text : ""}
        </p>
      </div>

      <div className="quiz-footer">
        <button type="button" className="btn btn-ghost" onClick={onQuit}>
          Batalkan Sesi
        </button>
      </div>
    </section>
  );
}