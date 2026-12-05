import React from "react";

export default function HomeScreen({ onSelectPrisma, onSelectMultiplication }) {
  return (
    <section className="card" aria-labelledby="setup-heading">
      <h2 id="setup-heading" className="section-title">
        Pilih Menu Belajar
      </h2>

      <div className="menu-grid">
        <button
          type="button"
          className="menu-card"
          onClick={onSelectPrisma}
        >
          <span className="mode-symbol" aria-hidden="true">✋</span>
          <span className="mode-info">
            <span className="mode-name">Prisma</span>
            <span className="mode-desc">Hitung cepat jari Level 1 – 10</span>
          </span>
        </button>

        <button
          type="button"
          className="menu-card"
          onClick={onSelectMultiplication}
        >
          <span className="mode-symbol" aria-hidden="true">×</span>
          <span className="mode-info">
            <span className="mode-name">Latihan Perkalian</span>
            <span className="mode-desc">Perkalian dasar 1 digit × 1 digit</span>
          </span>
        </button>
      </div>
    </section>
  );
}