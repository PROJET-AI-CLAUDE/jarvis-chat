# Jarvis

Assistant qui tourne entièrement dans le navigateur (WebLLM). Aucune donnée n'est envoyée à un serveur :
les discussions restent dans l'appareil. Les « cerveaux » et le petit modèle de vision (SmolVLM) sont téléchargés
une seule fois depuis Hugging Face. Le dossier `vision/` contient la bibliothèque Transformers.js (licence Apache 2.0)
et son moteur WebAssembly, hébergés ici pour ne charger aucun code depuis un tiers.

## Cerveaux
- **Mini Clawd** (amical) : Qwen 3.5 4B sur ordinateur, Qwen 3.5 2B sur iPad / téléphone.
- **Friday 2.0** (professionnel) : Qwen 3.5 4B.
- **Stark-6.9** (drôle, avec un ego) : Qwen 3.5 4B, avec réflexion quand l'appareil est assez rapide.

## Comment il comprend
À chaque message, le cerveau lit toute la phrase (fautes et langage SMS compris) et répond en JSON :
l'action voulue (discuter, jeu, dessin, programme, heure, minuteur, calcul, conversion, mot de passe…), ses détails, et sa réponse.
Le logiciel exécute ensuite l'action de façon exacte (vraie heure, vrai minuteur, calculs en code, mot de passe aléatoire
de l'appareil, jeux prêts avec style fluo / sombre / pastel / couleurs, dessins de la bibliothèque ou dessinés par le cerveau).

## Internet (facultatif, bouton dans le menu)
- Wikipédia : le cerveau décide de vérifier une question de culture ; seuls les mots-clés partent, la réponse cite ses sources.
- Météo : Open-Meteo (gratuit, sans compte) ; seul le nom de la ville part.
- Requêtes anonymes : sans cookies ni adresse de page. Le bouton « Internet : coupé » arrête tout.

## Sécurité
- Les programmes générés tournent dans un cadre isolé (`sandbox`) avec une règle qui interdit toute connexion réseau.
- Aucun traceur, aucune requête vers un autre site que ceux qui fournissent les cerveaux.
