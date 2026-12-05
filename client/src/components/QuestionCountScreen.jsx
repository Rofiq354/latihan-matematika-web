import React from "react";

const QUESTION_OPTIONS = [10, 20, 30, 40, 50];

export default function QuestionCountScreen({ onStartQuiz, onBack }) {
  return (
    <section className="card" aria-labelledby="count-heading">
      <div className="screen-topbar">
        <span className="pill">Latihan Perkalian (1 x 1 Digit)</span>
        <button type="button" className="btn btn-ghost" onClick={onBack}>
          ← Kembali
        </button>
      </div>

      <h2 id="count-heading" className="section-title">
        Pilih Jumlah Soal
      </h2>

      <div className="count-grid">
        {QUESTION_OPTIONS.map((count) => (
          <button
            key={count}
            type="button"
            className="count-card"
            onClick={() => onStartQuiz(count)}
          >
            <strong className="count-number">{count}</strong>
            <span className="count-label">Soal</span>
          </button>
        ))}
      </div>
    </section>
  );
}