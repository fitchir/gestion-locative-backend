# Gestion locative - backend

API de la plateforme de gestion locative avec contrôle de l'encadrement des loyers à Paris.
Projet de fin d'études, Master 2 LDFS, ENSITECH, 2026-2027.

## Rôle de ce dépôt 

- API REST (NextJS) consommée par le dépôt `gestion-locative-frontend`
- Moteur de règles : calcul du plafond légal, révision IRL, règles DPE
- Base de données PostgreSQL (Prisma)
- Import des loyers de référence publiés par la ville de Paris


## Organisation du travail 

- `main` est protégée : aucun push direct
- Chaque tâche se fait sur une branche (`feat/...`, `fix/...`), fusionnée par pull request 
- La CI (GitHub A ctions) doit être verte avant toute fusion
- Développement guidé par les tests : le test est écrit avantle code 

## Démarrer

Instructions à venir avec le scole technique.

