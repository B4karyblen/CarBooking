## Cahier des charges – Application de réservation de bus « CarBooking »

### 1. Objectif du projet

L’application **CarBooking** est une application mobile (Expo / React Native) permettant aux utilisateurs de :

- **Rechercher** des trajets de bus entre deux villes à une date donnée.
- **Consulter** les différents trajets disponibles (compagnie, horaires, prix, type de bus, services à bord…).
- **Sélectionner** leurs sièges sur un plan interactif.
- **Payer** leur réservation via un flux de paiement simulé.
- **Obtenir** un ticket numérique (avec numéro de réservation) et consulter l’historique de leurs réservations.
- **Gérer** leur profil (informations personnelles de base).

Ce projet est pour l’instant basé sur des **données simulées côté client** (mock services), mais le code doit être structuré pour pouvoir se connecter plus tard à une vraie API backend.

---

### 2. Public cible

- **Voyageurs** souhaitant réserver un billet de bus depuis leur smartphone.
- **Opérateurs de transport** qui pourraient à terme se connecter via une API à l’application.

---

### 3. Plateformes ciblées

- **Android**
- **iOS**
- (Optionnel) **Web** via Expo, tant que cela ne casse pas l’expérience mobile.

---

### 4. Stack technique

- **Framework mobile** : React Native via **Expo**.
- **Navigation** : [Expo Router](https://docs.expo.dev/router/introduction/) (routing basé sur les fichiers dans `app/`).
- **Langage** : TypeScript.
- **Gestion d’état** :
  - Authentification : **Redux Toolkit** (`store/authSlice.ts`, `store/store.ts`).
  - Flux de réservation : **contexte React** (`context/BookingContext.tsx`).
- **Thème / UI** :
  - Composants maison dans `components/` (ThemedText, ThemedView, Buttons, etc.).
  - Fichiers de thème et couleurs dans `constants/theme.ts` et `theme/`.
- **Services (simulés)** : dans `services/` (recherche de trajets, paiement, réservation, ticket, etc.).
- **Typage métier** : dans `types/` (trip, seat, ticket, payment, etc.).

---

### 5. Parcours utilisateur principal

#### 5.1. Écran d’accueil / Recherche de trajets

Fichier : `app/(app)/index.tsx`

- L’utilisateur choisit :
  - **Ville de départ** (`from`)
  - **Ville d’arrivée** (`to`)
  - **Date de voyage**
- Quand les champs sont valides, le bouton **« Rechercher »** devient actif.
- Au clic, navigation vers la liste de trajets (`/bus-list`) avec les paramètres `from`, `to`, `date`.

#### 5.2. Liste des trajets

Fichier : `app/bus-list.tsx` (et composants associés dans `components/TripCard.tsx`, `components/TripList.tsx`, etc.).

- Affichage d’une liste de trajets générés à partir de **`services/tripService.ts`**.
- Chaque trajet inclut :
  - Heure de départ / arrivée.
  - Compagnie de transport.
  - Prix.
  - Nombre de places disponibles.
  - Type de bus et services (optionnel).
- L’utilisateur sélectionne un trajet → sauvegarde dans le **BookingContext** (`setSelectedTrip`) → navigation vers la sélection de siège.

#### 5.3. Sélection des sièges

Fichiers : `app/seat-selection/index.tsx`, `components/seat/*` (`SeatGrid`, `SeatButton`, etc.).

- Plan de bus interactif :
  - Sièges libres / occupés / premium.
  - Rappel du prix total calculé en fonction des sièges sélectionnés.
- Mise à jour du **BookingContext** (`setSelectedSeats`).
- Passage à l’étape **paiement** avec les informations du trajet + sièges + montant total.

#### 5.4. Paiement

Fichiers : `app/payment/index.tsx`, `components/payment/*`, `services/paymentService.ts`, `services/bookingService.ts`.

- L’utilisateur renseigne :
  - Nom, email, téléphone.
  - Détails de paiement (carte ou moyen fictif).
- Appel du service **`processPayment`** (simulé).
- Si succès :
  - Création d’une réservation via **`createBooking`** dans `bookingService.ts`.
  - Mise à jour du **BookingContext** : `setBookingReference`, `setPaymentStatus('completed')`.
  - Envoi de notifications simulées (email / SMS) via `notificationService.ts`.
  - Redirection vers l’écran de confirmation / ticket.
- Si échec :
  - `setPaymentStatus('failed')`.
  - Affichage d’un message d’erreur.

#### 5.5. Confirmation et ticket

Fichiers : `app/booking-confirmation.tsx`, `app/ticket/index.tsx`, `components/ticket/*`.

- Affiche :
  - Numéro de réservation.
  - Détails du trajet.
  - Informations passager.
  - Statut du paiement.
- Génération d’un **ticket numérique** avec design moderne (voir `TicketCard`, `TicketCard3D`).

#### 5.6. Historique des réservations

Fichier : `app/(app)/bookings.tsx` (et éventuellement services `reservationService.ts`, `bookingService.ts`).

- Liste des réservations liées à un numéro de téléphone ou un identifiant.
- Possibilité d’ouvrir une réservation et de revoir le ticket.

---

### 6. Authentification & profil

#### 6.1. Authentification

Fichiers :

- `app/auth/login.tsx`
- `app/auth/register.tsx`
- `store/authSlice.ts`
- `services/mockAuthService.ts`

Spécifications :

- **Inscription** :
  - Champs : nom, email, mot de passe, téléphone.
  - Utiliser `registerStart`, `registerSuccess`, `registerFailure` de `authSlice`.
  - Simuler la création de compte via `mockAuthService`.
- **Connexion** :
  - Champs : email, mot de passe.
  - Utiliser `loginStart`, `loginSuccess`, `loginFailure`.
  - Stocker `user` et `token` dans le state Redux.
- **Déconnexion** :
  - Action `logout` → reset du state `auth`.

#### 6.2. Profil

Fichier : `app/(app)/profile.tsx`

- Affiche les infos de l’utilisateur connecté (nombre limité : nom, email, téléphone).
- Possibilité future :
  - Modifier ses informations.
  - Voir ses réservations depuis le profil (intégration avec `getPassengerBookings`).

---

### 7. Architecture du code

#### 7.1. Dossiers principaux

- `app/` : toutes les **écrans** et la navigation (Expo Router).
- `components/` : composants réutilisables (UI, cartes, formulaires, animations).
- `services/` : logique métier simulée (recherche de trajets, réservations, paiement, tickets, etc.).
- `store/` : Redux (authentification).
- `context/` : contexte pour la réservation en cours (`BookingContext`).
- `constants/` : données statiques (lieux, thèmes, traductions, etc.).
- `types/` : interfaces TypeScript pour les entités métier.
- `theme/` : gestion du thème global.

#### 7.2. Navigation

Fichier clé : `app/routes.ts`

- Centralise les **routes nommées** utilisées par l’app.
- Exemple :
  - `tabs.search`: `/(tabs)/search`
  - `tabs.seatSelection`: `/(tabs)/seat-selection/index`
  - `tabs.payment`: `/(tabs)/payment/index`
  - etc.

Les développeurs doivent utiliser ces routes centralisées pour éviter les erreurs de chaînes en dur.

---

### 8. Services (simulés)

Tous les services sont dans `services/`. Ils ne communiquent pas encore avec un backend réel, mais l’API est pensée comme si c’était le cas.

- `tripService.ts` :
  - Fonction `searchTrips(params: SearchTripsParams): Promise<Trip[]>`
  - Génère une liste de trajets en fonction d’une origine, destination et date.
- `bookingService.ts` :
  - `createBooking(details: BookingDetails): Promise<Booking>`
  - `getBooking(bookingId: string)`
  - `getPassengerBookings(phone: string)`
  - `cancelBooking(bookingId: string)`
- `paymentService.ts` :
  - `processPayment(paymentDetails: PaymentDetails)`
  - Simule un paiement (succès / échec).
- `notificationService.ts` :
  - `sendNotification(...)` (email / SMS simulés).
- Autres : `seatService.ts`, `ticketGenerator.ts`, `reservationService.ts`, `mobilePayment.ts`, etc.

**Évolution prévue** : remplacer progressivement ces services mock par des appels HTTP vers une API REST ou GraphQL, sans casser la signature actuelle des fonctions (ou avec un minimum de breaking changes).

---

### 9. Design & UX

- UI moderne, basée sur :
  - Couleurs définies dans `constants/theme.ts`.
  - Composants thématiques (`ThemedText`, `ThemedView`, `ThemedButton`, etc.).
- Navigation fluide avec animations :
  - Composants `ScreenTransition`, `FuturisticTabBar`, `ModernTabBar`.
- États de chargement et squelettes :
  - Dans `components/skeletons/` et `components/ui/LoadingState`.
- Support clair des **états d’erreur** (échec paiement, pas de trajet, etc.).

---

### 10. Internationalisation

- Les textes français sont définis dans `constants/translations.ts` (ex. objet `FR`).
- Objectif : garder tous les textes métier dans ce fichier pour pouvoir, à terme, ajouter d’autres langues (EN, ES, etc.).

---

### 11. Bonnes pratiques attendues

- **TypeScript strict** pour toutes les nouvelles fonctionnalités.
- Respect de la séparation :
  - UI dans `components/` et `app/`.
  - Logique métier dans `services/` et `context/` / `store/`.
- Pas de logique métier lourde directement dans les composants d’UI.
- Utiliser les hooks existants (`useBooking`, hooks de thème, etc.) plutôt que de dupliquer le code.

---

### 12. Roadmap / évolutions possibles

- Connecter les services (`tripService`, `bookingService`, `paymentService`) à une **vraie API backend**.
- Ajouter une **vraie authentification sécurisée** (JWT, refresh token, etc.).
- Ajouter la **gestion des annulations et remboursements** côté utilisateur.
- Ajouter la **sélection de compagnies préférées** et des filtres avancés (horaires, prix, services à bord).
- Mettre en place un **système de notifications push** (Expo Notifications).
- Internationalisation complète (FR/EN).

---

### 13. Comment continuer le développement

1. **Installer et lancer le projet**
   - `npm install`
   - `npx expo start`
2. **Lire ce cahier des charges et explorer les répertoires** :
   - `app/`, `components/`, `services/`, `store/`, `context/`, `types/`, `constants/`.
3. **Pour toute nouvelle fonctionnalité** :
   - Définir/étendre les types dans `types/`.
   - Si besoin de logique métier → créer/étendre un fichier dans `services/`.
   - Créer les composants d’UI dans `components/`.
   - Ajouter les écrans/navigation dans `app/` (via Expo Router).
   - Ajouter les chaînes de texte dans `constants/translations.ts`.
4. **Pour intégrer un backend** :
   - Remplacer progressivement les implémentations mock dans `services/` par des appels HTTP.
   - Centraliser la configuration API (base URL, auth, etc.).

Ce document doit servir de **référence** pour tous les développeurs francophones qui rejoignent le projet afin qu’ils comprennent rapidement :

- ce que fait l’application,
- où se trouve chaque morceau de logique,
- comment ajouter de nouvelles fonctionnalités sans casser l’existant.


