# Jarvis

Assistant qui tourne entièrement dans le navigateur (WebLLM). Aucune donnée n'est envoyée à un serveur :
les discussions restent dans l'appareil. Les « cerveaux » (Mini Clawd, Friday 2.0, Stark-6.9) et le petit modèle de vision
(SmolVLM) sont téléchargés une seule fois depuis Hugging Face. Le dossier `vision/` contient la bibliothèque Transformers.js
(licence Apache 2.0) et son moteur WebAssembly, hébergés ici pour ne charger aucun code depuis un tiers.
