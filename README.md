# Carte Interactive des Régions du Maroc - Recensement 2024

## 🎯 Fonctionnalités implémentées

### ✅ Normalisation des données
- ✓ Extraction et nettoyage des données Excel du recensement 2024
- ✓ Agrégation par région (12 régions du Maroc)
- ✓ Mapping précis entre noms arabes et noms français
- ✓ Calcul de statistiques normalisées (pourcentages, moyennes)
- ✓ Format JSON compact et optimisé

### ✅ Données affichées par région
Lors du survol d'une région, l'application affiche :
1. **Nom de la région** (en arabe et français)
2. **Population totale** avec pourcentage national
3. **Nombre de ménages**
4. **Nombre de douars** (villages)
5. **Taille moyenne des ménages** (personnes/ménage)

### 📊 Statistiques globales
- Population totale couverte : **13,5 millions**
- 12 régions avec données complètes
- Plus de 35,000 douars recensés

### 🎨 Interface utilisateur
- Carte interactive colorée
- Info-box élégante avec bordure
- Effet hover sur les régions
- Affichage du nom arabe au-dessus de la carte
- Design responsive et moderne

## 📁 Fichiers créés

1. **normalize_data.py** - Script de normalisation des données
2. **region_data.json** - Données JSON optimisées (format compact)
3. **index.html** - Page HTML améliorée avec styles
4. **index.js** - Code JavaScript avec intégration des données

## 🚀 Utilisation

```bash
# Démarrer le serveur
python3 -m http.server 8000

# Ouvrir dans le navigateur
http://localhost:8000
```

## 📈 Top 5 régions par population

1. **Marrakech-Safi** - 2,6M (19.4%)
2. **Casablanca-Settat** - 2,0M (15.1%)
3. **Fès-Meknès** - 1,6M (11.8%)
4. **Rabat-Salé-Kénitra** - 1,5M (11.0%)
5. **Tanger-Tétouan-Al Hoceïma** - 1,4M (10.2%)

---
Source des données : Recensement Général de la Population et de l'Habitat 2024
