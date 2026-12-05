import React from "react";
import {
  formatDuration,
  formatSeconds,
  getGradeLabel
} from "../utils/mathUtils";

export default function ResultScreen({ modeLabel, sessionData, onRetry, onBackHome }) {
  const { totalQuestions, correctCount, totalElapsedMs, results } = sessionData;
  const accuracy = Math.round((correctCount / totalQuestions) * 100);
  const avgMs = totalElapsedMs / totalQuestions;

  return (
    <section className="card" aria-labelledby="result-heading">
      <div className="result-header">
        <div>
          <span className="pill">{modeLabel} ({totalQuestions} Soal)</span>
          <h2 id="result-heading" className="section-title">
            Hasil Sesi
          </h2>
        </div>
        <div className="result-grade">
          {getGradeLabel(correctCount, totalQuestions)}
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-box">
          <span className="stat-label">Skor Akhir</span>
          <strong className="stat-value">
            {correctCount} / {totalQuestions}
          </strong>
        </div>
        <div className="stat-box">
          <span className="stat-label">Akurasi</span>
          <strong className="stat-value">{accuracy}%</strong>
        </div>
        <div className="stat-box">
          <span className="stat-label">Total Waktu</span>
          <strong className="stat-value">{formatDuration(totalElapsedMs)}</strong>
        </div>
        <div className="stat-box">
          <span className="stat-label">Rata-rata / Soal</span>
          <strong className="stat-value">{formatSeconds(avgMs)}</strong>
        </div>
      </div>

      <div className="review-section">
        <h3 className="review-title">Ringkasan Jawaban</h3>
        <ul className="review-list">
          {results.map((item, index) => (
            <li key={index} className="review-item">
              <div className="review-left">
                <span className="review-index">#{index + 1}</span>
                <span className="review-question">
                  {item.question} = {item.correctAnswer}
                </span>
              </div>
              <div className="review-right">
                <span className="review-answer">
                  Jawaban: {item.userAnswer} ({formatSeconds(item.durationMs)})
                </span>
                <span
                  className={`review-badge ${
                    item.isCorrect ? "correct" : "wrong"
                  }`}
                >
                  {item.isCorrect ? "Benar" : "Salah"}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="result-actions">
        <button type="button" className="btn btn-primary" onClick={onRetry}>
          Ulangi ({totalQuestions} Soal)
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onBackHome}
        >
          Menu Utama
        </button>
      </div>
    </section>
  );
}