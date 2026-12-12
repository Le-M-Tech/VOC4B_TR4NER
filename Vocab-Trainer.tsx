import React, { useState, useEffect, useRef } from "react";

type Langue = "en" | "de";
type Mode = "direct" | "inverse";
type Mot = {
  id: string;
  numero: number;
  langue: Langue;
  liste: string;
  mot: string;
  traduction: string;
  note?: string;
};

const LISTE_EXEMPLES = "Exemples";
const LISTE_MAISON = "La maison";
const LISTE_MEUBLES = "Les meubles de la maison";

const MAISON_LIST: Mot[] = [
  { id: "m1", numero: 1, langue: "de", liste: LISTE_MAISON, mot: "das Haus / die Häuser", traduction: "la maison / les maisons" },
  { id: "m2", numero: 2, langue: "de", liste: LISTE_MAISON, mot: "das Zimmer / die Zimmer", traduction: "la pièce / les pièces" },
  { id: "m3", numero: 3, langue: "de", liste: LISTE_MAISON, mot: "das Wohnzimmer", traduction: "le salon" },
  { id: "m4", numero: 4, langue: "de", liste: LISTE_MAISON, mot: "das Esszimmer", traduction: "la salle à manger" },
  { id: "m5", numero: 5, langue: "de", liste: LISTE_MAISON, mot: "das Schlafzimmer", traduction: "la chambre à coucher" },
  { id: "m6", numero: 6, langue: "de", liste: LISTE_MAISON, mot: "das Kinderzimmer", traduction: "la chambre d'enfants" },
  { id: "m7", numero: 7, langue: "de", liste: LISTE_MAISON, mot: "das Badezimmer", traduction: "la salle de bain" },
  { id: "m8", numero: 8, langue: "de", liste: LISTE_MAISON, mot: "die Toilette", traduction: "les toilettes" },
  { id: "m9", numero: 9, langue: "de", liste: LISTE_MAISON, mot: "das Arbeitszimmer", traduction: "le bureau" },
  { id: "m10", numero: 10, langue: "de", liste: LISTE_MAISON, mot: "das Gästezimmer", traduction: "la chambre d'invités" },
  { id: "m11", numero: 11, langue: "de", liste: LISTE_MAISON, mot: "die Küche", traduction: "la cuisine" },
  { id: "m12", numero: 12, langue: "de", liste: LISTE_MAISON, mot: "der Flur", traduction: "le couloir" },
  { id: "m13", numero: 13, langue: "de", liste: LISTE_MAISON, mot: "die Diele", traduction: "l'entrée" },
  { id: "m14", numero: 14, langue: "de", liste: LISTE_MAISON, mot: "die Treppe", traduction: "l'escalier" },
  { id: "m15", numero: 15, langue: "de", liste: LISTE_MAISON, mot: "die Garage", traduction: "le garage" },
  { id: "m16", numero: 16, langue: "de", liste: LISTE_MAISON, mot: "der Keller", traduction: "la cave / le sous-sol" },
  { id: "m17", numero: 17, langue: "de", liste: LISTE_MAISON, mot: "der Garten", traduction: "le jardin" },
  { id: "m18", numero: 18, langue: "de", liste: LISTE_MAISON, mot: "der Balkon", traduction: "le balcon" },
  { id: "m19", numero: 19, langue: "de", liste: LISTE_MAISON, mot: "die Terrasse", traduction: "la terrasse" },
  { id: "m20", numero: 20, langue: "de", liste: LISTE_MAISON, mot: "im Erdgeschoss", traduction: "au rez-de-chaussée" },
  { id: "m21", numero: 21, langue: "de", liste: LISTE_MAISON, mot: "im ersten Stock", traduction: "au premier étage", note: "formulation avec « Stock »" },
  { id: "m22", numero: 22, langue: "de", liste: LISTE_MAISON, mot: "in der zweiten Etage", traduction: "au deuxième étage", note: "formulation avec « Etage »" },
  { id: "m23", numero: 23, langue: "de", liste: LISTE_MAISON, mot: "die Etage", traduction: "l'étage" },
];

const MEUBLES_LIST: Mot[] = [
  { id: "f1", numero: 1, langue: "de", liste: LISTE_MEUBLES, mot: "das Sofa", traduction: "le canapé" },
  { id: "f2", numero: 2, langue: "de", liste: LISTE_MEUBLES, mot: "der Sessel", traduction: "le fauteuil" },
  { id: "f3", numero: 3, langue: "de", liste: LISTE_MEUBLES, mot: "der Stuhl", traduction: "la chaise" },
  { id: "f4", numero: 4, langue: "de", liste: LISTE_MEUBLES, mot: "die Stühle", traduction: "les chaises" },
  { id: "f5", numero: 5, langue: "de", liste: LISTE_MEUBLES, mot: "der Hocker", traduction: "le tabouret" },
  { id: "f6", numero: 6, langue: "de", liste: LISTE_MEUBLES, mot: "der Tisch", traduction: "la table" },
  { id: "f7", numero: 7, langue: "de", liste: LISTE_MEUBLES, mot: "der Schrank", traduction: "l'armoire" },
  { id: "f8", numero: 8, langue: "de", liste: LISTE_MEUBLES, mot: "das Regal", traduction: "l'étagère" },
  { id: "f9", numero: 9, langue: "de", liste: LISTE_MEUBLES, mot: "das Bücherregal", traduction: "la bibliothèque", note: "meuble" },
  { id: "f10", numero: 10, langue: "de", liste: LISTE_MEUBLES, mot: "das Bett", traduction: "le lit" },
  { id: "f11", numero: 11, langue: "de", liste: LISTE_MEUBLES, mot: "die Kommode", traduction: "la commode" },
];

const LISTE_MATERIEL = "Le matériel ménager";
const LISTE_POSITIONS = "Les positions dans l'espace";

