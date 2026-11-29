# Constance

PWA de suivi d'habitudes (régularité, pas performance). Multi-utilisateurs (chacun ses données), dark mode uniquement, iPhone 390 px d'abord.
En ligne : https://theohls.github.io/constance/ (repo public TheoHls/constance, déployé à chaque push sur main).

**Mets ce fichier à jour à la fin de chaque session** (état, décisions, points ouverts). Il est public : aucune donnée personnelle ni clé.

## Règles
- Figma est la source de vérité : fileKey `Fd7UWF1snuqUVdf2ocQJco`. Pages : Ui-kit `41:827`, Design `47:2414`, Moodboard (à ignorer).
- `DESIGN_SYSTEM.md` = référence globale (tokens, styles, composants, écrans). En cas d'écart, Figma gagne.
- Figma : passer par le navigateur intégré, pas par le connecteur MCP (demande de l'utilisateur). Lecture seule, sauf demande explicite : alors édition dans le navigateur, sur des copies, sans toucher aux écrans existants. Info manquante : demander.
- Gouvernance Figma = l'utilisateur. Tout état, prop ou variante visuelle existe d'abord sur le composant Figma (Ui-kit), avec son accord, avant d'être codé. Un override sur un écran ou un écran validé ne suffit pas : demander avant, jamais après. Signaler tout écart code / Figma.
- Ne pas envoyer de captures Figma : l'utilisateur vérifie dans Figma.
- N'inventer aucune valeur. S'il manque un état, une valeur ou un écran : s'arrêter et demander.
- Lire les descriptions des composants Figma. Un composant React par composant Figma, mêmes noms, variantes = props typées.
- Les composants n'utilisent que les alias, sauf la palette d'habitude. Pas d'hexa en dur.
- Comparer chaque écran à get_screenshot.
- Une phase à la fois : commit + push, résumé, puis attendre la validation. Répondre en français.

## Stack
Vite + React + TypeScript strict, Tailwind 4, React Router, vite-plugin-pwa, Hugeicons, Supabase (phase 5). `base` = `/constance/`, `404.html` copié au build.
Commandes : `npm run dev`, `npm run build` (typecheck inclus), `npm run preview`.
`.nvmrc` fixe Node (donc npm) à l'identique en local et en CI, sinon `npm ci` échoue sur le lockfile.

## Structure
- `src/styles/tokens.css` : primitives + alias. `src/styles/theme.css` : thème Tailwind et styles de texte (`type-h1`, `type-text-md`…).
- Classes : `bg-background-*`, `text-text-icon-*`, `border-border-*`, espacements et rayons nommés comme dans Figma (`p-16` = 16 px, `rounded-24`).
- `src/lib/dates.ts` : dates locales `YYYY-MM-DD` (type `Day`), semaines, formats.
- `src/lib/habitColors.ts` : `accentStyle(color)` pose `--accent` et `--accent-on` sur le conteneur de l'habitude.
- `src/lib/autoUpdate.ts` : recharge l'app quand une nouvelle version est prête (hors sheet ouverte ou saisie). Pour tester en ligne : vérifier l'URL du script chargé, le service worker peut servir l'ancienne version.
- `src/components/` : un composant par composant Figma. États Empty/Filled/Focus des inputs = valeur + focus.
- `src/pages/` : Home, HabitDetail, Notes, SignIn + sheets (HabitSheets, NoteSheet, ChooseMonthSheet). Routes `/`, `/habits/:id`, `/habits/:id/notes`, `/sign-in` (`?expired`), `/kit`.
- `src/lib/supabase.ts`, `src/data/auth.tsx` : client, session, `RequireAuth`. SQL : `supabase/migrations/`.
- `src/data/store.tsx` : `useStore()`. Affiché = enregistré + modifications en attente ; écritures en file, une par une . Échec : Save error, Try again ou Cancel (annule toutes les modifications en attente). Notes : affichées seulement une fois enregistrées, la sheet reste ouverte en cas d'échec. Relecture au retour dans l'app. `src/data/remote.ts` : requêtes Supabase. Mode démo : données factices en mémoire.
- `src/components/Icon.tsx` : icônes Icon/*, trait 2 px à toutes les tailles. `src/pages/Kit.tsx` : page `/kit`.

## Décisions
- Accent = teinte /300 (Yellow /200), on-accent = /950. Primary (blanc) jamais lié à une habitude, Accent oui.
- Typo selon Figma : titres Plus Jakarta Sans SemiBold, textes Inter Regular et Medium (le brief disait Inter Regular et Semi Bold).
- Letter-spacing des titres en %, line-height 100 = Auto.
- Tokens alignés sur `DESIGN_SYSTEM.md`.
- Text-Icon/inverted = Neutral/950.
- Connexion : lien magique + code à saisir dans la PWA (iOS sépare Safari et PWA). Écrans Figma ajoutés et validés : Sign in · Code `176:8149`, Code filled `176:8217`, Code invalid `176:8272` (remplacent Check your email, supprimé de Figma), Send error `193:8251`, Code error `193:8206`.
- Inscriptions ouvertes : n'importe quel e-mail reçoit un code et crée son compte (`shouldCreateUser: true`), pour tester entre amis. E-mails envoyés par SMTP Gmail. Sans variables Supabase : mode démo sans connexion.
- `anon key` et URL Supabase : secrets GitHub, jamais dans le code.
- 18 couleurs d'habitude : 17 teintes + Neutral/300, Yellow par défaut.
- Boutons empilés : gap 16, jamais 8.
- Large text input : ni compteur ni limite de caractères.
- Segment actif `Background/selected`, texte inactif secondary : validé.
- Auteur des commits : adresse noreply GitHub.
- Web : pas de responsive, colonne mobile de 390 px centrée dès 640 px. Les overlays (Bottom sheet…) doivent rester dans cette colonne.

## Règles métier
- Semaine lundi-dimanche, dates locales.
- Home : le bouton check = aujourd'hui (optimiste), précédé de 14 Day dot pour les jours d'avant (hier à droite).
- Home : appui long sur une carte puis glisser = réordonner (`194:8414`, `useReorder`), sans bordure sur la carte soulevée. Roue Settings (`194:8260`) = Sign out (`195:8558`).
- Vider une note en l'éditant puis Save la supprime, sans confirmation (`196:9263`).
- Day dot Inactive (75 %, sans bordure) existe en S, M, L et « M + note » (Today=false).
- Habit card (Home) : jours avant la création de l'habitude = Day dot Inactive (L), sauf s'ils sont cochés (`createdDay` passé depuis Home).
- Heatmap : jours avant la création ou après aujourd'hui = Day dot Inactive (`235:9529`), sauf jour coché. Un jour noté hors période = « M + note » Inactive. Les notes peuvent être écrites avant la date de création.
- Quit : cochée d'office de `quit_since` à aujourd'hui, jours ratés = checkins `done = false`, croix au lieu du check (`CheckButton type`), aide sous le toggle. Changer de type : le passé est gardé, la règle change aujourd'hui.
- Jours antérieurs au début : modifiables un par un (Build et Quit), sans jamais avancer le début. Validé.
- Create / Edit : Save fixe en bas (Sheet footer `235:9800`, surface 75 %, flou).
- Bottom sheet : poignée glissée vers le bas = Cancel. `overflow-clip` sur le dialog, sinon le focus le fait défiler à l'ouverture.
- Heatmap : 26 semaines défilantes, anneau Today. Fondu de chaque côté où il reste à défiler, grille jusqu'au bord droit de la carte. Nom de mois aligné sur la colonne du 1er du mois (Figma les place au hasard). Écran Notes : Day dot « M + note » les jours avec note.
- Rattrapage d'un jour passé : appui dans le Calendar, ou sheet Add note, Pick a date puis bouton check.
- Calendar (Habit detail) : choix du mois, appui = cocher / décocher le jour (jours à venir inactifs), appui long = ajouter une note.
- Note = un jour + un texte, liée à une habitude, Done/Not done selon le check du jour.
- Create : Save désactivé si nom vide. Edit : quitter avec changements ouvre Unsaved changes. Delete habit supprime checks et notes.

## Données (phase 5)
Toutes avec `user_id uuid default auth.uid()` et RLS `user_id = auth.uid()`, SQL en migration :
- habits : id, name, description, type (build | quit), color, position, created_at
- habits.quit_since (0002)
- checkins : id, habit_id (cascade), day, done (0002), unique(habit_id, day)
- notes : id, habit_id (cascade), day, body, created_at, updated_at
Auth : supabase-js, flowType pkce, session persistante. Expliquer ensuite comment désactiver les inscriptions.

## Phases
- [x] 0. Projet, PWA, GitHub Pages
- [x] 1. Tokens, typo, icônes
- [x] 2. Composants de base + /kit
- [x] 3. Composants composés
- [x] 4. Écrans, données factices
- [x] 5. Supabase, RLS, auth : en ligne, envoi par Gmail dédié + mot de passe d'application, connexion réelle testée par l'utilisateur (`docs/supabase.md`)
- [x] 6. Vraies données : validé par l'utilisateur sur le vrai projet
- [x] 7. Finitions PWA : icône, encoche (bandeau noir dans ScreenHeader, sheets sous l'encoche), clavier (`useKeyboard` dans BottomSheet), portrait : validé sur iPhone

## Points ouverts
- REPRISE : toutes les phases sont validées. Day dot Inactive dans Habit card et notes hors période en ligne, à regarder sur iPhone. Description Figma du Day dot : dit encore « Heatmap only » pour Inactive. Audit Figma / app fait (variables, styles, composants ; écrans : textes et structure, pas au pixel), écarts corrigés dans Figma.
- Figma dans le navigateur intégré : lien `?node-id=`, ~15 s de chargement, clic Cmd pour un calque. `window.figma` (API plugin) sert à lire et sélectionner ; copier / Paste to replace : menu contextuel, pas le clavier. Relevé : `docs/figma-notes.md`.
- Large text input : dans Figma, Counter existe encore mais Show counter = False par défaut ; non repris dans le code.
- Habit card : DESIGN_SYSTEM dit Text md pour le nom ; le code suit Figma, Text xl et Neutral/200 (primitive, seule exception aux alias, aussi pour le titre de Add note).
- Icône check de Habit card : pas un Icon/*, tracé repris dans `docs/figma-notes.md`.
- `Visuels/` (originaux, non commités) : Background_Visual = Sign in, Habit_Empty = Home vide, Note_Empty = Notes vide. Copies utilisées dans `src/assets/`. Icône de l'app : Figma `219:9459`, exportée dans `public/` (180, 192, 512).
- npm audit : 4 alertes modérées via vite-plugin-pwa, build seulement.
- Choix hors Figma : défilement de la Heatmap, appui long 500 ms, animation de la sheet 250 ms, glissement de fermeture 80 px ou geste rapide, « Today ».
- `focus-ring` (focus clavier, Border/focus) n'existe pas dans Figma : ajout d'accessibilité.
- Plusieurs notes possibles le même jour. Chargement et erreurs : codés depuis Home · Loading `219:8655`, Home · Load error `219:8854`, Home · Save error `219:8895`, Notes · Save error `219:9093`. Loading n'est dessiné que pour Home (écran noir ailleurs). Pas de hors ligne.
- Text-Icon/inverted est lié au H1 de Home et Habit detail dans Figma, mais rendu blanc : le code utilise default.
