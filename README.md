# Mon Konpè — Asistan vokal an kreyòl

> Pale. Konpè fè rès la.

Mon Konpè est un assistant vocal en créole haïtien conçu pour les personnes qui ne savent pas lire, les personnes malvoyantes et celles pour qui le téléphone est trop compliqué.

**Prototype réalisé pour le Hackathon Ayiti AI 2026.**

## Structure du projet

```
mon-konpe-website/
├── index.html          # Page principale (HTML uniquement)
├── css/
│   └── styles.css      # Feuille de styles
├── js/
│   ├── config.js       # Configuration (APK, équipe, liens)
│   ├── i18n.js         # Traductions (kreyòl, français, anglais)
│   └── app.js          # Logique de rendu et routage
├── images/             # Logo, favicons, photos de l'équipe
├── .gitignore
├── LICENSE
└── README.md
```

## Lancer le site en local

Ouvrez `index.html` dans un navigateur, ou utilisez un serveur local :

```bash
# Avec Python
python -m http.server 8000

# Avec Node.js (npx)
npx serve .
```

## Équipe

| Nom | Rôle |
|-----|------|
| **Princeley Augustin** | Initiateur du projet & responsable produit |
| **Isaac Justable** | Responsable application mobile |
| **Stéphane Richeca Jean Louis** | Responsable backend |

## Licence

MIT — voir [LICENSE](LICENSE).
