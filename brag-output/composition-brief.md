# Composition Brief : HECM — École Leader

## Objectif
Produire une vidéo de lancement de 20 secondes (`1920x1080`, 30 fps) mettant en valeur le portail **HECM — École Leader** à travers sa façade réelle, son moteur de recherche par domaine métier (`/formations`), sa couverture nationale sur 10 campus au Bénin et son parcours Passeport HECM.

## Livrables attendus
- Dossier de composition : `brag-output/composition/`
- Vidéo rendue : `brag-output/brag.mp4`
- Affiche (frame 0 intégrée) : `brag-output/brag.jpg`
- Texte de partage : `brag-output/share-copy.txt`
- Format : `landscape` — `1920x1080` à `30 fps`
- Durée totale : `20.00s` (600 images)

## Matériel source du projet
- Racine du projet : `/`
- Fichiers sources lus : `index.html`, `src/index.css`, `src/i18n/content.ts`, `src/components/Hero.tsx`, `src/components/FormationsPage.tsx`, `src/components/CampusSection.tsx`, `src/components/PassportSection.tsx`, `src/utils/beninMapPaths.ts`, `src/data/formationsCatalogAdditions.ts`, `public/llms.txt`
- Nom officiel : `HECM — École Leader` (`Haute École de Commerce et de Management`)
- Accroche verbatim : `Commencez ici. Continuez partout.`
- Parcours réel mis en avant : saisie de `cybersécurité` dans `/formations` → résultat `SSI · Licence (BAC+3) — Sécurité des Systèmes Informatiques`
- Mentions vérifiées à l’écran :
  - `25+ années d’existence (depuis 1999)`
  - `50 000+ apprenants formés`
  - `10 campus officiels au Bénin`
  - `40 filières Licence (25) & Master (15)`
  - `SSI · Sécurité des Systèmes Informatiques · Licence (BAC+3)`
  - `Passeport HECM : 01 Licence · 02 Stage ou alternance · 03 Master ou mobilité 1‑2‑1 Chine · 04 Premier poste`

## Identité visuelle exacte
- Vert Nuit : `#0B2A1C`
- Ivoire : `#F6F3EC`
- Vert HECM / Palmier : `#00A54F` / `#00743A`
- Rouge Brique CTA : `#B5121B`
- Encre / Ardoise : `#14181A` / `#4A524E`
- Titres : `EB Garamond`
- Interface & corps : `IBM Plex Sans`

## Audio & Repères rythmiques
- Musique : `assets/music/happy-beats-business-moves-vol-12-by-ende-dot-app.mp3` (109.96 BPM, volume `0.34`, fade-in `0.4s`, fade-out `18.6s → 20.0s`)
- Données audio-réactives : `assets/music/rms-30fps.json` (600 échantillons RMS normalisés utilisés pour faire respirer le halo émeraude et l’élévation des cartes)
- Temps forts verrouillés (`strong_beat` de `.music-cues.md`) :
  - `// beat-locked: 8.74s` — ancrage de la fiche `SSI — Sécurité des Systèmes Informatiques`
  - `// beat-locked: 10.93s` — ouverture de la carte des 10 campus du Bénin
  - `// beat-locked: 13.11s` — révélation du Passeport HECM et de la mobilité 1‑2‑1
  - `// beat-locked: 17.47s` — atterrissage du logo officiel et du CTA final
- Grille séquentielle (`// beat-grid`) : illumination progressive des 10 campus entre `11.46s` et `15.29s` (~1 campus / `0.35s` avec maintien permanent)
- SFX sélectionnés (tous faibles/moyens en risque HF, copies locales dans `assets/sfx/`) :
  - `assets/sfx/interface/drop_001.ogg` (`4.29s`, `13.01s`)
  - `assets/sfx/interface/click_003.ogg` (`4.91s`)
  - `assets/sfx/keyboard/keypress-*.wav` (`5.20s` → `6.45s`, niveau `0.28`)
  - `assets/sfx/impact/impactSoft_medium_001.ogg` (`6.95s`, `10.83s`)
  - `assets/sfx/impact/impactBell_heavy_000.ogg` (`17.37s`)

## Contraintes d’exécution locales
- Moteur de composition : Page HTML/CSS/SVG déterministe pilotée par `window.setVideoTime(t)` (`brag-output/composition/index.html`) avec lecture interactive autonome et capture frame par frame via Chromium headless (`playwright-cli`) + mixage et encodage `ffmpeg` vers `brag-output/brag.mp4`.
- Toutes les affirmations à l’écran sont strictement vérifiées dans le code source du projet.
