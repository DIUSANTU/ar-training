'use strict';
/* Programme du cycle en cours — SEUL fichier à modifier à chaque bilan.
   Source : Notion « Cycles force & BPJEPS », page de la semaine.
   Écriture d'une séance : [id de l'exercice, séries, note facultative]
   Séries : « w 1x10@0 2:00 / 2x4@60 4:00 »  →  w = montée/échauffement, NxREPS@KG, puis repos m:ss.
   Une fourchette (6-8 reps, 40-45 kg) oblige à saisir la valeur réelle.
   EMOM : { emom: minutes, reps: répétitions par minute }. */
const CYCLE = {
  id: 'm2s4',
  title: 'Méso 2 · Semaine 4 (décharge)',
  from: '2026-12-14',
  to: '2026-12-20',
  note: 'Semaine de décharge : charges plus basses, 2 séries par accessoire, on garde la qualité des reps. Semaine 3 incomplète (seuls Push et Pull faits) : rien à rattraper. 5 séances : Push, Pull, Legs, Upper, Lower, dans l\'ordre (tu peux en lancer une autre en touchant sa ligne). Le Push a été fait à la maison le 15/12 (hors appli). Note le RIR de la dernière série du mouvement principal, et pour les tractions la qualité des reps (nette, limite, non validée) et si tu as pris de l\'élan.',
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
    { id: 's1', name: 'S1 Push (décharge)', items: [
      ['dips', 'w 1x10@0 2:00 / w 1x5@20 2:00 / w 1x3@30 2:30 / 2x8@40 3:00', 'Déjà fait à la maison le 15/12 (4 séries à 40 kg : 8, 8, 8, 4) : tu peux passer cette séance. 60 kg seulement quand 40 kg passe proprement en conditions normales.'],
      ['cleanpress', 'w 1x6@20 1:00 / 2x8@40 2:30'],
      ['devhalt', '2x6-8@44 2:30'],
      ['pecpoulie', '2x10-12@12.5 2:30'],
      ['latpoulie1', '2x12@10 1:30', 'Si la poulie est prise, haltères de 10 kg.']
    ] },
    { id: 's2', name: 'S2 Pull (décharge)', items: [
      ['pull', 'w 1x10@0 1:30 / w 1x5@10 2:00 / w 1x3@15 2:30 / 3x5@22.5 3:00', 'Décharge : 22,5 kg au lieu de 26,5. Vise des reps nettes, ne cherche pas plus lourd. Note la qualité des reps et si tu as pris de l\'élan.'],
      ['emompull', { emom: 10, reps: 5 }, 'Au poids du corps.'],
      ['cleanpress', 'w 1x6@20 1:00 / 2x7@40 2:30'],
      ['rowwide', '2x8@52.5 2:30', 'Charge par main.'],
      ['rowclose1', '2x8@70 2:30', 'Charge par main.'],
      ['latpoulie1', '2x10-12@10 1:30', 'À la poulie il n\'y a que 10 ou 12,5 kg : tu restes à 10. Si elle est prise, haltères de 10 kg.'],
      ['ham', '2x8@24 2:00', 'Facultatif (biceps).'],
      ['curlseat', '2x8@16 2:00', 'Facultatif (biceps). Plafond voulu à 16 kg.']
    ] },
    { id: 's3', name: 'S3 Legs (décharge)', items: [
      ['squat', 'w 1x8@0 1:00 / w 1x6@60 1:30 / w 1x5@80 2:30 / 3x5@100 3:00', 'Reprise après 2 semaines sans squat (dernier : 130x5 le 02/12) : 100 kg, 3 séries, RIR 3 ou plus. Note le RIR de la 3e série. On remonte la semaine suivante selon les sensations.'],
      ['lcurl1', '2x6-8@22.5 2:30'],
      ['legext1', '2x10-12@45 2:30', 'Si la douleur externe du quadriceps revient, baisse à 40.'],
      ['abdstand', '2x8@60 2:00'],
      ['crunchpoulie', '2x12-15@40 2:00']
    ] },
    { id: 's4', name: 'S4 Upper (décharge)', items: [
      ['pull', 'w 1x10@0 1:30 / w 1x5@10 2:00 / w 1x3@15 2:30 / 4x6@20 3:00', 'Décharge : 20 kg, volume gardé. Note les reps limites.'],
      ['emompull', { emom: 10, reps: 5 }, 'Au poids du corps.'],
      ['dips', 'w 1x10@0 1:30 / w 1x5@20 2:00 / w 1x3@30 2:30 / 2x8@40 3:00', 'Les dips avant le clean press : épaules.'],
      ['cleanpress', 'w 1x6@20 1:00 / 2x7@35 2:30'],
      ['rowwide', '2x8@52.5 2:30', 'Charge par main.'],
      ['latpoulie1', '2x10-12@10 1:30'],
      ['tri1', '2x8-10@15 2:30', 'Extension verticale à la poignée, une main.'],
      ['curlseat', '2x8@16 2:00', 'Facultatif (biceps).']
    ] },
    { id: 's5', name: 'S5 Lower (décharge)', items: [
      ['squat', 'w 1x8@0 1:00 / w 1x6@60 1:30 / w 1x4@80 2:00 / w 1x3@100 2:30 / 3x5@105 3:00', 'Reprise : 105 kg, 3 séries. Redescends à 100 si la S3 a été difficile.'],
      ['abdstand', '2x8@60 2:00'],
      ['lcurl1', '2x8@17.5 2:30'],
      ['legext1', '2x10-12@45 2:30'],
      ['crunchpoulie', '2x12-15@35 2:00'],
      ['latpoulie1', '2x10@10 1:30']
    ] }
  ]
};
