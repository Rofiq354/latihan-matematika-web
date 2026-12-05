import React from "react";

const SUB_MENUS = [
  {
    id: "addition",
    symbol: "+",
    title: "Pertambahan",
    desc: "Buka jari berantai (10 Soal)",
    count: 10
  },
  {
    id: "subtraction",
    symbol: "−",
    title: "Pengurangan",
    desc: "Tutup jari berantai (10 Soal)",
    count: 10
  },
  {
    id: "mixed",
    symbol: "±",
    title: "Campuran",
    desc: "Kombinasi buka & tutup jari (10 Soal)",
    count: 10
  },
  {
    id: "test",
    symbol: "★",
    title: "Test Level",
    desc: "Ujian kelulusan level (50 Soal)",
    count: 50
  }
];

export default function PrismaSubMenuScreen({
  level,
  onSelectSubMenu,
  onBack
}) {
  return (
    <section className="card" aria-labelledby="prisma-submenu-heading">
      <div className="screen-topbar">
        <span className="pill">Prisma — Level {level}</span>
        <button type="button" className="btn btn-ghost" onClick={onBack}>
          ← Pilih Level
        </button>
      </div>

      <h2 id="prisma-submenu-heading" className="section-title">
        Pilih Mode Latihan (Level {level})
      </h2>

      <div className="menu-grid">
        {SUB_MENUS.map((item) => (
          <button
            key={item.id}
            type="button"
            className="menu-card"
            onClick={() => onSelectSubMenu(item)}
          >
            <span className="mode-symbol" aria-hidden="true">
              {item.symbol}
            </span>
            <span className="mode-info">
              <span className="mode-name">{item.title}</span>
              <span className="mode-desc">{item.desc}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}