const MATERIEL_LIST: Mot[] = [
  { id: "e1", numero: 1, langue: "de", liste: LISTE_MATERIEL, mot: "der Teppich", traduction: "le tapis" },
  { id: "e2", numero: 2, langue: "de", liste: LISTE_MATERIEL, mot: "die Tapete", traduction: "le papier peint" },
  { id: "e3", numero: 3, langue: "de", liste: LISTE_MATERIEL, mot: "die Vorhänge", traduction: "les rideaux" },
  { id: "e4", numero: 4, langue: "de", liste: LISTE_MATERIEL, mot: "das Kissen", traduction: "le coussin" },
  { id: "e5", numero: 5, langue: "de", liste: LISTE_MATERIEL, mot: "die Pflanzen", traduction: "les plantes" },
  { id: "e6", numero: 6, langue: "de", liste: LISTE_MATERIEL, mot: "der Computer", traduction: "l'ordinateur" },
  { id: "e7", numero: 7, langue: "de", liste: LISTE_MATERIEL, mot: "das Fernsehen", traduction: "la TV" },
  { id: "e9", numero: 8, langue: "de", liste: LISTE_MATERIEL, mot: "der Poster", traduction: "le poster" },
  { id: "e10", numero: 9, langue: "de", liste: LISTE_MATERIEL, mot: "die Bilder", traduction: "les tableaux" },
  { id: "e11", numero: 10, langue: "de", liste: LISTE_MATERIEL, mot: "das Bild", traduction: "le tableau" },
  { id: "e12", numero: 11, langue: "de", liste: LISTE_MATERIEL, mot: "der Spiegel", traduction: "le miroir" },
  { id: "e13", numero: 12, langue: "de", liste: LISTE_MATERIEL, mot: "die Uhr", traduction: "l'horloge" },
];

const POSITIONS_LIST: Mot[] = [
  { id: "p1", numero: 1, langue: "de", liste: LISTE_POSITIONS, mot: "stehen", traduction: "être (debout)" },
  { id: "p2", numero: 2, langue: "de", liste: LISTE_POSITIONS, mot: "liegen", traduction: "être (couché)" },
  { id: "p3", numero: 3, langue: "de", liste: LISTE_POSITIONS, mot: "hängen", traduction: "être (suspendu)" },
  { id: "p4", numero: 4, langue: "de", liste: LISTE_POSITIONS, mot: "auf", traduction: "sur" },
  { id: "p5", numero: 5, langue: "de", liste: LISTE_POSITIONS, mot: "über", traduction: "au-dessus de" },
  { id: "p6", numero: 6, langue: "de", liste: LISTE_POSITIONS, mot: "unter", traduction: "sous" },
  { id: "p7", numero: 7, langue: "de", liste: LISTE_POSITIONS, mot: "neben", traduction: "à côté de" },
  { id: "p8", numero: 8, langue: "de", liste: LISTE_POSITIONS, mot: "vor", traduction: "devant" },
  { id: "p9", numero: 9, langue: "de", liste: LISTE_POSITIONS, mot: "hinter", traduction: "derrière" },
  { id: "p10", numero: 10, langue: "de", liste: LISTE_POSITIONS, mot: "in", traduction: "dans" },
  { id: "p11", numero: 11, langue: "de", liste: LISTE_POSITIONS, mot: "zwischen", traduction: "entre" },
  { id: "p12", numero: 12, langue: "de", liste: LISTE_POSITIONS, mot: "an der Decke", traduction: "au plafond" },
  { id: "p13", numero: 13, langue: "de", liste: LISTE_POSITIONS, mot: "auf dem Boden", traduction: "par terre" },
  { id: "p14", numero: 14, langue: "de", liste: LISTE_POSITIONS, mot: "an der Wand", traduction: "au mur" },
  { id: "p15", numero: 15, langue: "de", liste: LISTE_POSITIONS, mot: "links von", traduction: "à gauche de", note: "+ datif" },
  { id: "p16", numero: 16, langue: "de", liste: LISTE_POSITIONS, mot: "rechts von", traduction: "à droite de", note: "+ datif" },
  { id: "p17", numero: 17, langue: "de", liste: LISTE_POSITIONS, mot: "in der Mitte von", traduction: "au milieu de", note: "+ datif" },
];

const MATERIEL_BIS_LIST: Mot[] = [
  { id: "b1", numero: 1, langue: "de", liste: "Le matériel ménager ( bis )", mot: "das Etagenbett", traduction: "le lit à étage" },
  { id: "b2", numero: 2, langue: "de", liste: "Le matériel ménager ( bis )", mot: "die Lampe", traduction: "la lampe" },
  { id: "b3", numero: 3, langue: "de", liste: "Le matériel ménager ( bis )", mot: "das Waschbecken", traduction: "le lavabo" },
  { id: "b4", numero: 4, langue: "de", liste: "Le matériel ménager ( bis )", mot: "die Badewanne", traduction: "la baignoire" },
  { id: "b5", numero: 5, langue: "de", liste: "Le matériel ménager ( bis )", mot: "die Dusche", traduction: "la douche" },
  { id: "b6", numero: 6, langue: "de", liste: "Le matériel ménager ( bis )", mot: "der Herd", traduction: "la cuisinière" },
  { id: "b7", numero: 7, langue: "de", liste: "Le matériel ménager ( bis )", mot: "der Mikrowellenherd", traduction: "le micro-ondes" },
  { id: "b8", numero: 8, langue: "de", liste: "Le matériel ménager ( bis )", mot: "der Kühlschrank", traduction: "le frigo" },
  { id: "b9", numero: 9, langue: "de", liste: "Le matériel ménager ( bis )", mot: "die Liege", traduction: "la chaise longue" },
  { id: "b10", numero: 10, langue: "de", liste: "Le matériel ménager ( bis )", mot: "die Bank", traduction: "le banc" },
  { id: "b11", numero: 11, langue: "de", liste: "Le matériel ménager ( bis )", mot: "die Tür", traduction: "la porte" },
  { id: "b12", numero: 12, langue: "de", liste: "Le matériel ménager ( bis )", mot: "das Trampolin", traduction: "le trampoline" },
  { id: "b13", numero: 13, langue: "de", liste: "Le matériel ménager ( bis )", mot: "die Schaukel", traduction: "la balançoire" },
  { id: "b14", numero: 14, langue: "de", liste: "Le matériel ménager ( bis )", mot: "das Fenster", traduction: "la fenêtre" },
];

