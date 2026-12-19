const CARS = [
  {
    "id": "maruti-swift",
    "brand": "Maruti Suzuki",
    "model": "Swift",
    "body": "Hatchback",
    "fuel": [
      "Petrol",
      "CNG"
    ],
    "seats": 5,
    "priceMin": 6.5,
    "priceMax": 9.6,
    "trans": "Manual / AMT",
    "tags": [
      "city",
      "budget"
    ]
  },
  {
    "id": "maruti-baleno",
    "brand": "Maruti Suzuki",
    "model": "Baleno",
    "body": "Premium Hatchback",
    "fuel": [
      "Petrol",
      "CNG"
    ],
    "seats": 5,
    "priceMin": 6.7,
    "priceMax": 9.9,
    "trans": "Manual / AMT",
    "tags": [
      "city",
      "family"
    ]
  },
  {
    "id": "maruti-fronx",
    "brand": "Maruti Suzuki",
    "model": "Fronx",
    "body": "Compact SUV",
    "fuel": [
      "Petrol",
      "CNG"
    ],
    "seats": 5,
    "priceMin": 7.5,
    "priceMax": 13.1,
    "trans": "Manual / AMT / AT",
    "tags": [
      "city",
      "family"
    ]
  },
  {
    "id": "maruti-brezza",
    "brand": "Maruti Suzuki",
    "model": "Brezza",
    "body": "Compact SUV",
    "fuel": [
      "Petrol",
      "CNG"
    ],
    "seats": 5,
    "priceMin": 8.5,
    "priceMax": 14.1,
    "trans": "Manual / AT",
    "tags": [
      "family"
    ]
  },
  {
    "id": "maruti-grand-vitara",
    "brand": "Maruti Suzuki",
    "model": "Grand Vitara",
    "body": "SUV",
    "fuel": [
      "Petrol",
      "Strong Hybrid",
      "CNG"
    ],
    "seats": 5,
    "priceMin": 10.8,
    "priceMax": 20.1,
    "trans": "Manual / AT / e-CVT",
    "tags": [
      "family",
      "hybrid"
    ]
  },
  {
    "id": "maruti-xl6",
    "brand": "Maruti Suzuki",
    "model": "XL6",
    "body": "MPV",
    "fuel": [
      "Petrol",
      "CNG"
    ],
    "seats": 6,
    "priceMin": 11.6,
    "priceMax": 14.8,
    "trans": "Manual / AT",
    "tags": [
      "family"
    ]
  },
  {
    "id": "maruti-ertiga",
    "brand": "Maruti Suzuki",
    "model": "Ertiga",
    "body": "MPV",
    "fuel": [
      "Petrol",
      "CNG"
    ],
    "seats": 7,
    "priceMin": 8.8,
    "priceMax": 13.0,
    "trans": "Manual / AT",
    "tags": [
      "family",
      "7-seater"
    ]
  },
  {
    "id": "maruti-invicto",
    "brand": "Maruti Suzuki",
    "model": "Invicto",
    "body": "MPV",
    "fuel": [
      "Strong Hybrid"
    ],
    "seats": 7,
    "priceMin": 25.5,
    "priceMax": 29.2,
    "trans": "e-CVT",
    "tags": [
      "family",
      "hybrid",
      "7-seater"
    ]
  },
  {
    "id": "toyota-glanza",
    "brand": "Toyota",
    "model": "Glanza",
    "body": "Premium Hatchback",
    "fuel": [
      "Petrol",
      "CNG"
    ],
    "seats": 5,
    "priceMin": 6.9,
    "priceMax": 10.0,
    "trans": "Manual / AMT",
    "tags": [
      "city"
    ]
  },
  {
    "id": "toyota-t-aisor",
    "brand": "Toyota",
    "model": "Taisor",
    "body": "Compact SUV",
    "fuel": [
      "Petrol",
      "CNG"
    ],
    "seats": 5,
    "priceMin": 7.8,
    "priceMax": 13.1,
    "trans": "Manual / AMT / AT",
    "tags": [
      "city",
      "family"
    ]
  },
  {
    "id": "toyota-urban-cruiser-hyryder",
    "brand": "Toyota",
    "model": "Urban Cruiser Hyryder",
    "body": "SUV",
    "fuel": [
      "Petrol",
      "Strong Hybrid",
      "CNG"
    ],
    "seats": 5,
    "priceMin": 11.3,
    "priceMax": 20.2,
    "trans": "Manual / AT / e-CVT",
    "tags": [
      "family",
      "hybrid"
    ]
  },
  {
    "id": "toyota-rumion",
    "brand": "Toyota",
    "model": "Rumion",
    "body": "MPV",
    "fuel": [
      "Petrol",
      "CNG"
    ],
    "seats": 7,
    "priceMin": 10.4,
    "priceMax": 13.8,
    "trans": "Manual / AT",
    "tags": [
      "family",
      "7-seater"
    ]
  },
  {
    "id": "toyota-innova-hycross",
    "brand": "Toyota",
    "model": "Innova Hycross",
    "body": "MPV",
    "fuel": [
      "Petrol",
      "Strong Hybrid"
    ],
    "seats": 7,
    "priceMin": 19.0,
    "priceMax": 31.5,
    "trans": "CVT / e-CVT",
    "tags": [
      "family",
      "hybrid",
      "7-seater"
    ]
  },
  {
    "id": "toyota-fortuner",
    "brand": "Toyota",
    "model": "Fortuner",
    "body": "SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 7,
    "priceMin": 34.0,
    "priceMax": 50.0,
    "trans": "Manual / AT",
    "tags": [
      "family",
      "7-seater"
    ]
  },
  {
    "id": "kia-sonet",
    "brand": "Kia",
    "model": "Sonet",
    "body": "Compact SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 8.0,
    "priceMax": 15.8,
    "trans": "Manual / iMT / DCT / AT",
    "tags": [
      "city"
    ]
  },
  {
    "id": "kia-seltos",
    "brand": "Kia",
    "model": "Seltos",
    "body": "SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 11.0,
    "priceMax": 20.5,
    "trans": "Manual / IVT / DCT / AT",
    "tags": [
      "family"
    ]
  },
  {
    "id": "kia-carens",
    "brand": "Kia",
    "model": "Carens",
    "body": "MPV",
    "fuel": [
      "Petrol"
    ],
    "seats": 7,
    "priceMin": 10.8,
    "priceMax": 20.5,
    "trans": "Manual / DCT / AT",
    "tags": [
      "family",
      "7-seater"
    ]
  },
  {
    "id": "kia-carens-clavis",
    "brand": "Kia",
    "model": "Carens Clavis",
    "body": "MPV",
    "fuel": [
      "Petrol"
    ],
    "seats": 7,
    "priceMin": 11.0,
    "priceMax": 21.0,
    "trans": "Manual / DCT / AT",
    "tags": [
      "family",
      "7-seater"
    ]
  },
  {
    "id": "hyundai-exter",
    "brand": "Hyundai",
    "model": "Exter",
    "body": "Micro SUV",
    "fuel": [
      "Petrol",
      "CNG"
    ],
    "seats": 5,
    "priceMin": 6.0,
    "priceMax": 10.5,
    "trans": "Manual / AMT",
    "tags": [
      "city"
    ]
  },
  {
    "id": "hyundai-i20",
    "brand": "Hyundai",
    "model": "i20",
    "body": "Premium Hatchback",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 7.0,
    "priceMax": 11.5,
    "trans": "Manual / IVT",
    "tags": [
      "city"
    ]
  },
  {
    "id": "hyundai-venue",
    "brand": "Hyundai",
    "model": "Venue",
    "body": "Compact SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 8.0,
    "priceMax": 15.5,
    "trans": "Manual / DCT / AT",
    "tags": [
      "city",
      "family"
    ]
  },
  {
    "id": "hyundai-creta",
    "brand": "Hyundai",
    "model": "Creta",
    "body": "SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 11.0,
    "priceMax": 20.5,
    "trans": "Manual / IVT / DCT / AT",
    "tags": [
      "family"
    ]
  },
  {
    "id": "hyundai-alcazar",
    "brand": "Hyundai",
    "model": "Alcazar",
    "body": "SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 7,
    "priceMin": 14.5,
    "priceMax": 21.5,
    "trans": "Manual / DCT / AT",
    "tags": [
      "family",
      "7-seater"
    ]
  },
  {
    "id": "hyundai-tucson",
    "brand": "Hyundai",
    "model": "Tucson",
    "body": "SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 29.0,
    "priceMax": 36.0,
    "trans": "AT",
    "tags": [
      "family"
    ]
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
    "priceMax": 10.5,
    "trans": "Manual / AMT",
    "tags": [
      "city"
    ]
  },
  {
    "id": "tata-nexon",
    "brand": "Tata",
    "model": "Nexon",
    "body": "Compact SUV",
    "fuel": [
      "Petrol",
      "CNG"
    ],
    "seats": 5,
    "priceMin": 8.0,
    "priceMax": 15.8,
    "trans": "Manual / AMT / DCT",
    "tags": [
      "family"
    ]
  },
  {
    "id": "tata-curvv",
    "brand": "Tata",
    "model": "Curvv",
    "body": "SUV Coupe",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 10.0,
    "priceMax": 19.0,
    "trans": "Manual / DCT",
    "tags": [
      "family"
    ]
  },
  {
    "id": "tata-safari",
    "brand": "Tata",
    "model": "Safari",
    "body": "SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 7,
    "priceMin": 15.5,
    "priceMax": 27.0,
    "trans": "Manual / AT",
    "tags": [
      "family",
      "7-seater"
    ]
  },
  {
    "id": "tata-harrier",
    "brand": "Tata",
    "model": "Harrier",
    "body": "SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 14.5,
    "priceMax": 26.0,
    "trans": "Manual / AT",
    "tags": [
      "family"
    ]
  },
  {
    "id": "mahindra-xuv-3xo",
    "brand": "Mahindra",
    "model": "XUV 3XO",
    "body": "Compact SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 8.0,
    "priceMax": 15.8,
    "trans": "Manual / AT",
    "tags": [
      "city",
      "family"
    ]
  },
  {
    "id": "mahindra-thar-roxx",
    "brand": "Mahindra",
    "model": "Thar ROXX",
    "body": "SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 13.0,
    "priceMax": 23.0,
    "trans": "Manual / AT",
    "tags": [
      "family"
    ]
  },
  {
    "id": "mahindra-scorpio-n",
    "brand": "Mahindra",
    "model": "Scorpio-N",
    "body": "SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 7,
    "priceMin": 13.5,
    "priceMax": 25.0,
    "trans": "Manual / AT",
    "tags": [
      "family",
      "7-seater"
    ]
  },
  {
    "id": "mahindra-xuv700",
    "brand": "Mahindra",
    "model": "XUV700",
    "body": "SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 7,
    "priceMin": 14.0,
    "priceMax": 26.5,
    "trans": "Manual / AT",
    "tags": [
      "family",
      "7-seater"
    ]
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
    "priceMin": 6.0,
    "priceMax": 9.0,
    "trans": "Manual / AMT",
    "tags": [
      "budget",
      "7-seater"
    ]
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
    "trans": "Manual / AMT / CVT",
    "tags": [
      "budget",
      "city"
    ]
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
      "city"
    ]
  },
  {
    "id": "honda-city",
    "brand": "Honda",
    "model": "City",
    "body": "Sedan",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 12.0,
    "priceMax": 16.5,
    "trans": "Manual / CVT",
    "tags": [
      "family"
    ]
  },
  {
    "id": "mg-hector",
    "brand": "MG",
    "model": "Hector",
    "body": "SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 14.0,
    "priceMax": 22.0,
    "trans": "Manual / CVT",
    "tags": [
      "family"
    ]
  },
  {
    "id": "mg-hector-plus",
    "brand": "MG",
    "model": "Hector Plus",
    "body": "SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 7,
    "priceMin": 17.0,
    "priceMax": 23.0,
    "trans": "Manual / DCT",
    "tags": [
      "family",
      "7-seater"
    ]
  },
  {
    "id": "skoda-kushaq",
    "brand": "Skoda",
    "model": "Kushaq",
    "body": "Compact SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 11.0,
    "priceMax": 19.0,
    "trans": "Manual / AT",
    "tags": [
      "family"
    ]
  },
  {
    "id": "volkswagen-taigun",
    "brand": "Volkswagen",
    "model": "Taigun",
    "body": "Compact SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 5,
    "priceMin": 11.0,
    "priceMax": 19.0,
    "trans": "Manual / AT",
    "tags": [
      "family"
    ]
  },
  {
    "id": "citroen-aircross",
    "brand": "Citroen",
    "model": "Aircross",
    "body": "SUV",
    "fuel": [
      "Petrol"
    ],
    "seats": 7,
    "priceMin": 9.0,
    "priceMax": 14.5,
    "trans": "Manual / AT",
    "tags": [
      "family",
      "7-seater"
    ]
  }
];
