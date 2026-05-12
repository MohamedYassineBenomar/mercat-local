# Mercat Local

Mercat Local és una aplicació web que connecta usuaris amb venedors locals d'alimentació a Espanya. L'objectiu és promoure el consum local i sostenible, permetent als usuaris descobrir productes de botigues properes.

## ODS (Objectius de Desenvolupament Sostenible)

- **ODS 11 — Ciutats i comunitats sostenibles:** Promou el comerç local dins les ciutats, reduint la necessitat de transport de productes.
- **ODS 12 — Producció i consum responsables:** Facilita el consum responsable connectant directament consumidors amb productors locals.

## WSG (Web Sustainability Guidelines)

- **Eficiència del codi:** Codi senzill i net, sense llibreries innecessàries.
- **Imatges optimitzades:** Ús d'URLs d'imatges en lloc de pujades pesades.
- **Disseny minimalista:** Interfície lleugera sense animacions complexes, reduint el consum energètic del navegador.
- **Servidor eficient:** Endpoints mínims i consultes simples a la base de dades.

## Tecnologies

- **Frontend:** React (components, props, useState, useEffect, fetch API)
- **Backend:** Django amb Django REST Framework
- **Base de dades:** PostgreSQL (amb docker-compose.yml)
- **Estil:** CSS bàsic (flexbox, margin, padding)

## Instal·lació

### Base de dades

```bash
docker-compose up -d
```

### Backend

```bash
cd back
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Frontend

```bash
cd front
npm install
npm start
```

## Estructura

```
mercat-local/
├── front/          # React frontend
├── back/           # Django backend
├── docker-compose.yml
└── README.md
```

## Equip

- Yassin — Landing Page, Login, Register, Profile
- Adam — Product Listing, Product Detail, Add Product, Store Page

## Sostenibilitat

Mercat Local és un projecte comunitari de codi obert i lliure. Qualsevol persona pot utilitzar-lo gratuïtament. Les donacions ajuden a mantenir el projecte actiu i accessible per a tothom.
