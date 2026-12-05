import React from "react";

const LEVELS = Array.from({ length: 10 }, (_, i) => i + 1);

export default function PrismaLevelsScreen({ onSelectLevel, onBack }) {
  return (
    <section className="card" aria-labelledby="prisma-levels-heading">
      <div className="screen-topbar">
        <span className="pill">Metode Prisma (Kalkulator Tangan)</span>
        <button type="button" className="btn btn-ghost" onClick={onBack}>
          ← Kembali
        </button>
      </div>

      <h2 id="prisma-levels-heading" className="section-title">
        Pilih Level Prisma
      </h2>

      <div className="level-grid">
        {LEVELS.map((level) => {
          const isUnlocked = level === 1;
          return (
            <button
              key={level}
              type="button"
              className={`level-card ${!isUnlocked ? "is-disabled" : ""}`}
              disabled={!isUnlocked}
              onClick={() => isUnlocked && onSelectLevel(level)}
            >
              <span className="level-number">Level {level}</span>
              <span className="level-status">
                {isUnlocked ? "1 Tangan (Dasar)" : "Segera Hadir"}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}