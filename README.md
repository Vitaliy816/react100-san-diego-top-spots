# San Diego Top Spots – Component Tree + State/Props Flow

## Component Tree (parent/child relationships)

App (state owner)
├─ SkeletonCard
├─ TopSpots
│ └─ TopSpot

## State

- `topspots` – array of spot objects fetched from API
- `userLocation` – [lat, lng] from browser geolocation, or null
- `loading` – boolean, true until API data arrives

## Props each child needs

### SkeletonCard

- Placeholder

### TopSpots

- `spots` – the full topspots array
- `userLocation` – passed through to each TopSpot

### TopSpot

- `name` – string
- `description` – string
- `location` – [lat, lng]
- `userLocation` – [lat, lng] or null (used to calculate distance)
- `index` – number (1-based rank shown on card)
