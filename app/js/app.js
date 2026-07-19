/************************************************************
 * NienaSpa Job Fit – Sprint 2 (LOCKED SCOPE)
 * PURE SCORING ENGINE ONLY
 * File: app/js/app.js
 ************************************************************/

/**
 * =========================
 * 1. MOCK DATA (26 answers)
 * =========================
 */

const answers = [
  { q: 1, competency: "responsibility", score: 4 },
  { q: 2, competency: "responsibility", score: 5 },
  { q: 3, competency: "responsibility", score: 3 },

  { q: 4, competency: "service_mindset", score: 4 },
  { q: 5, competency: "service_mindset", score: 4 },
  { q: 6, competency: "service_mindset", score: 5 },

  { q: 7, competency: "discipline", score: 3 },
  { q: 8, competency: "discipline", score: 4 },
  { q: 9, competency: "discipline", score: 4 },

  { q: 10, competency: "emotional_control", score: 3 },
  { q: 11, competency: "emotional_control", score: 4 },
  { q: 12, competency: "emotional_control", score: 3 },

  { q: 13, competency: "learning_ability", score: 5 },
  { q: 14, competency: "learning_ability", score: 4 },
  { q: 15, competency: "learning_ability", score: 5 },

  { q: 16, competency: "proactiveness", score: 4 },
  { q: 17, competency: "proactiveness", score: 3 },
  { q: 18, competency: "proactiveness", score: 4 },

  { q: 19, competency: "teamwork", score: 5 },
  { q: 20, competency: "teamwork", score: 4 },
  { q: 21, competency: "teamwork", score: 4 },

  { q: 22, competency: "consistency", score: 4 },
  { q: 23, competency: "consistency", score: 3 },
  { q: 24, competency: "consistency", score: 4 },
  { q: 25, competency: "consistency", score: 5 },
  { q: 26, competency: "consistency", score: 4 },
];

/**
 * =========================
 * 2. HELPERS
 * =========================
 */

function groupByCompetency(data) {
  return data.reduce((acc, item) => {
    if (!acc[item.competency]) acc[item.competency] = [];
    acc[item.competency].push(item.score);
    return acc;
  }, {});
}

function average(arr) {
  return arr.length
    ? arr.reduce((a, b) => a + b, 0) / arr.length
    : 0;
}

/**
 * =========================
 * 3. COMPETENCY SCORES
 * =========================
 */

function calculateCompetencies(grouped) {
  return {
    responsibility: average(grouped.responsibility || []),
    service_mindset: average(grouped.service_mindset || []),
    discipline: average(grouped.discipline || []),
    emotional_control: average(grouped.emotional_control || []),
    learning_ability: average(grouped.learning_ability || []),
    proactiveness: average(grouped.proactiveness || []),
    teamwork: average(grouped.teamwork || []),
  };
}

/**
 * =========================
 * 4. CONSISTENCY SCORE
 * =========================
 * lower variance = higher score
 */

function calculateConsistencyScore(grouped) {
  const values = grouped.consistency || [];
  const avg = average(values);

  const variance =
    values.reduce((sum, v) => sum + Math.pow(v - avg, 2), 0) /
    values.length;

  return Math.round(Math.max(0, 100 - variance * 20));
}

/**
 * =========================
 * 5. SKILL SCORE (0–100)
 * =========================
 * Equal-weight average (PHQ locked scope safe)
 */

function calculateSkillScore(c) {
  const avg =
    (c.responsibility +
      c.service_mindset +
      c.discipline +
      c.emotional_control +
      c.learning_ability +
      c.proactiveness +
      c.teamwork) / 7;

  return Math.round((avg / 5) * 100);
}

/**
 * =========================
 * 6. JOB FIT SCORE
 * =========================
 */

function calculateJobFit(skill, consistency) {
  return Math.round(skill * 0.7 + consistency * 0.3);
}

/**
 * =========================
 * 7. POSITION MAPPING (ONLY)
 * =========================
 */

function mapPosition(c, jobFit) {
  const core = Math.max(
    c.service_mindset,
    c.emotional_control,
    c.discipline
  );

  if (jobFit >= 85 && core >= 4.5) return "Kỹ thuật viên Spa";
  if (jobFit >= 80 && c.service_mindset >= 4.2) return "CSKH";
  if (jobFit >= 75 && c.proactiveness >= 4) return "Tư vấn bán hàng";
  if (jobFit >= 70 && c.discipline >= 4) return "Lễ tân";
  return "Học viên Spa";
}

/**
 * =========================
 * 8. RUN ENGINE
 * =========================
 */

function runScoringEngine() {
  const grouped = groupByCompetency(answers);
  const competencies = calculateCompetencies(grouped);

  const skillScore = calculateSkillScore(competencies);
  const consistencyScore = calculateConsistencyScore(grouped);
  const jobFitScore = calculateJobFit(skillScore, consistencyScore);

  const position = mapPosition(competencies, jobFitScore);

  const result = {
    competencies,
    skillScore,
    consistencyScore,
    jobFitScore,
    recommendedPosition: position,
  };

  console.log("=== NienaSpa Job Fit Result ===");
  console.log(JSON.stringify(result, null, 2));

  return result;
}

// EXECUTE
runScoringEngine();