const DEFAULT_LIST: Mot[] = [
  { id: "d1", numero: 1, langue: "en", liste: LISTE_EXEMPLES, mot: "house", traduction: "maison" },
  { id: "d2", numero: 2, langue: "en", liste: LISTE_EXEMPLES, mot: "water", traduction: "eau" },
  { id: "d3", numero: 3, langue: "en", liste: LISTE_EXEMPLES, mot: "beautiful", traduction: "beau" },
  { id: "d4", numero: 4, langue: "en", liste: LISTE_EXEMPLES, mot: "to run", traduction: "courir" },
  { id: "d5", numero: 5, langue: "en", liste: LISTE_EXEMPLES, mot: "bread", traduction: "pain" },
];

const TOUTES_LISTES: Mot[] = [
  ...MAISON_LIST,
  ...MEUBLES_LIST,
  ...MATERIEL_LIST,
  ...POSITIONS_LIST,
  ...MATERIEL_BIS_LIST,
];
const STORAGE_KEY = "vocab-trainer-liste-v3";
const OVERRIDES_KEY = "vocab-trainer-imports-v1";

// listes officielles remplacées par un import intelligent de l'utilisateur
function lireOverrides(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(OVERRIDES_KEY) || "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}
function ecrireOverrides(v: string[]) {
  try {
    localStorage.setItem(OVERRIDES_KEY, JSON.stringify(v));
  } catch {}
}

type MotImport = { mot: string; traduction: string; note?: string };

// Mode ultra intelligent : découpe une liste collée telle quelle,
// ligne par ligne : « 12 Die Uhr = l'horloge »
// Règles habituelles appliquées automatiquement :
//  - un mot ou une traduction terminé(e) par « ( quelque chose ) » -> note rouge
//  - un titre de liste contenant « ( bis ) » -> liste secondaire (masqué à l'affichage)
function parseListeImport(texte: string): MotImport[] {
  const res: MotImport[] = [];
  const NOTE_RE = /\(\s+([^()]*?)\s+\)[.]*$/;
  for (const ligneBrute of texte.split(/\n/)) {
    const ligne = ligneBrute.trim();
    if (!ligne) continue;
    const l = ligne.replace(/^\d+\s*[.)]?\s*/, ""); // retire le numéro
    const idx = l.indexOf("=");
    if (idx < 0) continue;
    let mot = l.slice(0, idx).trim();
    let traduction = l.slice(idx + 1).trim().replace(/\.+$/, "");
    let note: string | undefined;
    // note au bout du mot : « links von ( + datif ) = à gauche de »
    const mm = mot.match(NOTE_RE);
    if (mm) {
      note = mm[1].trim();
      mot = mot.slice(0, mm.index).trim();
    }
    // note au bout de la traduction : « la bibliothèque ( meuble ) »
    const mt = traduction.match(NOTE_RE);
    if (mt) {
      note = note ? `${note} ${mt[1].trim()}` : mt[1].trim();
      traduction = traduction.slice(0, mt.index).trim();
    }
    if (mot && traduction) res.push({ mot, traduction, note });
  }
  return res;
}

const MODE_LABEL: Record<Mode, string> = {
  direct: "Langue → Français",
  inverse: "Français → Langue",
};
const LANG_LABEL: Record<Langue, string> = { en: "Anglais", de: "Allemand" };
const LANG_FLAG: Record<Langue, string> = { en: "🇬🇧", de: "🇩🇪" };

