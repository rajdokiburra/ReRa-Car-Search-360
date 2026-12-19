/* ReRa Car Search 360 v2 catalogue expansion. Price bands are indicative ex-showroom estimates, not live quotations. */
const EXTRA_CARS = [
  {
    "id": "maruti-suzuki-alto-k10",
    "brand": "Maruti Suzuki",
    "model": "Alto K10",
    "body": "Hatchback",
    "fuel": [
      "Petrol",
      "CNG"
    ],
    "seats": 5,
    "priceMin": 3.8,
    "priceMax": 5.9,
    "trans": "Manual / AMT",
    "tags": [
      "city",
      "budget"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "maruti-suzuki-s-presso",
    "brand": "Maruti Suzuki",
    "model": "S-Presso",
    "body": "Hatchback",
    "fuel": [
      "Petrol",
      "CNG"
    ],
    "seats": 5,
    "priceMin": 3.5,
    "priceMax": 5.2,
    "trans": "Manual / AMT",
    "tags": [
      "city",
      "budget"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "maruti-suzuki-wagon-r",
    "brand": "Maruti Suzuki",
    "model": "Wagon R",
    "body": "Hatchback",
    "fuel": [
      "Petrol",
      "CNG"
    ],
    "seats": 5,
    "priceMin": 5.5,
    "priceMax": 7.5,
    "trans": "Manual / AMT",
    "tags": [
      "city",
      "family"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "maruti-suzuki-celerio",
    "brand": "Maruti Suzuki",
    "model": "Celerio",
    "body": "Hatchback",
    "fuel": [
      "Petrol",
      "CNG"
    ],
    "seats": 5,
    "priceMin": 5.2,
    "priceMax": 7.2,
    "trans": "Manual / AMT",
    "tags": [
      "city",
      "budget"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "maruti-suzuki-dzire",
    "brand": "Maruti Suzuki",
    "model": "Dzire",
    "body": "Sedan",
    "fuel": [
      "Petrol",
      "CNG"
    ],
    "seats": 5,
    "priceMin": 6.3,
    "priceMax": 9.5,
    "trans": "Manual / AMT",
    "tags": [
      "sedan",
      "family"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "maruti-suzuki-ignis",
    "brand": "Maruti Suzuki",
    "model": "Ignis",
    "body": "Hatchback",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 5.8,
    "priceMax": 8.1,
    "trans": "Manual / AMT",
    "tags": [
      "city"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "maruti-suzuki-fronx-turbo",
    "brand": "Maruti Suzuki",
    "model": "Fronx Turbo",
    "body": "Compact SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 8.0,
    "priceMax": 13.5,
    "trans": "Manual / AT",
    "tags": [
      "turbo",
      "family"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "maruti-suzuki-jimny",
    "brand": "Maruti Suzuki",
    "model": "Jimny",
    "body": "SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 4,
    "priceMin": 12.8,
    "priceMax": 15.5,
    "trans": "Manual / AT",
    "tags": [
      "4x4",
      "adventure"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "maruti-suzuki-eeco",
    "brand": "Maruti Suzuki",
    "model": "Eeco",
    "body": "Van",
    "fuel": [
      "Petrol",
      "CNG"
    ],
    "seats": 5,
    "priceMin": 5.3,
    "priceMax": 6.8,
    "trans": "Manual",
    "tags": [
      "utility",
      "family"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "maruti-suzuki-ertiga-tour",
    "brand": "Maruti Suzuki",
    "model": "Ertiga Tour",
    "body": "MPV",
    "fuel": [
      "Petrol",
      "CNG"
    ],
    "seats": 7,
    "priceMin": 9.8,
    "priceMax": 11.5,
    "trans": "Manual",
    "tags": [
      "fleet",
      "7-seater"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "toyota-glanza-cng",
    "brand": "Toyota",
    "model": "Glanza CNG",
    "body": "Premium Hatchback",
    "fuel": [
      "CNG"
    ],
    "seats": 5,
    "priceMin": 8.5,
    "priceMax": 10.0,
    "trans": "Manual",
    "tags": [
      "city",
      "cng"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "toyota-rumion-cng",
    "brand": "Toyota",
    "model": "Rumion CNG",
    "body": "MPV",
    "fuel": [
      "CNG"
    ],
    "seats": 7,
    "priceMin": 11.5,
    "priceMax": 13.0,
    "trans": "Manual",
    "tags": [
      "7-seater",
      "cng"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "toyota-camry",
    "brand": "Toyota",
    "model": "Camry",
    "body": "Sedan",
    "fuel": [
      "Strong Hybrid"
    ],
    "seats": 5,
    "priceMin": 48,
    "priceMax": 50,
    "trans": "e-CVT",
    "tags": [
      "premium",
      "hybrid"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "toyota-fortuner-legender",
    "brand": "Toyota",
    "model": "Fortuner Legender",
    "body": "SUV",
    "fuel": [
      "Diesel"
    ],
    "seats": 7,
    "priceMin": 42,
    "priceMax": 50,
    "trans": "Automatic",
    "tags": [
      "premium",
      "7-seater"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "toyota-hilux",
    "brand": "Toyota",
    "model": "Hilux",
    "body": "Pickup",
    "fuel": [
      "Diesel"
    ],
    "seats": 5,
    "priceMin": 30,
    "priceMax": 38,
    "trans": "Manual / AT",
    "tags": [
      "pickup",
      "4x4"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "toyota-land-cruiser-300",
    "brand": "Toyota",
    "model": "Land Cruiser 300",
    "body": "Luxury SUV",
    "fuel": [
      "Diesel"
    ],
    "seats": 5,
    "priceMin": 210,
    "priceMax": 230,
    "trans": "Automatic",
    "tags": [
      "luxury",
      "4x4"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "kia-syros",
    "brand": "Kia",
    "model": "Syros",
    "body": "Compact SUV",
    "fuel": [
      "Petrol",
      "Diesel"
    ],
    "seats": 5,
    "priceMin": 9.0,
    "priceMax": 17.8,
    "trans": "Manual / DCT / AT",
    "tags": [
      "family",
      "compact"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "kia-ev6",
    "brand": "Kia",
    "model": "EV6",
    "body": "Electric SUV",
    "fuel": [
      "Electric"
    ],
    "seats": 5,
    "priceMin": 65,
    "priceMax": 75,
    "trans": "Automatic",
    "tags": [
      "ev",
      "premium"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "kia-ev9",
    "brand": "Kia",
    "model": "EV9",
    "body": "Luxury SUV",
    "fuel": [
      "Electric"
    ],
    "seats": 6,
    "priceMin": 120,
    "priceMax": 140,
    "trans": "Automatic",
    "tags": [
      "ev",
      "luxury",
      "6-seater"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "kia-carnival",
    "brand": "Kia",
    "model": "Carnival",
    "body": "MPV",
    "fuel": [
      "Diesel"
    ],
    "seats": 7,
    "priceMin": 60,
    "priceMax": 70,
    "trans": "Automatic",
    "tags": [
      "luxury",
      "7-seater"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "hyundai-grand-i10-nios",
    "brand": "Hyundai",
    "model": "Grand i10 Nios",
    "body": "Hatchback",
    "fuel": [
      "Petrol",
      "CNG"
    ],
    "seats": 5,
    "priceMin": 5.5,
    "priceMax": 8.5,
    "trans": "Manual / AMT",
    "tags": [
      "city"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "hyundai-aura",
    "brand": "Hyundai",
    "model": "Aura",
    "body": "Sedan",
    "fuel": [
      "Petrol",
      "CNG"
    ],
    "seats": 5,
    "priceMin": 6.5,
    "priceMax": 9.0,
    "trans": "Manual / AMT",
    "tags": [
      "sedan"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "hyundai-verna",
    "brand": "Hyundai",
    "model": "Verna",
    "body": "Sedan",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 11.0,
    "priceMax": 18.0,
    "trans": "Manual / DCT",
    "tags": [
      "sedan",
      "family"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "hyundai-creta-electric",
    "brand": "Hyundai",
    "model": "Creta Electric",
    "body": "Electric SUV",
    "fuel": [
      "Electric"
    ],
    "seats": 5,
    "priceMin": 18,
    "priceMax": 25,
    "trans": "Automatic",
    "tags": [
      "ev",
      "family"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "hyundai-ioniq-5",
    "brand": "Hyundai",
    "model": "Ioniq 5",
    "body": "Electric SUV",
    "fuel": [
      "Electric"
    ],
    "seats": 5,
    "priceMin": 45,
    "priceMax": 50,
    "trans": "Automatic",
    "tags": [
      "ev",
      "premium"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "hyundai-tucson",
    "brand": "Hyundai",
    "model": "Tucson",
    "body": "SUV",
    "fuel": [
      "Petrol",
      "Diesel"
    ],
    "seats": 5,
    "priceMin": 29,
    "priceMax": 36,
    "trans": "Automatic",
    "tags": [
      "premium"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "tata-tiago",
    "brand": "Tata",
    "model": "Tiago",
    "body": "Hatchback",
    "fuel": [
      "Petrol",
      "CNG"
    ],
    "seats": 5,
    "priceMin": 5.0,
    "priceMax": 8.5,
    "trans": "Manual / AMT",
    "tags": [
      "city",
      "budget"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "tata-tigor",
    "brand": "Tata",
    "model": "Tigor",
    "body": "Sedan",
    "fuel": [
      "Petrol",
      "CNG"
    ],
    "seats": 5,
    "priceMin": 6.0,
    "priceMax": 9.5,
    "trans": "Manual / AMT",
    "tags": [
      "sedan"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "tata-altroz",
    "brand": "Tata",
    "model": "Altroz",
    "body": "Premium Hatchback",
    "fuel": [
      "Petrol",
      "Diesel",
      "CNG"
    ],
    "seats": 5,
    "priceMin": 6.5,
    "priceMax": 11.5,
    "trans": "Manual / DCA",
    "tags": [
      "family"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "tata-punch",
    "brand": "Tata",
    "model": "Punch",
    "body": "Micro SUV",
    "fuel": [
      "Petrol",
      "CNG"
    ],
    "seats": 5,
    "priceMin": 6.0,
    "priceMax": 11.0,
    "trans": "Manual / AMT",
    "tags": [
      "city",
      "family"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "tata-nexon",
    "brand": "Tata",
    "model": "Nexon",
    "body": "Compact SUV",
    "fuel": [
      "Petrol",
      "Diesel",
      "CNG"
    ],
    "seats": 5,
    "priceMin": 8.0,
    "priceMax": 16.5,
    "trans": "Manual / AMT / DCA",
    "tags": [
      "family"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "tata-nexon-ev",
    "brand": "Tata",
    "model": "Nexon EV",
    "body": "Electric SUV",
    "fuel": [
      "Electric"
    ],
    "seats": 5,
    "priceMin": 13.0,
    "priceMax": 17.5,
    "trans": "Automatic",
    "tags": [
      "ev",
      "family"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "tata-curvv",
    "brand": "Tata",
    "model": "Curvv",
    "body": "SUV Coupe",
    "fuel": [
      "Petrol",
      "Diesel"
    ],
    "seats": 5,
    "priceMin": 10.0,
    "priceMax": 19.0,
    "trans": "Manual / DCA",
    "tags": [
      "family"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "tata-curvv-ev",
    "brand": "Tata",
    "model": "Curvv EV",
    "body": "Electric SUV Coupe",
    "fuel": [
      "Electric"
    ],
    "seats": 5,
    "priceMin": 17.5,
    "priceMax": 22.0,
    "trans": "Automatic",
    "tags": [
      "ev"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "tata-harrier",
    "brand": "Tata",
    "model": "Harrier",
    "body": "SUV",
    "fuel": [
      "Diesel"
    ],
    "seats": 5,
    "priceMin": 15.0,
    "priceMax": 27.0,
    "trans": "Manual / Automatic",
    "tags": [
      "family"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "tata-safari",
    "brand": "Tata",
    "model": "Safari",
    "body": "SUV",
    "fuel": [
      "Diesel"
    ],
    "seats": 7,
    "priceMin": 16.0,
    "priceMax": 28.5,
    "trans": "Manual / Automatic",
    "tags": [
      "7-seater",
      "family"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "tata-punch-ev",
    "brand": "Tata",
    "model": "Punch EV",
    "body": "Electric SUV",
    "fuel": [
      "Electric"
    ],
    "seats": 5,
    "priceMin": 10.0,
    "priceMax": 15.0,
    "trans": "Automatic",
    "tags": [
      "ev",
      "city"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "mahindra-xuv-3xo",
    "brand": "Mahindra",
    "model": "XUV 3XO",
    "body": "Compact SUV",
    "fuel": [
      "Petrol",
      "Diesel"
    ],
    "seats": 5,
    "priceMin": 8.0,
    "priceMax": 15.5,
    "trans": "Manual / AT",
    "tags": [
      "family"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "mahindra-thar",
    "brand": "Mahindra",
    "model": "Thar",
    "body": "SUV",
    "fuel": [
      "Petrol",
      "Diesel"
    ],
    "seats": 4,
    "priceMin": 11.0,
    "priceMax": 18.0,
    "trans": "Manual / AT",
    "tags": [
      "4x4",
      "adventure"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "mahindra-thar-roxx",
    "brand": "Mahindra",
    "model": "Thar Roxx",
    "body": "SUV",
    "fuel": [
      "Petrol",
      "Diesel"
    ],
    "seats": 5,
    "priceMin": 13.0,
    "priceMax": 23.0,
    "trans": "Manual / AT",
    "tags": [
      "family",
      "4x4"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "mahindra-scorpio-classic",
    "brand": "Mahindra",
    "model": "Scorpio Classic",
    "body": "SUV",
    "fuel": [
      "Diesel"
    ],
    "seats": 7,
    "priceMin": 13.0,
    "priceMax": 17.5,
    "trans": "Manual",
    "tags": [
      "7-seater"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "mahindra-scorpio-n",
    "brand": "Mahindra",
    "model": "Scorpio N",
    "body": "SUV",
    "fuel": [
      "Petrol",
      "Diesel"
    ],
    "seats": 7,
    "priceMin": 13.5,
    "priceMax": 25.5,
    "trans": "Manual / AT",
    "tags": [
      "7-seater",
      "4x4"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "mahindra-xuv700",
    "brand": "Mahindra",
    "model": "XUV700",
    "body": "SUV",
    "fuel": [
      "Petrol",
      "Diesel"
    ],
    "seats": 7,
    "priceMin": 14.0,
    "priceMax": 26.5,
    "trans": "Manual / AT",
    "tags": [
      "7-seater",
      "family"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "mahindra-xuv-7xo",
    "brand": "Mahindra",
    "model": "XUV 7XO",
    "body": "SUV",
    "fuel": [
      "Petrol",
      "Diesel"
    ],
    "seats": 7,
    "priceMin": 14.0,
    "priceMax": 27.0,
    "trans": "Manual / AT",
    "tags": [
      "7-seater",
      "family"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "mahindra-bolero",
    "brand": "Mahindra",
    "model": "Bolero",
    "body": "SUV",
    "fuel": [
      "Diesel"
    ],
    "seats": 7,
    "priceMin": 9.8,
    "priceMax": 11.5,
    "trans": "Manual",
    "tags": [
      "utility",
      "7-seater"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "mahindra-bolero-neo",
    "brand": "Mahindra",
    "model": "Bolero Neo",
    "body": "SUV",
    "fuel": [
      "Diesel"
    ],
    "seats": 7,
    "priceMin": 9.5,
    "priceMax": 12.5,
    "trans": "Manual",
    "tags": [
      "7-seater"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "mahindra-marazzo",
    "brand": "Mahindra",
    "model": "Marazzo",
    "body": "MPV",
    "fuel": [
      "Diesel"
    ],
    "seats": 7,
    "priceMin": 14.0,
    "priceMax": 17.0,
    "trans": "Manual",
    "tags": [
      "7-seater"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "mahindra-xev-9e",
    "brand": "Mahindra",
    "model": "XEV 9e",
    "body": "Electric SUV",
    "fuel": [
      "Electric"
    ],
    "seats": 5,
    "priceMin": 21.0,
    "priceMax": 31.0,
    "trans": "Automatic",
    "tags": [
      "ev",
      "premium"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "mahindra-be-6",
    "brand": "Mahindra",
    "model": "BE 6",
    "body": "Electric SUV",
    "fuel": [
      "Electric"
    ],
    "seats": 5,
    "priceMin": 19.0,
    "priceMax": 28.0,
    "trans": "Automatic",
    "tags": [
      "ev"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "mahindra-xuv400-ev",
    "brand": "Mahindra",
    "model": "XUV400 EV",
    "body": "Electric SUV",
    "fuel": [
      "Electric"
    ],
    "seats": 5,
    "priceMin": 15.0,
    "priceMax": 18.0,
    "trans": "Automatic",
    "tags": [
      "ev"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "honda-amaze",
    "brand": "Honda",
    "model": "Amaze",
    "body": "Sedan",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 7.0,
    "priceMax": 10.0,
    "trans": "Manual / CVT",
    "tags": [
      "sedan"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "honda-city",
    "brand": "Honda",
    "model": "City",
    "body": "Sedan",
    "fuel": [
      "Petrol",
      "Strong Hybrid"
    ],
    "seats": 5,
    "priceMin": 12.0,
    "priceMax": 20.5,
    "trans": "Manual / CVT / e-CVT",
    "tags": [
      "sedan",
      "hybrid"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "honda-elevate",
    "brand": "Honda",
    "model": "Elevate",
    "body": "SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 11.5,
    "priceMax": 16.5,
    "trans": "Manual / CVT",
    "tags": [
      "family"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "mg-comet-ev",
    "brand": "MG",
    "model": "Comet EV",
    "body": "Electric Hatchback",
    "fuel": [
      "Electric"
    ],
    "seats": 4,
    "priceMin": 7.0,
    "priceMax": 10.0,
    "trans": "Automatic",
    "tags": [
      "ev",
      "city"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "mg-windsor-ev",
    "brand": "MG",
    "model": "Windsor EV",
    "body": "Electric Crossover",
    "fuel": [
      "Electric"
    ],
    "seats": 5,
    "priceMin": 14.0,
    "priceMax": 18.5,
    "trans": "Automatic",
    "tags": [
      "ev",
      "family"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "mg-zs-ev",
    "brand": "MG",
    "model": "ZS EV",
    "body": "Electric SUV",
    "fuel": [
      "Electric"
    ],
    "seats": 5,
    "priceMin": 18.0,
    "priceMax": 26.0,
    "trans": "Automatic",
    "tags": [
      "ev"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "mg-astor",
    "brand": "MG",
    "model": "Astor",
    "body": "SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 10.0,
    "priceMax": 18.0,
    "trans": "Manual / AT",
    "tags": [
      "family"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "mg-hector",
    "brand": "MG",
    "model": "Hector",
    "body": "SUV",
    "fuel": [
      "Petrol",
      "Diesel"
    ],
    "seats": 5,
    "priceMin": 14.0,
    "priceMax": 23.0,
    "trans": "Manual / CVT",
    "tags": [
      "family"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "mg-hector-plus",
    "brand": "MG",
    "model": "Hector Plus",
    "body": "SUV",
    "fuel": [
      "Petrol",
      "Diesel"
    ],
    "seats": 7,
    "priceMin": 17.0,
    "priceMax": 23.0,
    "trans": "Manual / DCT",
    "tags": [
      "7-seater"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "mg-gloster",
    "brand": "MG",
    "model": "Gloster",
    "body": "Luxury SUV",
    "fuel": [
      "Diesel"
    ],
    "seats": 7,
    "priceMin": 38.0,
    "priceMax": 45.0,
    "trans": "Automatic",
    "tags": [
      "7-seater",
      "luxury"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "mg-m9",
    "brand": "MG",
    "model": "M9",
    "body": "Luxury MPV",
    "fuel": [
      "Electric"
    ],
    "seats": 7,
    "priceMin": 65.0,
    "priceMax": 75.0,
    "trans": "Automatic",
    "tags": [
      "ev",
      "luxury",
      "7-seater"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "skoda-kylaq",
    "brand": "Skoda",
    "model": "Kylaq",
    "body": "Compact SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 8.0,
    "priceMax": 13.5,
    "trans": "Manual / AT",
    "tags": [
      "family"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "skoda-slavia",
    "brand": "Skoda",
    "model": "Slavia",
    "body": "Sedan",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 10.5,
    "priceMax": 19.0,
    "trans": "Manual / AT",
    "tags": [
      "sedan"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "skoda-kushaq",
    "brand": "Skoda",
    "model": "Kushaq",
    "body": "SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 11.0,
    "priceMax": 19.0,
    "trans": "Manual / AT",
    "tags": [
      "family"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "skoda-kodiaq",
    "brand": "Skoda",
    "model": "Kodiaq",
    "body": "Luxury SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 7,
    "priceMin": 40.0,
    "priceMax": 45.0,
    "trans": "Automatic",
    "tags": [
      "7-seater",
      "luxury"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "volkswagen-taigun",
    "brand": "Volkswagen",
    "model": "Taigun",
    "body": "SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 11.0,
    "priceMax": 19.0,
    "trans": "Manual / AT",
    "tags": [
      "family"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "volkswagen-virtus",
    "brand": "Volkswagen",
    "model": "Virtus",
    "body": "Sedan",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 11.0,
    "priceMax": 19.0,
    "trans": "Manual / AT",
    "tags": [
      "sedan"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "volkswagen-tiguan",
    "brand": "Volkswagen",
    "model": "Tiguan",
    "body": "SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 40.0,
    "priceMax": 45.0,
    "trans": "Automatic",
    "tags": [
      "premium"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "renault-kwid",
    "brand": "Renault",
    "model": "Kwid",
    "body": "Hatchback",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 4.5,
    "priceMax": 6.5,
    "trans": "Manual / AMT",
    "tags": [
      "city",
      "budget"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "renault-triber",
    "brand": "Renault",
    "model": "Triber",
    "body": "MPV",
    "fuel": [
      "Petrol"
    ],
    "seats": 7,
    "priceMin": 6.5,
    "priceMax": 9.5,
    "trans": "Manual / AMT",
    "tags": [
      "7-seater",
      "budget"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "renault-kiger",
    "brand": "Renault",
    "model": "Kiger",
    "body": "Compact SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 6.5,
    "priceMax": 12.0,
    "trans": "Manual / CVT",
    "tags": [
      "family"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "nissan-magnite",
    "brand": "Nissan",
    "model": "Magnite",
    "body": "Compact SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 6.0,
    "priceMax": 11.5,
    "trans": "Manual / CVT",
    "tags": [
      "family"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "citroen-c3",
    "brand": "Citroen",
    "model": "C3",
    "body": "Hatchback",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 6.0,
    "priceMax": 10.0,
    "trans": "Manual / AT",
    "tags": [
      "city"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "citroen-basalt",
    "brand": "Citroen",
    "model": "Basalt",
    "body": "SUV Coupe",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 8.0,
    "priceMax": 14.0,
    "trans": "Manual / AT",
    "tags": [
      "family"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "citroen-ec3",
    "brand": "Citroen",
    "model": "eC3",
    "body": "Electric Hatchback",
    "fuel": [
      "Electric"
    ],
    "seats": 5,
    "priceMin": 12.0,
    "priceMax": 14.0,
    "trans": "Automatic",
    "tags": [
      "ev",
      "city"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "jeep-compass",
    "brand": "Jeep",
    "model": "Compass",
    "body": "SUV",
    "fuel": [
      "Petrol",
      "Diesel"
    ],
    "seats": 5,
    "priceMin": 18.0,
    "priceMax": 32.0,
    "trans": "Manual / AT",
    "tags": [
      "premium"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "jeep-meridian",
    "brand": "Jeep",
    "model": "Meridian",
    "body": "SUV",
    "fuel": [
      "Diesel"
    ],
    "seats": 7,
    "priceMin": 25.0,
    "priceMax": 38.0,
    "trans": "Automatic",
    "tags": [
      "7-seater",
      "premium"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "byd-atto-3",
    "brand": "BYD",
    "model": "Atto 3",
    "body": "Electric SUV",
    "fuel": [
      "Electric"
    ],
    "seats": 5,
    "priceMin": 25.0,
    "priceMax": 35.0,
    "trans": "Automatic",
    "tags": [
      "ev"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "byd-seal",
    "brand": "BYD",
    "model": "Seal",
    "body": "Electric Sedan",
    "fuel": [
      "Electric"
    ],
    "seats": 5,
    "priceMin": 42.0,
    "priceMax": 55.0,
    "trans": "Automatic",
    "tags": [
      "ev",
      "premium"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "byd-emax-7",
    "brand": "BYD",
    "model": "eMax 7",
    "body": "Electric MPV",
    "fuel": [
      "Electric"
    ],
    "seats": 7,
    "priceMin": 27.0,
    "priceMax": 32.0,
    "trans": "Automatic",
    "tags": [
      "ev",
      "7-seater"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "byd-sealion-7",
    "brand": "BYD",
    "model": "Sealion 7",
    "body": "Electric SUV",
    "fuel": [
      "Electric"
    ],
    "seats": 5,
    "priceMin": 45.0,
    "priceMax": 55.0,
    "trans": "Automatic",
    "tags": [
      "ev",
      "premium"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "bmw-2-series-gran-coupe",
    "brand": "BMW",
    "model": "2 Series Gran Coupe",
    "body": "Luxury Sedan",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 45.0,
    "priceMax": 55.0,
    "trans": "Automatic",
    "tags": [
      "luxury"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "bmw-3-series-long-wheelbase",
    "brand": "BMW",
    "model": "3 Series Long Wheelbase",
    "body": "Luxury Sedan",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 60.0,
    "priceMax": 75.0,
    "trans": "Automatic",
    "tags": [
      "luxury"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "bmw-x1",
    "brand": "BMW",
    "model": "X1",
    "body": "Luxury SUV",
    "fuel": [
      "Petrol",
      "Diesel"
    ],
    "seats": 5,
    "priceMin": 50.0,
    "priceMax": 60.0,
    "trans": "Automatic",
    "tags": [
      "luxury"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "bmw-ix1",
    "brand": "BMW",
    "model": "iX1",
    "body": "Electric SUV",
    "fuel": [
      "Electric"
    ],
    "seats": 5,
    "priceMin": 65.0,
    "priceMax": 75.0,
    "trans": "Automatic",
    "tags": [
      "ev",
      "luxury"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "mercedes-benz-a-class-limousine",
    "brand": "Mercedes-Benz",
    "model": "A-Class Limousine",
    "body": "Luxury Sedan",
    "fuel": [
      "Petrol",
      "Diesel"
    ],
    "seats": 5,
    "priceMin": 45.0,
    "priceMax": 55.0,
    "trans": "Automatic",
    "tags": [
      "luxury"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "mercedes-benz-c-class",
    "brand": "Mercedes-Benz",
    "model": "C-Class",
    "body": "Luxury Sedan",
    "fuel": [
      "Petrol",
      "Diesel"
    ],
    "seats": 5,
    "priceMin": 65.0,
    "priceMax": 80.0,
    "trans": "Automatic",
    "tags": [
      "luxury"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "mercedes-benz-e-class",
    "brand": "Mercedes-Benz",
    "model": "E-Class",
    "body": "Luxury Sedan",
    "fuel": [
      "Petrol",
      "Diesel"
    ],
    "seats": 5,
    "priceMin": 80.0,
    "priceMax": 95.0,
    "trans": "Automatic",
    "tags": [
      "luxury"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "mercedes-benz-gla",
    "brand": "Mercedes-Benz",
    "model": "GLA",
    "body": "Luxury SUV",
    "fuel": [
      "Petrol",
      "Diesel"
    ],
    "seats": 5,
    "priceMin": 50.0,
    "priceMax": 60.0,
    "trans": "Automatic",
    "tags": [
      "luxury"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "mercedes-benz-glc",
    "brand": "Mercedes-Benz",
    "model": "GLC",
    "body": "Luxury SUV",
    "fuel": [
      "Petrol",
      "Diesel"
    ],
    "seats": 5,
    "priceMin": 75.0,
    "priceMax": 90.0,
    "trans": "Automatic",
    "tags": [
      "luxury"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "mercedes-benz-gle",
    "brand": "Mercedes-Benz",
    "model": "GLE",
    "body": "Luxury SUV",
    "fuel": [
      "Petrol",
      "Diesel"
    ],
    "seats": 5,
    "priceMin": 100.0,
    "priceMax": 130.0,
    "trans": "Automatic",
    "tags": [
      "luxury"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "audi-a4",
    "brand": "Audi",
    "model": "A4",
    "body": "Luxury Sedan",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 45.0,
    "priceMax": 55.0,
    "trans": "Automatic",
    "tags": [
      "luxury"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "audi-a6",
    "brand": "Audi",
    "model": "A6",
    "body": "Luxury Sedan",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 65.0,
    "priceMax": 80.0,
    "trans": "Automatic",
    "tags": [
      "luxury"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "audi-q3",
    "brand": "Audi",
    "model": "Q3",
    "body": "Luxury SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 45.0,
    "priceMax": 55.0,
    "trans": "Automatic",
    "tags": [
      "luxury"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "audi-q5",
    "brand": "Audi",
    "model": "Q5",
    "body": "Luxury SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 65.0,
    "priceMax": 75.0,
    "trans": "Automatic",
    "tags": [
      "luxury"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "audi-q7",
    "brand": "Audi",
    "model": "Q7",
    "body": "Luxury SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 7,
    "priceMin": 90.0,
    "priceMax": 110.0,
    "trans": "Automatic",
    "tags": [
      "luxury",
      "7-seater"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "volvo-xc40",
    "brand": "Volvo",
    "model": "XC40",
    "body": "Luxury SUV",
    "fuel": [
      "Electric"
    ],
    "seats": 5,
    "priceMin": 50.0,
    "priceMax": 60.0,
    "trans": "Automatic",
    "tags": [
      "ev",
      "luxury"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "volvo-xc60",
    "brand": "Volvo",
    "model": "XC60",
    "body": "Luxury SUV",
    "fuel": [
      "Mild Hybrid"
    ],
    "seats": 5,
    "priceMin": 65.0,
    "priceMax": 75.0,
    "trans": "Automatic",
    "tags": [
      "luxury",
      "hybrid"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "volvo-xc90",
    "brand": "Volvo",
    "model": "XC90",
    "body": "Luxury SUV",
    "fuel": [
      "Mild Hybrid"
    ],
    "seats": 7,
    "priceMin": 100.0,
    "priceMax": 120.0,
    "trans": "Automatic",
    "tags": [
      "luxury",
      "7-seater"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "lexus-es",
    "brand": "Lexus",
    "model": "ES",
    "body": "Luxury Sedan",
    "fuel": [
      "Strong Hybrid"
    ],
    "seats": 5,
    "priceMin": 65.0,
    "priceMax": 75.0,
    "trans": "e-CVT",
    "tags": [
      "luxury",
      "hybrid"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "lexus-nx",
    "brand": "Lexus",
    "model": "NX",
    "body": "Luxury SUV",
    "fuel": [
      "Strong Hybrid"
    ],
    "seats": 5,
    "priceMin": 70.0,
    "priceMax": 85.0,
    "trans": "e-CVT",
    "tags": [
      "luxury",
      "hybrid"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "lexus-rx",
    "brand": "Lexus",
    "model": "RX",
    "body": "Luxury SUV",
    "fuel": [
      "Strong Hybrid"
    ],
    "seats": 5,
    "priceMin": 90.0,
    "priceMax": 110.0,
    "trans": "e-CVT",
    "tags": [
      "luxury",
      "hybrid"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "land-rover-defender",
    "brand": "Land Rover",
    "model": "Defender",
    "body": "Luxury SUV",
    "fuel": [
      "Petrol",
      "Diesel"
    ],
    "seats": 7,
    "priceMin": 100.0,
    "priceMax": 250.0,
    "trans": "Automatic",
    "tags": [
      "luxury",
      "4x4"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "porsche-macan-electric",
    "brand": "Porsche",
    "model": "Macan Electric",
    "body": "Electric SUV",
    "fuel": [
      "Electric"
    ],
    "seats": 5,
    "priceMin": 1.0,
    "priceMax": 1.5,
    "trans": "Automatic",
    "tags": [
      "ev",
      "luxury"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  },
  {
    "id": "tesla-model-y",
    "brand": "Tesla",
    "model": "Model Y",
    "body": "Electric SUV",
    "fuel": [
      "Electric"
    ],
    "seats": 5,
    "priceMin": 55.0,
    "priceMax": 70.0,
    "trans": "Automatic",
    "tags": [
      "ev",
      "luxury"
    ],
    "status": "Listed in India — verify current availability",
    "dataNote": "Indicative catalogue band; confirm current model, variant and price with brand/dealer"
  }
];
const existingIds = new Set(CARS.map(c => c.id));
EXTRA_CARS.forEach(car => { if (!existingIds.has(car.id)) CARS.push(car); });
