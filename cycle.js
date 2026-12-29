'use strict';
/* Programme du cycle en cours — SEUL fichier à modifier à chaque bilan.
   Source : Notion « Cycles force & BPJEPS », page de la semaine.
   Écriture d'une séance : [id de l'exercice, séries, note facultative]
   Séries : « w 1x10@0 2:00 / 2x4@60 4:00 »  →  w = montée/échauffement, NxREPS@KG, puis repos m:ss.
   Une fourchette (6-8 reps, 40-45 kg) oblige à saisir la valeur réelle.
   EMOM : { emom: minutes, reps: répétitions par minute }. */
const CYCLE = {
  id: 'm3s1',
  title: 'Méso 3 · Semaine 1 (reprise)',
  from: '2026-12-28',
  to: '2027-01-03',
  note: 'Semaine de reprise avant les séries en 3×4. 5 séances dans l\'ordre : Legs, Push, Pull, Upper, Lower (tu peux en lancer une autre en touchant sa ligne). Accessoires : 3 séries. Vise 2 répétitions en réserve ou plus sur les mouvements principaux, et note le RIR de la dernière série. Tractions : note la qualité des reps (nette, limite, non validée) et si tu as pris de l\'élan.',
  // Exercices du plan absents de la bibliothèque (même format que DEF_EX dans app.js)
  exercises: [
    ['cleanpress', 'Clean press', 'Épaules', 'Triceps,Dos', 'B', 'load', 6, 8, 2.5, 150, 1],
    ['emompull', 'EMOM tractions', 'Dos', 'Biceps', 'P', 'bw', 5, 5, 0, 0],
    ['devhalt', 'Développé haltères', 'Pectoraux', 'Triceps,Épaules', 'H', 'load', 6, 8, 2, 150],
    ['pecpoulie', 'Poulie haute (chef claviculaire)', 'Pectoraux', 'Épaules', 'C', 'load', 10, 12, 2.5, 150],
    ['latpoulie1', 'Élévations latérales poulie unilatérale', 'Épaules', '', 'C', 'load', 10, 12, 1.25, 90],
    ['rowwide', 'Tirage horizontal prise large (machine raw Technogym)', 'Dos', 'Biceps', 'M', 'load', 8, 8, 2.5, 150],
    ['rowclose1', 'Tirage horizontal prise serrée unilatéral', 'Dos', 'Biceps', 'M', 'load', 8, 8, 2.5, 150],
    ['curlseat', 'Curl assis', 'Biceps', '', 'H', 'load', 8, 8, 2, 120],
    ['lcurl1', 'Leg curl unilatéral (Hammer)', 'Ischios', '', 'M', 'load', 6, 8, 2.5, 150],
    ['legext1', 'Leg extension unilatéral', 'Quadriceps', '', 'M', 'load', 8, 10, 2.5, 150],
    ['abdstand', 'Standing abductor', 'Fessiers', '', 'M', 'load', 8, 8, 5, 120],
    ['crunchpoulie', 'Crunch à la poulie', 'Abdos', '', 'C', 'load', 12, 15, 5, 120],
    ['tri1', 'Poulie triceps unilatéral', 'Triceps', '', 'C', 'load', 8, 8, 2.5, 150],
    ['ohtri', 'Overhead triceps (haltères)', 'Triceps', '', 'H', 'load', 8, 10, 2, 150]
  ],
  sessions: [
    { id: 's1', name: 'S1 Legs (reprise)', items: [
      ['squat', 'w 1x8@0 1:00 / w 1x6@60 1:30 / w 1x4@80 2:30 / w 1x2@100 2:30 / 3x5@110 3:00', 'Reprise : 110 kg. Garde au moins 2 répétitions en réserve, sinon baisse à 100. Note le RIR de la 3e série.'],
      ['lcurl1', '3x6-8@22.5 2:30'],
      ['legext1', '3x10-12@45 2:30', 'Si la douleur externe du quadriceps revient, baisse à 40.'],
      ['abdstand', '3x8@60 2:00'],
      ['crunchpoulie', '3x12-15@40 2:00']
    ] },
    { id: 's2', name: 'S2 Push (reprise)', items: [
      ['dips', 'w 1x10@0 2:00 / w 1x5@20 2:00 / w 1x3@30 2:30 / 4x6@40-50 3:00', 'Commence à 40 kg. S\'il te reste 3 répétitions ou plus après la 1re série, monte de 5 à 10 kg. S\'il en reste 1 ou moins, descends à 30.'],
      ['cleanpress', 'w 1x6@20 1:00 / 3x7@40 2:30'],
      ['devhalt', '3x6-8@44 2:30'],
      ['pecpoulie', '3x10-12@12.5 2:30'],
      ['latpoulie1', '3x12@10 1:30', 'Si la poulie est prise, haltères de 10 kg.']
    ] },
    { id: 's3', name: 'S3 Pull (reprise)', items: [
      ['pull', 'w 1x10@0 1:30 / w 1x5@10 2:00 / w 1x3@15 2:30 / 4x5@20-22.5 3:00', 'Commence à 20 kg. S\'il te reste 3 répétitions ou plus, passe à 22,5.'],
      ['emompull', { emom: 10, reps: 5 }, 'Au poids du corps.'],
      ['cleanpress', 'w 1x6@20 1:00 / 3x7@40 2:30'],
      ['rowwide', '3x8@52.5 2:30', 'Charge par main.'],
      ['rowclose1', '3x8@70 2:30', 'Charge par main.'],
      ['latpoulie1', '3x10-12@10 1:30'],
      ['ham', '3x8@24 2:00', 'Facultatif (biceps).'],
      ['curlseat', '3x8@16 2:00', 'Facultatif (biceps). Plafond voulu à 16 kg.']
    ] },
    { id: 's4', name: 'S4 Upper (reprise)', items: [
      ['pull', 'w 1x10@0 1:30 / w 1x5@10 2:00 / w 1x3@15 2:30 / 4x6@20 3:00', 'Note les reps limites.'],
      ['emompull', { emom: 10, reps: 5 }, 'Au poids du corps.'],
      ['dips', 'w 1x10@0 1:30 / w 1x5@20 2:00 / w 1x3@30 2:30 / 4x8@40 3:00', 'Les dips avant le clean press : épaules.'],
      ['cleanpress', 'w 1x6@20 1:00 / 2x7@35 2:30'],
      ['rowwide', '3x8@52.5 2:30', 'Charge par main.'],
      ['latpoulie1', '3x10-12@10 1:30'],
      ['tri1', '3x8-10@15 2:30', 'Extension verticale à la poignée, une main.'],
      ['curlseat', '3x8@16 2:00', 'Facultatif (biceps).']
    ] },
    { id: 's5', name: 'S5 Lower (reprise)', items: [
      ['squat', 'w 1x8@0 1:00 / w 1x6@60 1:30 / w 1x4@80 2:00 / w 1x2@100 2:30 / 4x5@110 3:00', 'Redescends à 100 si les jambes sont encore raides.'],
      ['abdstand', '3x8@60 2:00'],
      ['lcurl1', '3x8@17.5 2:30'],
      ['legext1', '3x10-12@45 2:30'],
      ['crunchpoulie', '3x12-15@35 2:00'],
      ['latpoulie1', '3x10@10 1:30']
    ] }
  ]
};