function normalize(s: string) {
  return s
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ");
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// « 1-5, 8, 12-15 » -> [1,2,3,4,5,8,12,13,14,15] ; vide -> null (tout)
function parseNumeros(s: string): number[] | null {
  const t = s.trim();
  if (!t) return null;
  const nums: number[] = [];
  for (const part of t.split(",")) {
    const p = part.trim();
    const m = p.match(/^(\d+)\s*-\s*(\d+)$/);
    if (m) {
      for (let i = +m[1]; i <= +m[2]; i++) nums.push(i);
    } else if (/^\d+$/.test(p)) {
      nums.push(+p);
    } else {
      return null;
    }
  }
  return nums.length ? nums : null;
}

function formatNumeros(nums: number[] | null): string {
  if (!nums) return "";
  return nums.join(", ");
}

const sansParentheses = (s: string) => s.replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ");

function estCorrect(saisie: string, bonne: string) {
  const n = normalize(saisie);
  return bonne.split("/").some(
    (v) =>
      normalize(v) === n ||
      // tolère les parenthèses des deux côtés : « être (debout) » ≈ « être debout »
      normalize(sansParentheses(v)) === normalize(sansParentheses(saisie)) ||
      normalize(v.replace(/[()]/g, "")) === n
  );
}

// « La maison ( bis ) » -> « La maison » ; indication d'affichage
function nomListe(lst: string) {
  return lst.replace(/\(\s*bis\s*\)/i, "").trim();
}
function estSecondaire(lst: string) {
  return /\(\s*bis\s*\)/i.test(lst);
}

export default function App() {
  const [page, setPage] = useState<"accueil" | "liste" | "revision" | "quiz" | "correction" | "resultats">("accueil");
  const [liste, setListe] = useState<Mot[]>(() => {
    let base: Mot[] = DEFAULT_LIST;
    const overrides = lireOverrides();
    const refsActives = TOUTES_LISTES.filter((t) => !overrides.includes(t.liste));
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const stored: Partial<Mot>[] = JSON.parse(raw);
        if (Array.isArray(stored) && stored.length > 0) {
          const res: Mot[] = [];
          stored.forEach((m, i) => {
            const brut: Mot = {
              id: m.id || `u${i}`,
              numero: m.numero ?? i + 1,
              langue: (m.langue as Langue) || "de",
              liste: m.liste || LISTE_EXEMPLES,
              mot: m.mot || "",
              traduction: m.traduction || "",
              note: m.note,
            };
            // les listes officielles sont la référence, sauf si l'utilisateur
            // les a remplacées via un import intelligent
            const ref = refsActives.find((t) => t.id === brut.id);
            res.push(ref ? { ...ref } : brut);
          });
          base = res;
        }
      }
    } catch {}
    // s'assure que les mots des listes officielles sont toujours présents
    const ids = new Set(base.map((m) => m.id));
    const manquants = refsActives.filter((m) => !ids.has(m.id));
    return [...base, ...manquants];
  });

  const [langueChoisie, setLangueChoisie] = useState<Langue>("de");
  const [modeChoisi, setModeChoisi] = useState<Mode>("direct");
  const [listeChoisie, setListeChoisie] = useState<string>(LISTE_MAISON);
  const [selectionNumeros, setSelectionNumeros] = useState<string>("");
  const [erreurSelection, setErreurSelection] = useState("");

  const [nouveauMot, setNouveauMot] = useState("");
  const [nouvelleTrad, setNouvelleTrad] = useState("");
  const [nouvelleLangue, setNouvelleLangue] = useState<Langue>("de");
  const [nouvelleListe, setNouvelleListe] = useState<string>(LISTE_MAISON);
  const [nomNouvelleListe, setNomNouvelleListe] = useState<string>("");

  // Import intelligent
  const [importOuvert, setImportOuvert] = useState(false);
  const [importTexte, setImportTexte] = useState("");
  const [importNom, setImportNom] = useState("");
  const [importLangue, setImportLangue] = useState<Langue>("de");
  const [messageImport, setMessageImport] = useState("");

  // Quiz
  const [fileQuestions, setFileQuestions] = useState<Mot[]>([]);
  const [indexQuestion, setIndexQuestion] = useState(0);
  const [reponse, setReponse] = useState("");
  const [resultat, setResultat] = useState<"bon" | "faux" | null>(null);
  const [score, setScore] = useState(0);
  const [erreurs, setErreurs] = useState<Mot[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  // Correction
  const [fileCorrection, setFileCorrection] = useState<Mot[]>([]);
  const [reponseC, setReponseC] = useState("");
  const [resultatC, setResultatC] = useState<"bon" | "faux" | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(liste));
    } catch {}
  }, [liste]);

  useEffect(() => {
    if ((page === "quiz" || page === "correction") && resultat === null && resultatC === null)
      inputRef.current?.focus();
  }, [page, indexQuestion, resultat, resultatC]);

  const ajouterMot = () => {
    const mot = nouveauMot.trim();
    const trad = nouvelleTrad.trim();
    if (!mot || !trad) return;
    let cible = nouvelleListe;
    if (cible === "__nouvelle") {
      cible = nomNouvelleListe.trim();
      if (!cible) return;
    }
    const numero =
      liste.filter((m) => m.liste === cible && m.langue === nouvelleLangue).length + 1;
    setListe([
      ...liste,
      { id: crypto.randomUUID(), numero, langue: nouvelleLangue, liste: cible, mot, traduction: trad },
    ]);
    setListeChoisie(cible);
    setNouvelleListe(cible);
    setNomNouvelleListe("");
    setNouveauMot("");
    setNouvelleTrad("");
  };

  const supprimerMot = (id: string) => setListe(liste.filter((m) => m.id !== id));

  // Import intelligent : collez une liste, elle est intégrée telle quelle.
  // Si le nom correspond à une liste existante (officielle ou non), elle est remplacée.
  const importerListe = () => {
    const nom = importNom.trim();
    const mots = parseListeImport(importTexte);
    if (!nom || mots.length === 0) {
      setMessageImport(
        !nom
          ? "Donnez un nom à la liste."
          : "Aucune ligne exploitable : chaque ligne doit contenir « mot = traduction »."
      );
      return;
    }
    setListe((prev) => {
      const reste = prev.filter((m) => m.liste !== nom);
      return [
        ...reste,
        ...mots.map((m, i) => ({
          id: crypto.randomUUID(),
          numero: i + 1,
          langue: importLangue,
          liste: nom,
          mot: m.mot,
          traduction: m.traduction,
          note: m.note,
        })),
      ];
    });
    // une liste importée remplace la version officielle si le nom correspond
    if (TOUTES_LISTES.some((t) => t.liste === nom)) {
      const ov = lireOverrides();
      if (!ov.includes(nom)) ecrireOverrides([...ov, nom]);
    }
    setListeChoisie(nom);
    setNouvelleListe(nom);
    setImportTexte("");
    setImportNom("");
    setMessageImport(`✅ ${mots.length} mots intégrés dans « ${nom} ».`);
  };

  const modifierTraduction = (id: string, valeur: string) => {
    setListe(liste.map((m) => (m.id === id ? { ...m, traduction: valeur } : m)));
  };

  const demarrerQuiz = (l: Langue, lst: string, mode: Mode, selNums: number[] | null) => {
    let mots = liste.filter((m) => m.langue === l && m.liste === lst);
    if (selNums) mots = mots.filter((m) => selNums.includes(m.numero));
    if (mots.length === 0) {
      setErreurSelection("Aucun mot ne correspond à cette sélection de numéros.");
      return;
    }
    setErreurSelection("");
    setLangueChoisie(l);
    setListeChoisie(lst);
    setModeChoisi(mode);
    setFileQuestions(shuffle(mots));
    setIndexQuestion(0);
    setScore(0);
    setErreurs([]);
    setReponse("");
    setResultat(null);
    setPage("quiz");
  };

  const valider = () => {
    if (resultat !== null || fileQuestions.length === 0) return;
    const q = fileQuestions[indexQuestion];
    const bonneReponse = modeChoisi === "direct" ? q.traduction : q.mot;
    const ok = estCorrect(reponse, bonneReponse);
    setResultat(ok ? "bon" : "faux");
    if (ok) setScore((s) => s + 1);
    else setErreurs((e) => [...e, q]);
  };

  const javaisRaison = () => {
    if (resultat !== "faux") return;
    const q = fileQuestions[indexQuestion];
    setScore((s) => s + 1);
    setErreurs((e) => e.filter((x) => x.id !== q.id));
    setResultat("bon");
  };

  const questionSuivante = () => {
    setResultat(null);
    setReponse("");
    if (indexQuestion + 1 >= fileQuestions.length) {
      if (erreurs.length > 0) {
        setFileCorrection(shuffle(erreurs));
        setReponseC("");
        setResultatC(null);
        setPage("correction");
      } else {
        setPage("resultats");
      }
    } else {
      setIndexQuestion((i) => i + 1);
    }
  };

  // Correction : le mot affiché est TOUJOURS le premier de la file.
  // Rien ne bouge tant qu'on n'a pas cliqué sur « Mot suivant ».
  const validerCorrection = () => {
    if (resultatC !== null || fileCorrection.length === 0) return;
    const q = fileCorrection[0];
    const bonneReponse = modeChoisi === "direct" ? q.traduction : q.mot;
    setResultatC(estCorrect(reponseC, bonneReponse) ? "bon" : "faux");
  };

  const javaisRaisonCorrection = () => {
    if (resultatC !== "faux") return;
    setResultatC("bon");
  };

  const correctionSuivante = () => {
    if (resultatC === null) return;
    if (resultatC === "bon") {
      // mot acquis : on le retire de la file
      const reste = fileCorrection.slice(1);
      setFileCorrection(reste);
      setResultatC(null);
      setReponseC("");
      if (reste.length === 0) setPage("resultats");
    } else {
      // mot raté : il repart à la fin de la file, on passe au suivant
      setFileCorrection((f) => [...f.slice(1), f[0]]);
      setResultatC(null);
      setReponseC("");
    }
  };

  const carteBase = "rounded-2xl bg-white shadow-lg shadow-slate-200/50 ring-1 ring-slate-100";
  const boutonPrimaire =
    "rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-5 py-3 font-semibold text-white shadow-md shadow-indigo-200 transition hover:brightness-110 active:scale-95 disabled:opacity-40 disabled:pointer-events-none";
  const boutonSecondaire =
    "rounded-xl bg-white px-5 py-3 font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50 active:scale-95";
  const boutonJaune =
    "rounded-xl bg-gradient-to-r from-yellow-400 to-amber-400 px-5 py-3 font-semibold text-white shadow-md shadow-amber-200 transition hover:brightness-110 active:scale-95";
  const boutonRaison =
    "mt-3 w-full rounded-xl bg-amber-100 px-4 py-2.5 text-sm font-semibold text-amber-700 ring-1 ring-amber-300 transition hover:bg-amber-200 active:scale-95";
  const champ =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100";

  /* ---------------- Accueil ---------------- */
  if (page === "accueil") {
    const nums = parseNumeros(selectionNumeros);
    const nbTotal = liste.filter((m) => m.liste === listeChoisie).length;
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-violet-50 px-4 py-10">
        <div className="mx-auto max-w-lg">
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 text-3xl shadow-lg shadow-indigo-200">
              📚
            </div>
            <h1 className="text-3xl font-bold text-slate-800">Vocab Trainer</h1>
            <p className="mt-2 text-slate-500">
              Choisissez une liste, un mode et les numéros à réviser.
            </p>
          </div>

          {/* Mode */}
          <div className="mt-8">
            <div className="mb-2 text-center text-sm font-semibold uppercase tracking-wide text-slate-400">
              Mode
            </div>
            <div className="flex justify-center gap-2">
              {(["direct", "inverse"] as Mode[]).map((md) => (
                <button
                  key={md}
                  onClick={() => setModeChoisi(md)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    modeChoisi === md
                      ? "bg-violet-500 text-white shadow-md shadow-violet-200"
                      : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {MODE_LABEL[md]}
                </button>
              ))}
            </div>
          </div>

          {/* Menu de sélection des listes (2 catégories) */}
          <div className={`${carteBase} mt-6 p-5`}>
            <div className="mb-3 text-center text-sm font-semibold uppercase tracking-wide text-slate-400">
              Sélection de la liste
            </div>

            {[false, true].map((secondaire) => {
              const groupe = [...new Set(liste.map((m) => m.liste))]
                .filter((lst) => estSecondaire(lst) === secondaire)
                .sort((a, b) => a.localeCompare(b));
              if (groupe.length === 0) return null;
              return (
                <div key={String(secondaire)} className="mb-4 last:mb-0">
                  <div className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-400">
                    {secondaire ? "🔖 Listes secondaires" : "⭐ Listes principales"}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {groupe.map((lst) => (
                      <button
                        key={lst}
                        onClick={() => {
                          setListeChoisie(lst);
                          setSelectionNumeros("");
                          setErreurSelection("");
                        }}
                        className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                          listeChoisie === lst
                            ? "bg-indigo-500 text-white shadow-md shadow-indigo-200"
                            : "bg-white text-indigo-500 ring-1 ring-slate-200 hover:bg-slate-50"
                        }`}
                      >
                        {nomListe(lst)}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sélection de segment par numéros */}
          <div className={`${carteBase} mt-6 p-5`}>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-700">
                🎯 Numéros à réviser
              </span>
              <button
                className="text-xs font-semibold text-indigo-500 hover:underline"
                onClick={() => setPage("revision")}
              >
                📄 Voir la liste
              </button>
            </div>
            <input
              className={champ}
              placeholder={`Ex : 1-5, 8, 12-15 (vide = tout, 1-${nbTotal})`}
              value={selectionNumeros}
              onChange={(e) => {
                setSelectionNumeros(e.target.value);
                setErreurSelection("");
              }}
              onKeyDown={(e) =>
                e.key === "Enter" && demarrerQuiz(langueChoisie, listeChoisie, modeChoisi, nums)
              }
            />
            {erreurSelection && (
              <p className="mt-2 text-sm font-medium text-red-500">{erreurSelection}</p>
            )}
            {nums && (
              <p className="mt-2 text-xs text-slate-400">
                Sélection : {nums.length} numéros ({formatNumeros(nums).slice(0, 60)}
                {nums.length > 20 ? "…" : ""})
              </p>
            )}
          </div>

          {/* Langues */}
          <div className="mt-6 grid grid-cols-2 gap-4">
            {(["en", "de"] as Langue[]).map((l) => {
              let nb = liste.filter((m) => m.langue === l && m.liste === listeChoisie).length;
              if (nums) nb = liste.filter(
                (m) => m.langue === l && m.liste === listeChoisie && nums.includes(m.numero)
              ).length;
              return (
                <button
                  key={l}
                  onClick={() => demarrerQuiz(l, listeChoisie, modeChoisi, nums)}
                  className={`${carteBase} flex flex-col items-center gap-2 px-6 py-8 transition hover:-translate-y-0.5 hover:shadow-xl`}
                >
                  <span className="text-4xl">{LANG_FLAG[l]}</span>
                  <span className="text-lg font-semibold text-slate-800">{LANG_LABEL[l]}</span>
                  <span className="text-sm text-slate-400">{nb} mots</span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex justify-center">
            <button className={boutonSecondaire} onClick={() => setPage("liste")}>
              ✏️ Gérer mes listes
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ---------------- Révision (liste des numéros) ---------------- */
  if (page === "revision") {
    const mots = liste
      .filter((m) => m.liste === listeChoisie)
      .sort((a, b) => a.numero - b.numero);
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-violet-50 px-4 py-8">
        <div className="mx-auto max-w-2xl">
          <div className="mb-6 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-slate-800">📄 {nomListe(listeChoisie)}</h1>
            <button
              className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
              onClick={() => setPage("accueil")}
            >
              ← Retour
            </button>
          </div>

          <div className={`${carteBase} divide-y divide-slate-100 p-2`}>
            {mots.map((m) => (
              <div key={m.id} className="flex items-center gap-3 px-3 py-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-600">
                  {m.numero}
                </span>
                <span className="flex-1 font-medium text-slate-800">
                  {m.mot}
                  {m.note && (
                    <span className="ml-1.5 text-xs font-semibold text-red-500">
                      ({m.note})
                    </span>
                  )}
                </span>
                <span className="text-slate-300">→</span>
                <span className="flex-1 text-slate-600">{m.traduction}</span>
                <span className="shrink-0 text-xs text-slate-300">{LANG_FLAG[m.langue]}</span>
              </div>
            ))}
          </div>

          <p className="mt-4 text-center text-sm text-slate-400">
            {mots.length} mots. Utilisez ces numéros pour réviser segment par segment.
          </p>
        </div>
      </div>
    );
  }

  /* ---------------- Gestion des listes ---------------- */
  if (page === "liste") {
    const listesExistantes = [...new Set(liste.map((m) => m.liste))];
    const motsEdites = liste
      .filter((m) => m.liste === listeChoisie)
      .sort((a, b) => a.numero - b.numero);
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-violet-50 px-4 py-8">
        <div className="mx-auto max-w-2xl">
          <div className="mb-6 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-slate-800">✏️ Mes listes</h1>
            <button
              className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
              onClick={() => setPage("accueil")}
            >
              ← Retour
            </button>
          </div>

          {/* Import intelligent */}
          <div className={`${carteBase} p-5`}>
            <button
              className="flex w-full items-center justify-between text-left"
              onClick={() => {
                setImportOuvert((o) => !o);
                setMessageImport("");
              }}
            >
              <span className="font-semibold text-slate-700">🧠 Import intelligent</span>
              <span className="text-sm text-slate-400">{importOuvert ? "▲" : "▼"}</span>
            </button>
            {!importOuvert && (
              <p className="mt-2 text-xs text-slate-400">
                Collez une liste brute (une ligne par mot, « mot = traduction ») et elle est
                intégrée directement à l'application.
              </p>
            )}
            {importOuvert && (
              <div className="mt-4 flex flex-col gap-3">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    className={`${champ} sm:flex-1`}
                    placeholder="Nom de la liste (ex : Les vêtements, ou Le salon ( bis ) pour la mettre en secondaire)"
                    value={importNom}
                    onChange={(e) => {
                      setImportNom(e.target.value);
                      setMessageImport("");
                    }}
                  />
                  <select
                    className={`${champ} sm:w-36`}
                    value={importLangue}
                    onChange={(e) => setImportLangue(e.target.value as Langue)}
                  >
                    <option value="de">🇩🇪 Allemand</option>
                    <option value="en">🇬🇧 Anglais</option>
                  </select>
                </div>
                <textarea
                  className={`${champ} min-h-40 font-mono text-sm`}
                  placeholder={"Collez ici, par exemple :\n1 Der Teppich = le tapis\n2 Die Tapete = le papier peint\n…"}
                  value={importTexte}
                  onChange={(e) => {
                    setImportTexte(e.target.value);
                    setMessageImport("");
                    // détection automatique de l'allemand (umlauts / ß)
                    if (/[äöüßÄÖÜ]/.test(e.target.value)) setImportLangue("de");
                  }}
                />
                {importTexte.trim() && (
                  <p className="text-xs text-slate-400">
                    Aperçu : {parseListeImport(importTexte).length} mots détectés.
                  </p>
                )}
                {messageImport && (
                  <p
                    className={`text-sm font-medium ${
                      messageImport.startsWith("✅") ? "text-green-600" : "text-red-500"
                    }`}
                  >
                    {messageImport}
                  </p>
                )}
                <button className={boutonPrimaire} onClick={importerListe}>
                  ⚡ Intégrer la liste
                </button>
              </div>
            )}
          </div>

          {/* Sélection de la liste à afficher / modifier */}
          <div className={`${carteBase} p-5`}>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              📁 Liste à modifier
            </label>
            <select
              className={`${champ} cursor-pointer font-semibold`}
              value={listesExistantes.includes(listeChoisie) ? listeChoisie : listesExistantes[0] || ""}
              onChange={(e) => {
                setListeChoisie(e.target.value);
                setSelectionNumeros("");
                setErreurSelection("");
                setNouvelleListe(e.target.value);
              }}
            >
              {listesExistantes.map((lst) => (
                <option key={lst} value={lst}>
                  {nomListe(lst)} ({liste.filter((m) => m.liste === lst).length} mots)
                </option>
              ))}
            </select>
          </div>

          {/* Ajouter un mot */}
          <div className={`${carteBase} mt-4 p-5`}>
            <h2 className="mb-3 font-semibold text-slate-700">
              ➕ Ajouter un mot à « {nouvelleListe === "__nouvelle" ? "…" : nomListe(nouvelleListe)} »
            </h2>
            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-3 sm:flex-row">
                <select
                  className={`${champ} sm:w-36`}
                  value={nouvelleLangue}
                  onChange={(e) => setNouvelleLangue(e.target.value as Langue)}
                >
                  <option value="de">🇩🇪 Allemand</option>
                  <option value="en">🇬🇧 Anglais</option>
                </select>
                <select
                  className={`${champ} sm:flex-1`}
                  value={nouvelleListe}
                  onChange={(e) => {
                    setNouvelleListe(e.target.value);
                    setNomNouvelleListe("");
                  }}
                >
                  {listesExistantes.map((lst) => (
                    <option key={lst} value={lst}>
                      📁 {nomListe(lst)}
                    </option>
                  ))}
                  <option value="__nouvelle">➕ Nouvelle liste…</option>
                </select>
              </div>
              {nouvelleListe === "__nouvelle" && (
                <input
                  className={champ}
                  placeholder="Nom de la nouvelle liste (ex : Les vêtements)"
                  value={nomNouvelleListe}
                  onChange={(e) => setNomNouvelleListe(e.target.value)}
                />
              )}
              <input
                className={champ}
                placeholder="Mot (ex : der Schrank)"
                value={nouveauMot}
                onChange={(e) => setNouveauMot(e.target.value)}
              />
              <input
                className={champ}
                placeholder="Traduction en français (ex : l'armoire)"
                value={nouvelleTrad}
                onChange={(e) => setNouvelleTrad(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && ajouterMot()}
              />
              <button className={`${boutonPrimaire} w-full`} onClick={ajouterMot}>
                Ajouter le mot
              </button>
            </div>
            <p className="mt-2 text-xs text-slate-400">
              Le numéro est attribué automatiquement à la fin de la liste.
            </p>
          </div>

          {/* Mots de la liste sélectionnée */}
          <div className={`${carteBase} mt-4 p-5`}>
            <h2 className="mb-3 font-semibold text-slate-700">
              📄 {nomListe(listeChoisie)}{" "}
              <span className="text-sm font-normal text-slate-400">
                ({motsEdites.length} mots)
              </span>
            </h2>
            {motsEdites.length === 0 ? (
              <p className="text-sm text-slate-400">
                Cette liste est vide. Ajoutez des mots ci-dessus.
              </p>
            ) : (
              <div className="space-y-2">
                {motsEdites.map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 ring-1 ring-slate-100"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-600">
                      {m.numero}
                    </span>
                    <span className="flex-1 font-medium text-slate-800">
                      {m.mot}{" "}
                      <span className="text-xs text-slate-300">{LANG_FLAG[m.langue]}</span>
                      {m.note && (
                        <span className="ml-1.5 text-xs font-semibold text-red-500">
                          ({m.note})
                        </span>
                      )}
                    </span>
                    <span className="text-slate-300">→</span>
                    <input
                      className="flex-1 rounded-lg bg-transparent px-2 py-1 text-slate-600 outline-none transition focus:bg-white focus:ring-2 focus:ring-indigo-100"
                      value={m.traduction}
                      onChange={(e) => modifierTraduction(m.id, e.target.value)}
                    />
                    <button
                      className="rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                      onClick={() => supprimerMot(m.id)}
                      title="Supprimer"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <p className="mt-4 text-center text-xs text-slate-400">
            Vos listes sont enregistrées automatiquement sur cet appareil.
          </p>
        </div>
      </div>
    );
  }

  /* ---------------- Quiz ---------------- */
  if (page === "quiz") {
    const q = fileQuestions[indexQuestion];
    const total = fileQuestions.length;
    if (!q) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50">
          <div className="text-center">
            <p className="text-slate-500">Aucun mot dans la liste pour cette langue.</p>
            <button className={`${boutonPrimaire} mt-4`} onClick={() => setPage("liste")}>
              Ajouter des mots
            </button>
          </div>
        </div>
      );
    }
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-violet-50 px-4 py-8">
        <div className="mx-auto max-w-lg">
          <div className="mb-4 flex items-center justify-between">
            <button
              className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
              onClick={() => setPage("accueil")}
            >
              ← Quitter
            </button>
            <span className="text-sm font-medium text-slate-400">
              Question {indexQuestion + 1} / {total}
            </span>
          </div>

          <div className="mb-5 h-2 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all"
              style={{ width: `${((indexQuestion + (resultat ? 1 : 0)) / total) * 100}%` }}
            />
          </div>

          <div className={`${carteBase} p-8 text-center`}>
            <div className="text-sm font-semibold uppercase tracking-wide text-indigo-400">
              {modeChoisi === "direct"
                ? `${LANG_FLAG[q.langue]} Traduisez en français`
                : `🇫🇷 Traduisez en ${LANG_LABEL[q.langue].toLowerCase()}`}
            </div>
            <div className="mt-4 text-4xl font-bold text-slate-800">
              {modeChoisi === "direct" ? q.mot : q.traduction}
            </div>
            {q.note && (
              <div className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-red-500 ring-1 ring-red-100">
                ({q.note})
              </div>
            )}

            <input
              ref={inputRef}
              className={`${champ} mt-6 text-center text-lg`}
              placeholder="Votre réponse…"
              value={reponse}
              disabled={resultat !== null}
              onChange={(e) => setReponse(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  if (resultat === null) valider();
                  else questionSuivante();
                }
              }}
            />

            {resultat === null ? (
              <button className={`${boutonPrimaire} mt-5 w-full`} onClick={valider}>
                Valider
              </button>
            ) : (
              <div className="mt-5">
                <div
                  className={`rounded-xl px-4 py-3 font-semibold ${
                    resultat === "bon"
                      ? "bg-green-50 text-green-600"
                      : "bg-red-50 text-red-600"
                  }`}
                >
                  {resultat === "bon" ? "✅ Correct !" : `❌ La bonne réponse était : ${modeChoisi === "direct" ? q.traduction : q.mot}`}
                </div>
                {resultat === "faux" && (
                  <button className={boutonRaison} onClick={javaisRaison}>
                    👍 J'avais raison !
                  </button>
                )}
                <button className={`${boutonPrimaire} mt-4 w-full`} onClick={questionSuivante}>
                  {indexQuestion + 1 >= total
                    ? erreurs.length > 0
                      ? "🟡 Passer en correction"
                      : "Voir mes résultats"
                    : "Mot suivant →"}
                </button>
              </div>
            )}
          </div>

          <div className="mt-4 text-center text-sm font-medium text-slate-400">
            Score : {score} / {indexQuestion + (resultat ? 1 : 0)}
          </div>
        </div>
      </div>
    );
  }

  /* ---------------- Correction ---------------- */
  if (page === "correction") {
    const q = fileCorrection[0];
    if (!q) return null;
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 px-4 py-8">
        <div className="mx-auto max-w-lg">
          <div className="mb-4 flex items-center justify-between">
            <button
              className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
              onClick={() => setPage("accueil")}
            >
              ← Quitter
            </button>
            <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-yellow-600 ring-1 ring-yellow-200">
              🟡 Correction
            </span>
          </div>

          <div className={`${carteBase} border-2 border-yellow-300 p-8 text-center`}>
            <div className="text-sm font-semibold uppercase tracking-wide text-yellow-500">
              {modeChoisi === "direct"
                ? `${LANG_FLAG[q.langue]} Traduisez en français`
                : `🇫🇷 Traduisez en ${LANG_LABEL[q.langue].toLowerCase()}`}
            </div>
            <div className="mt-4 text-4xl font-bold text-slate-800">
              {modeChoisi === "direct" ? q.mot : q.traduction}
            </div>
            {q.note && (
              <div className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-red-500 ring-1 ring-red-100">
                ({q.note})
              </div>
            )}

            <input
              ref={inputRef}
              className={`${champ} mt-6 text-center text-lg`}
              placeholder="Votre réponse…"
              value={reponseC}
              disabled={resultatC !== null}
              onChange={(e) => setReponseC(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  if (resultatC === null) validerCorrection();
                  else correctionSuivante();
                }
              }}
            />

            {resultatC === null ? (
              <button className={`${boutonJaune} mt-5 w-full`} onClick={validerCorrection}>
                Valider
              </button>
            ) : (
              <div className="mt-5">
                <div
                  className={`rounded-xl px-4 py-3 font-semibold ${
                    resultatC === "bon"
                      ? "bg-green-50 text-green-600"
                      : "bg-red-50 text-red-600"
                  }`}
                >
                  {resultatC === "bon"
                    ? "✅ Correct !"
                    : `❌ La bonne réponse était : ${modeChoisi === "direct" ? q.traduction : q.mot}`}
                </div>
                {resultatC === "faux" && (
                  <button className={boutonRaison} onClick={javaisRaisonCorrection}>
                    👍 J'avais raison !
                  </button>
                )}
                <button className={`${boutonJaune} mt-4 w-full`} onClick={correctionSuivante}>
                  {resultatC === "bon" && fileCorrection.length === 1
                    ? "🎉 Terminer la correction"
                    : "Mot suivant →"}
                </button>
              </div>
            )}
          </div>

          <p className="mt-4 text-center text-sm font-medium text-yellow-600">
            {fileCorrection.length} mot{fileCorrection.length > 1 ? "s" : ""} à retravailler
            — les mots ratés reviennent jusqu'à la réussite.
          </p>
        </div>
      </div>
    );
  }

  /* ---------------- Résultats ---------------- */
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-violet-50 px-4 py-10">
      <div className="mx-auto max-w-lg">
        <div className={`${carteBase} p-8 text-center`}>
          <div className="text-5xl">{score === fileQuestions.length ? "🏆" : score / Math.max(fileQuestions.length, 1) >= 0.5 ? "👍" : "💪"}</div>
          <h1 className="mt-3 text-2xl font-bold text-slate-800">Terminé !</h1>
          <div className="mt-4 text-4xl font-bold text-indigo-500">
            {score} / {fileQuestions.length}
          </div>
          <p className="mt-2 text-slate-400">
            {score === fileQuestions.length
              ? "Parfait, vous maîtrisez tout !"
              : score / fileQuestions.length >= 0.5
              ? "Bon travail, continuez !"
              : "Courage, la pratique paie !"}
          </p>

          {erreurs.length > 0 && (
            <div className="mt-6 rounded-xl bg-red-50 p-4 text-left ring-1 ring-red-100">
              <div className="mb-2 text-sm font-semibold text-red-500">À revoir :</div>
              {erreurs.map((e) => (
                <div key={e.id} className="text-sm text-slate-600">
                  {e.mot} <span className="text-slate-300">→</span>{" "}
                  <span className="font-semibold">{e.traduction}</span>
                </div>
              ))}
            </div>
          )}

          <div className="mt-6 flex flex-col gap-3">
            <button
              className={boutonPrimaire}
              onClick={() => {
                const nums = parseNumeros(selectionNumeros);
                let mots = liste.filter((m) => m.langue === langueChoisie && m.liste === listeChoisie);
                if (nums) mots = mots.filter((m) => nums.includes(m.numero));
                if (mots.length > 0) {
                  setFileQuestions(shuffle(mots));
                  setIndexQuestion(0);
                  setScore(0);
                  setErreurs([]);
                  setReponse("");
                  setResultat(null);
                  setPage("quiz");
                } else {
                  setPage("accueil");
                }
              }}
            >
              🔁 Rejouer
            </button>
            <button className={boutonSecondaire} onClick={() => setPage("accueil")}>
              ← Accueil
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
