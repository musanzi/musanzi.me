---
title: 'How I ship code I trust'
description: "Comment je fais pour livrer du code en lequel j'ai confiance ? Voici mes techniques de développement agentique."
publishedAt: 2026-12-29
author: 'Wilfried Musanzi'
tags:
  - IA
  - Génie logiciel
  - Développement agentique
cover:
  motif: 'pipeline'
  photo: './images/mon-annee-2026/presentation.jpg'
  socialCrop: 'top'
---

Je ne relis plus tout le code que l'IA écrit, je relis de temps en temps. Alors comment je fais pour livrer du code en lequel j'ai confiance ? Voici mes techniques de développement agentique, où j'utilise principalement [les skills de Matt Pocock](https://github.com/mattpocock/skills).

## Une bonne base fait un bon contexte

Je choisis les technologies avec lesquelles je suis à l'aise. J'ai déjà une aisance avec l'écosystème Node.js, notamment avec NestJS et Angular, donc je peux faire des choix, tant dans les librairies que dans le design et l'organisation du code.

J'ai aussi un projet de départ, [nx-stack](https://github.com/musanzi/nx-stack), que j'avais partiellement écrit seul, à la main. Le code, c'est aussi un contexte pour une IA : une bonne base fait donc un bon contexte.

À ça, j'ajoute les skills officiels d'[Angular](https://github.com/angular/skills) et de [NestJS](https://github.com/nestjs/agent-skills), qui permettent d'avoir du code propre et de bonne qualité.

Pour le reste, mon environnement, c'est Nx, VS Code et Claude Code dans le terminal, avec un abonnement Claude Max.

## Avant le code, je me fais questionner

Tout commence par des questions, et le skill que j'utilise dépend de ce que je veux faire.

**Quand ça touche au business, j'utilise `grill-with-docs`.** Prenons une application de réservation : si je veux ajouter la possibilité de réserver deux chambres consécutives, ça, c'est une règle métier. Ce skill me questionne, enregistre tous les termes métier dans `GLOSSARY.md`, et garde les décisions business dans des documents Markdown.

Un humain ou un autre agent peut les consulter plus tard. Comme ça, tout le monde sait pourquoi telle chose fonctionne comme ça, et surtout, l'application parle en termes business.

**Quand l'idée est encore vague, j'utilise `grilling`.** Par exemple, je veux ajouter l'observabilité, mais je n'ai pas d'idées claires sur les outils. Il me questionne sur ce que j'essaie de faire, et lorsqu'on se met d'accord, il propose un plan.

## Du plan à la pull request

Une fois le plan validé, `to-tickets` le découpe en tickets GitHub.

Ensuite, pour les gros changements, `implement-spec` donne les tickets à des sous-agents, question de ne pas polluer le contexte. Le skill leur demande aussi d'écrire des tests, puis fait passer une revue de code sur l'ensemble.

Enfin, je fais une pull request avec le skill `pr`, où l'agent est censé produire des preuves de son travail. Souvent, il y met des captures d'écran de ses tests.

## L'agent travaille dans mon cadre

L'agent travaille dans un cadre que j'ai établi, avec des librairies que je choisis soigneusement. Et dans les étapes précédentes, on s'est mis d'accord sur la fonctionnalité ou la modification à faire. Si le plan reflète une compréhension commune entre Claude et moi, on sait tous les deux à peu près exactement à quoi s'attendre en sortie, de manière fonctionnelle.

Ensuite viennent les vérifications : les tests, le lint et le typecheck. Dans la PR, Claude inclut des captures d'écran, et je prends le soin de tester moi-même l'application de manière fonctionnelle. Enfin, avant de fusionner, une pipeline CI/CD évite de déployer une app cassée.

Mais le vrai gain, c'est que l'agent travaille dans un environnement soigneusement choisi. Certaines règles d'écriture du code y sont évidentes, d'autres sont documentées, comme les bornes d'un module ou la façon dont les modules interagissent entre eux.

Au final, j'ai un produit fonctionnel et un code cohérent et bien organisé. Je n'ai donc pas écrit le code, mais je sais où il se trouve et pourquoi il existe, et je suis sûr qu'il fait ce pour quoi il a été écrit.
