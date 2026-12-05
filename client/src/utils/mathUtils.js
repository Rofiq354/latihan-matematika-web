export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateSingleDigitMultiplication() {
  const a = randomInt(1, 9);
  const b = randomInt(1, 9);
  return {
    text: `${a} × ${b}`,
    answer: a * b
  };
}

export function generateMultiplicationQuestions(count) {
  return Array.from({ length: count }, () => generateSingleDigitMultiplication());
}

/**
 * Generator Soal Prisma Level 1 (Buka-Tutup Jari Murni)
 * mode: 'addition' | 'subtraction' | 'mixed' | 'test'
 */
function generateSinglePrismaLevel1Question(mode) {
  // Skala acak: 1 (satuan), 10 (puluhan), 100 (ratusan), 1000 (ribuan)
  const scales = [1, 10, 100, 1000];
  const scale = scales[randomInt(0, scales.length - 1)];

  // Satuan & puluhan: 2-5 bilangan; Ratusan & ribuan: 2-4 bilangan
  const maxTerms = scale <= 10 ? 5 : 4;
  const termCount = randomInt(2, maxTerms);

  // State jari saat ini (dalam satuan dasar 0-9):
  // thumb: 0 (tutup) atau 1 (buka, bernilai 5)
  // fingers: 0..4 (jumlah jari telunjuk-kelingking yang terbuka)
  let thumb = 0;
  let fingers = 0;

  // Bilangan pertama (1-9)
  const firstBase = randomInt(1, 9);
  thumb = firstBase >= 5 ? 1 : 0;
  fingers = firstBase % 5;

  const terms = [firstBase * scale];
  const operators = [];

  for (let i = 1; i < termCount; i++) {
    // Cari semua kandidat angka (1-9) yang valid untuk ditambah (+)
    const validAdds = [];
    for (let n = 1; n <= 9; n++) {
      const nThumb = n >= 5 ? 1 : 0;
      const nFingers = n % 5;
      if (thumb + nThumb <= 1 && fingers + nFingers <= 4) {
        validAdds.push(n);
      }
    }

    // Cari semua kandidat angka (1-9) yang valid untuk dikurang (-)
    const validSubs = [];
    for (let n = 1; n <= 9; n++) {
      const nThumb = n >= 5 ? 1 : 0;
      const nFingers = n % 5;
      // Pastikan jari yang mau ditutup memang sedang terbuka, dan hasil sisa > 0
      const remainingVal = (thumb - nThumb) * 5 + (fingers - nFingers);
      if (thumb >= nThumb && fingers >= nFingers && remainingVal > 0) {
        validSubs.push(n);
      }
    }

    let chosenOp = "+";
    if (mode === "addition") {
      chosenOp = "+";
    } else if (mode === "subtraction") {
      chosenOp = "-";
    } else {
      // Mode 'mixed' atau 'test': pilih acak antara '+' dan '-' jika keduanya tersedia
      if (validAdds.length > 0 && validSubs.length > 0) {
        chosenOp = Math.random() < 0.5 ? "+" : "-";
      } else if (validAdds.length > 0) {
        chosenOp = "+";
      } else {
        chosenOp = "-";
      }
    }

    // Jika pada mode 'addition' jari sudah penuh (9), terpaksa lakukan pengurangan agar rantai tetap valid
    if (chosenOp === "+" && validAdds.length === 0) {
      chosenOp = "-";
    }
    // Jika pada mode 'subtraction' jari sudah habis, terpaksa lakukan penambahan agar rantai tetap valid
    if (chosenOp === "-" && validSubs.length === 0) {
      chosenOp = "+";
    }

    const candidates = chosenOp === "+" ? validAdds : validSubs;
    const pickedBase = candidates[randomInt(0, candidates.length - 1)];
    const pThumb = pickedBase >= 5 ? 1 : 0;
    const pFingers = pickedBase % 5;

    if (chosenOp === "+") {
      thumb += pThumb;
      fingers += pFingers;
    } else {
      thumb -= pThumb;
      fingers -= pFingers;
    }

    operators.push(chosenOp);
    terms.push(pickedBase * scale);
  }

  // Susun teks ekspresi & hitung jawaban akhir
  let text = `${terms[0]}`;
  let answer = terms[0];

  for (let i = 0; i < operators.length; i++) {
    const op = operators[i];
    const val = terms[i + 1];
    text += ` ${op} ${val}`;
    answer = op === "+" ? answer + val : answer - val;
  }

  return { text, answer };
}

export function generatePrismaLevel1Questions(mode, count) {
  return Array.from({ length: count }, () =>
    generateSinglePrismaLevel1Question(mode)
  );
}

export function formatDuration(ms) {
  const totalTenths = Math.max(0, Math.floor(ms / 100));
  const tenths = totalTenths % 10;
  const totalSeconds = Math.floor(totalTenths / 10);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);
  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");
  return `${mm}:${ss}.${tenths}`;
}

export function formatSeconds(ms) {
  return `${(ms / 1000).toFixed(1)} dtk`;
}

export function getGradeLabel(correctCount, totalQuestions) {
  const ratio = correctCount / totalQuestions;
  if (ratio === 1) return "Sempurna!";
  if (ratio >= 0.8) return "Sangat Bagus";
  if (ratio >= 0.6) return "Cukup Baik";
  return "Perlu Latihan Lagi";
}