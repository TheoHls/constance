# Relevé Figma

Lu dans le fichier, sert de référence quand Figma n'est pas accessible.

## Button (41:1399)
Props : Kind (Primary, Secondary, Ghost, Accent, Danger), Size (L, M, S), State (Default, Disabled), Label, Show leading icon (false), Leading icon (Add), Show trailing icon (false), Trailing icon (Chevron right).
- Rayon full, gap Spacing/8, padding vertical 0, largeur Hug. Disabled = opacité 40 %.
- L : h 48, px Spacing/20, Text lg. M : h 40, px 16, Text sm. S : h 32, px 12, Text sm.
- Fond / texte : Primary inverted / inverted, Secondary elevated / default, Ghost aucun / default, Accent accent / on-accent, Danger elevated / danger.
- Icônes : L 20, M 20, S 16.

## Icon button (41:1436)
Props : Kind (mêmes), Size (L 48, M 40, S 32), Icon (Add). Pas d'état Disabled. Rayon full, mêmes couleurs que Button.
- Icône : L 22, M 20, S 18.

## Segmented control (47:2166)
Props : Selected (First, Second), Option 1 « Build a habit », Option 2 « Quit a habit ». 350 x 48, p Spacing/4, gap 4, rayon full, Background/elevated, bordure 1 Border/strong. Segment actif Background/selected, Text-Icon/default ; autre Text-Icon/secondary. Text sm. (Couleur du segment actif et du texte inactif déduites des couleurs de sélection et du rendu.)

## Color dot (54:25186)
48 px, rayon full. Selected = ombres spread 2 Neutral/900 + spread 4 couleur.

## Day dot (75:16158)
S 8, M 12, L 16, « M + note » = M + Note icon. Done = Background/accent, Not done = Background/elevated + bordure intérieure 1 Border/subtle (hors Today). Inactive (S, M, L, M + note, Today=false) = Background/elevated, 75 %, sans bordure, Note icon Light. Today = 2 ombres (blanc spread 2 + surface spread 1).

## Habit card (42:7796)
374 de large, p Spacing/20, gap 16, rayon 24, Background/surface, bordure Border/default. Titre Text xl, Neutral/200. Points : gap 7, alignés à droite, débordement masqué. Bouton check 40 px : non coché elevated + bordure 2,5 Neutral/500, icône Border/strong ; coché accent, icône on-accent. Check : `M5 13.2592L7.58583 15.9568C8.2525 16.6523 8.58583 17 9.00004 17C9.41425 17 9.74759 16.6523 10.4143 15.9568L19 7`, trait 3.

## Text input (41:1479)
340 large, gap 8. Label Text sm secondary. Champ h 52, px 16, gap 12, rayon 16, Background/elevated, valeur Text md, icône 20. Bordure intérieure 1,5 : Empty/Filled/Disabled Border/default, Error Border/danger ; Focus 2 Border/focus. Placeholder tertiary. Disabled = opacité 45 %.
Helper : Text xs tertiary, danger en Error.

## Large text input (41:1490)
Même cadre, p 16, champ 92 (valeur 57 min). Pas de compteur ni de limite (décision utilisateur). Disabled 45 %.

## Picker column (47:2406)
160 x 171, gap 8, centré. Label caption tertiary. Items h 44, rayon 12, Text md tertiary ; Item 1 opacité 50 %. Selected Background/elevated, Text-Icon/default.

## Note icon (86:5831)
Rectangles 6x1 (y 0), 6x1 (y 2), 4x1 (y 4). Light Background/inverted, Dark Background/surface.

## Heatmap (90:6586)
358 x 177, p 16, gap 8, rayon 24, Background/surface, bordure Border/default. Mois : caption tertiary, h 15, réparti au hasard dans Figma (ne pas suivre, voir CLAUDE.md). Jours : Text xs tertiary, 26 x 120, répartis. Gap 4 vers la grille. Grille : semaines 12 x 120, gap 6, alignée à droite, padding droit 2, débordement masqué, dégradé 24 x 120 à gauche.

## Calendar day (48:14991)
Largeur Fill, h 54, p 6, gap 4, rayon 12. Trois rangées : note 6 px (6 x 5 à droite, Text-Icon/default), numéro Text lg 22, point 6 px. Not done : Background/surface, texte blanc ; Prev/Next texte tertiary. Done : accent à 20 %, texte et point accent ; Prev/Next texte à 50 %. Current : ombre intérieure blanche spread 2.

## Calendar (86:6314)
324 x 383, gap 6. Jours de semaine Text xs secondary centrés, gap 4, 8 sous la rangée. Semaines gap 6. Les jours à venir utilisent Prev/Next month. Pied de calendrier hors du composant (écran).

## Note item (47:2405)
358 x 85, px 16, py 12, gap 8, rayon 16, Background/surface, bordure 1 Border/default (Selected Border/focus). Day dot M, date et date relative Text sm secondary, gap 8. Edit : Button S Secondary. Note Text md default.

## Notes card (90:6589)
358, p 16, gap 12, rayon 24, Background/surface, bordure Border/default. Titre H3 + nombre H3 tertiary, gap 8, puis All notes (S Secondary, Chevron right) aligné à droite (décision utilisateur, collé au titre dans Figma). Empty : titre H3, Add a note (S Secondary, Add) à droite.

## Bottom sheet (47:2113)
390, rayon 40, Background/surface, bordure 1 Border/strong. Handle 40 x 5 Border/strong, p 16 autour. Contenu en dessous sans padding.

## Écrans (page Design)
- Barre de statut 47 (safe area dans le code). Barre du haut p 16, boutons M Secondary.
- Home : H1, liste p 8, gap 8, pb 120. Empty : pt 40, image 358 x 201 rayon 16, gap 24, titre H2, texte Text md secondary (max 240), gap 8, Create a habit (L Primary, Add).
- Habit detail : px 16, pt 8, pb 40, gap 16. H1 + Text md tertiary, gap 8. Carte Calendar p 16, gap 16, rayon 24 ; pied gap 8 : mois (M Secondary, Chevron down, étiré, contenu réparti), Today, flèches M. Aide Text xs tertiary centrée.
- Notes : titre H3 + nom Text sm tertiary, contenu px 16, gap 32, notes gap 16. Empty : même bloc que Home, Add a note (L Accent, Add à droite).
- Overlay : Background/overlay, flou Figma 16 (8 px en CSS), p 8, pb 40. Sheet 374 de large.
- En-tête de sheet : p 16, boutons M, titre H2 centré. Corps p 16, gap 40.
- Add note : nom H3 Neutral/200, date Text sm tertiary, check 40 ; champ 3 lignes ; Calendar (L Secondary) + Save, gap 16.
- Pick a date : Calendar sans point ni note, Previous month / Next month M, gap 16.
- Create / Edit : champs gap 24, description 2 lignes (73), couleurs 6 colonnes gap 16.
- Confirmations : H2 + Text md secondary gap 16, boutons L gap 16.
- Sign in : fond image, px 8, pb 40, bloc p 24, gap 32, H1 + Text md secondary gap 12, boutons gap 16.
