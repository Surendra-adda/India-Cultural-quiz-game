const API_BASE_URL = 'http://localhost:5000';
const USERNAME = 'Current Player';

const quizData = {
  "Andhra Pradesh": [
    {
      question: "Which river is known as the lifeline of Andhra Pradesh?",
      options: ["Godavari", "Krishna", "Penna", "Tungabhadra"],
      correct: 1,
      explanation: "The Krishna River flows through Andhra Pradesh and supports major irrigation and agriculture across the state."
    },
    {
      question: "What is the capital city of Andhra Pradesh?",
      options: ["Hyderabad", "Visakhapatnam", "Amaravati", "Vijayawada"],
      correct: 2,
      explanation: "Amaravati was planned as the capital city after the bifurcation of Andhra Pradesh in 2014."
    },
    {
      question: "Which coastal city is famous for its natural harbor?",
      options: ["Kakinada", "Machilipatnam", "Visakhapatnam", "Nellore"],
      correct: 2,
      explanation: "Visakhapatnam, also known as Vizag, is home to one of India's largest natural harbors."
    },
    {
      question: "Which temple in Andhra Pradesh is dedicated to Lord Venkateswara?",
      options: ["Simhachalam Temple", "Kanaka Durga Temple", "Tirupati Balaji Temple", "Srisailam Temple"],
      correct: 2,
      explanation: "The Tirupati Balaji Temple is one of the richest and most visited Hindu temples in the world."
    },
    {
      question: "What dance form originated in Andhra Pradesh?",
      options: ["Bharatanatyam", "Kuchipudi", "Odissi", "Kathak"],
      correct: 1,
      explanation: "Kuchipudi, a classical dance form combining dance and drama, originated in Andhra Pradesh."
    },
    {
      question: "Which port is one of the deepest in India?",
      options: ["Krishnapatnam", "Visakhapatnam", "Kakinada", "Machilipatnam"],
      correct: 1,
      explanation: "The Visakhapatnam Port is one of the deepest natural harbors in India."
    },
    {
      question: "Papikonda National Park lies on which river’s banks?",
      options: ["Godavari", "Krishna", "Penna", "Tungabhadra"],
      correct: 0,
      explanation: "Papikonda National Park is located along the banks of the Godavari River."
    },
    {
      question: "Which festival marks the Telugu New Year?",
      options: ["Ugadi", "Pongal", "Onam", "Diwali"],
      correct: 0,
      explanation: "Ugadi marks the Telugu New Year and is celebrated with traditional food and decorations."
    },
    {
      question: "Which hill station is known as the 'Ooty of Andhra Pradesh'?",
      options: ["Araku Valley", "Horsley Hills", "Papi Hills", "Lambasingi"],
      correct: 1,
      explanation: "Horsley Hills is a scenic hill station often called the ‘Ooty of Andhra Pradesh’."
    },
    {
      question: "Which major industry is located in Visakhapatnam?",
      options: ["Iron and Steel", "Textile", "Automobile", "Cement"],
      correct: 0,
      explanation: "Visakhapatnam hosts a large steel plant, one of India’s major public sector industries."
    }
  ],

  "Telangana": [
    {
      question: "What is the capital city of Telangana?",
      options: ["Warangal", "Hyderabad", "Karimnagar", "Nizamabad"],
      correct: 1,
      explanation: "Hyderabad serves as the capital of Telangana and a major IT hub of India."
    },
    {
      question: "Which river flows through Hyderabad?",
      options: ["Krishna", "Godavari", "Musi", "Manjira"],
      correct: 2,
      explanation: "The Musi River flows through Hyderabad and is a tributary of the Krishna River."
    },
    {
      question: "Which fort is located in Hyderabad?",
      options: ["Golconda Fort", "Warangal Fort", "Adilabad Fort", "Kondapalli Fort"],
      correct: 0,
      explanation: "Golconda Fort is a historical fortress that once served as the capital of the Qutb Shahi dynasty."
    },
    {
      question: "What is Telangana’s state animal?",
      options: ["Tiger", "Deer", "Deer", "Deer"],
      correct: 0,
      explanation: "The Tiger is the official state animal of Telangana, symbolizing strength and pride."
    },
    {
      question: "Which lake is known as the ‘Heart of Hyderabad’?",
      options: ["Osman Sagar", "Himayat Sagar", "Hussain Sagar", "Shamirpet Lake"],
      correct: 2,
      explanation: "Hussain Sagar Lake connects Hyderabad and Secunderabad and is famous for its Buddha statue."
    },
    {
      question: "What is the official language of Telangana?",
      options: ["Telugu", "Urdu", "Hindi", "Both Telugu and Urdu"],
      correct: 3,
      explanation: "Telangana recognizes both Telugu and Urdu as its official languages."
    },
    {
      question: "Which festival celebrates the bond between brothers and sisters in Telangana?",
      options: ["Bathukamma", "Bonalu", "Raksha Bandhan", "Ugadi"],
      correct: 0,
      explanation: "Bathukamma is a floral festival celebrated predominantly by women in Telangana."
    },
    {
      question: "Which district is known for Bhadrachalam Temple?",
      options: ["Khammam", "Nalgonda", "Warangal", "Nizamabad"],
      correct: 0,
      explanation: "Bhadrachalam Temple, dedicated to Lord Rama, is located in Khammam district."
    },
    {
      question: "Which IT park is located in Hyderabad?",
      options: ["Cyberabad", "Technopark", "TIDEL Park", "Infopark"],
      correct: 0,
      explanation: "Cyberabad houses major IT companies and is part of Hyderabad’s technology corridor."
    },
    {
      question: "Which major dam is built on the Godavari River in Telangana?",
      options: ["Nagarjuna Sagar", "Srisailam", "Kaleshwaram", "Sri Ram Sagar"],
      correct: 3,
      explanation: "The Sri Ram Sagar Project is a major dam on the Godavari River in Telangana."
    }
  ],

  "Tamil Nadu": [
    {
      question: "What is the capital city of Tamil Nadu?",
      options: ["Madurai", "Chennai", "Coimbatore", "Trichy"],
      correct: 1,
      explanation: "Chennai is the capital of Tamil Nadu and a major cultural and economic center."
    },
    {
      question: "Which classical dance originated in Tamil Nadu?",
      options: ["Kathak", "Bharatanatyam", "Kuchipudi", "Mohiniyattam"],
      correct: 1,
      explanation: "Bharatanatyam, one of India’s oldest classical dance forms, originated in Tamil Nadu."
    },
    {
      question: "What is the official language of Tamil Nadu?",
      options: ["Tamil", "Telugu", "Malayalam", "Kannada"],
      correct: 0,
      explanation: "Tamil is the official language of Tamil Nadu and one of the oldest living languages in the world."
    },
    {
      question: "Which temple town is known as the ‘Athens of the East’?",
      options: ["Madurai", "Rameswaram", "Kanchipuram", "Thanjavur"],
      correct: 0,
      explanation: "Madurai is called the ‘Athens of the East’ for its rich cultural heritage and Meenakshi Temple."
    },
    {
      question: "Which city is famous for automobile manufacturing?",
      options: ["Trichy", "Coimbatore", "Chennai", "Madurai"],
      correct: 2,
      explanation: "Chennai is known as the ‘Detroit of India’ for its large automobile industry."
    },
    {
      question: "Which hill station is in Tamil Nadu?",
      options: ["Munnar", "Ooty", "Kodaikanal", "Both Ooty and Kodaikanal"],
      correct: 3,
      explanation: "Both Ooty and Kodaikanal are popular hill stations in Tamil Nadu."
    },
    {
      question: "Which ocean borders Tamil Nadu?",
      options: ["Arabian Sea", "Bay of Bengal", "Indian Ocean", "Both Bay of Bengal and Indian Ocean"],
      correct: 3,
      explanation: "Tamil Nadu is bordered by both the Bay of Bengal and the Indian Ocean."
    },
    {
      question: "Which famous temple has a thousand pillars?",
      options: ["Meenakshi Temple", "Ramanathaswamy Temple", "Brihadeeswarar Temple", "Kailasanathar Temple"],
      correct: 0,
      explanation: "Madurai’s Meenakshi Temple is renowned for its thousand-pillared hall and intricate architecture."
    },
    {
      question: "Who was the founder of the Chola dynasty?",
      options: ["Vijayalaya Chola", "Rajaraja Chola", "Kulothunga Chola", "Karikala Chola"],
      correct: 0,
      explanation: "Vijayalaya Chola founded the medieval Chola dynasty in the 9th century."
    },
    {
      question: "What is the state flower of Tamil Nadu?",
      options: ["Lotus", "Gloriosa Lily", "Jasmine", "Hibiscus"],
      correct: 1,
      explanation: "The Gloriosa Lily is the state flower of Tamil Nadu, known for its striking appearance."
    }
  ],

  "Karnataka": [
    {
      question: "What is the capital of Karnataka?",
      options: ["Mysuru", "Bengaluru", "Hubballi", "Mangalore"],
      correct: 1,
      explanation: "Bengaluru is the capital of Karnataka and a global IT hub."
    },
    {
      question: "Which language is primarily spoken in Karnataka?",
      options: ["Kannada", "Tamil", "Telugu", "Marathi"],
      correct: 0,
      explanation: "Kannada is the official and most widely spoken language in Karnataka."
    },
    {
      question: "Which dynasty built the Hampi monuments?",
      options: ["Cholas", "Pandyas", "Vijayanagara", "Hoysalas"],
      correct: 2,
      explanation: "The Vijayanagara Empire built the magnificent Hampi monuments, now a UNESCO site."
    },
    {
      question: "Which waterfall is the second highest in India?",
      options: ["Jog Falls", "Dudhsagar Falls", "Athirappilly Falls", "Hogenakkal Falls"],
      correct: 0,
      explanation: "Jog Falls in Karnataka is the second-highest plunge waterfall in India."
    },
    {
      question: "Which city is known as the ‘City of Palaces’?",
      options: ["Mysuru", "Hubballi", "Belagavi", "Mangalore"],
      correct: 0,
      explanation: "Mysuru is known as the ‘City of Palaces’ for its royal heritage and architecture."
    },
    {
      question: "Which river flows through Hampi?",
      options: ["Cauvery", "Krishna", "Tungabhadra", "Sharavathi"],
      correct: 2,
      explanation: "The Tungabhadra River flows through Hampi, adding to its scenic beauty."
    },
    {
      question: "Which festival is celebrated grandly in Mysuru?",
      options: ["Dasara", "Onam", "Pongal", "Ugadi"],
      correct: 0,
      explanation: "Mysuru Dasara is a world-famous festival celebrating the victory of good over evil."
    },
    {
      question: "Which coffee-growing region is famous in Karnataka?",
      options: ["Coorg", "Chikmagalur", "Both", "Neither"],
      correct: 2,
      explanation: "Both Coorg and Chikmagalur are famous coffee-producing regions in Karnataka."
    },
    {
      question: "Which is Karnataka’s state bird?",
      options: ["Indian Roller", "Peacock", "Flamingo", "Kingfisher"],
      correct: 0,
      explanation: "The Indian Roller, known for its blue wings, is the state bird of Karnataka."
    },
    {
      question: "Which sea borders Karnataka?",
      options: ["Bay of Bengal", "Arabian Sea", "Indian Ocean", "None"],
      correct: 1,
      explanation: "The Arabian Sea borders Karnataka along its western coast."
    }
  ],

  "Kerala": [
    {
      question: "What is the capital of Kerala?",
      options: ["Kochi", "Kozhikode", "Thiruvananthapuram", "Alappuzha"],
      correct: 2,
      explanation: "Thiruvananthapuram is the capital of Kerala and a major cultural center."
    },
    {
      question: "Which language is spoken in Kerala?",
      options: ["Tamil", "Kannada", "Malayalam", "Telugu"],
      correct: 2,
      explanation: "Malayalam is the official and widely spoken language of Kerala."
    },
    {
      question: "Which festival is known as the harvest festival of Kerala?",
      options: ["Pongal", "Onam", "Vishu", "Ugadi"],
      correct: 1,
      explanation: "Onam is Kerala’s harvest festival celebrating the homecoming of King Mahabali."
    },
    {
      question: "Which dance form originated in Kerala?",
      options: ["Kathak", "Mohiniyattam", "Kuchipudi", "Bharatanatyam"],
      correct: 1,
      explanation: "Mohiniyattam, known for its graceful movements, originated in Kerala."
    },
    {
      question: "Which backwater destination is famous in Kerala?",
      options: ["Kumarakom", "Munnar", "Wayanad", "Idukki"],
      correct: 0,
      explanation: "Kumarakom is a famous backwater destination known for houseboat tourism."
    },
    {
      question: "Which is the highest peak in South India?",
      options: ["Agasthyamalai", "Anamudi", "Chembra Peak", "Banasura Hill"],
      correct: 1,
      explanation: "Anamudi, located in Kerala, is the highest peak in South India."
    },
    {
      question: "What is Kerala popularly called?",
      options: ["Land of Temples", "God’s Own Country", "Land of Five Rivers", "Coconut State"],
      correct: 1,
      explanation: "Kerala is known as ‘God’s Own Country’ for its natural beauty and greenery."
    },
    {
      question: "Which city is famous for spice trade?",
      options: ["Kochi", "Kozhikode", "Thiruvananthapuram", "Alappuzha"],
      correct: 0,
      explanation: "Kochi is a historic port city famous for its spice trade and cultural mix."
    },
    {
      question: "Which sanctuary is famous for elephants?",
      options: ["Periyar Wildlife Sanctuary", "Silent Valley", "Eravikulam National Park", "Chinnar Wildlife Sanctuary"],
      correct: 0,
      explanation: "Periyar Wildlife Sanctuary in Thekkady is known for its elephants and scenic lake."
    },
    {
      question: "Which sea lies to the west of Kerala?",
      options: ["Arabian Sea", "Bay of Bengal", "Indian Ocean", "Red Sea"],
      correct: 0,
      explanation: "The Arabian Sea borders Kerala on the west, shaping its long coastline."
    }
  ],
    'Rajasthan': [
        {
            question: 'What is the capital of Rajasthan?',
            options: ['Jaipur', 'Jodhpur', 'Udaipur', 'Bikaner'],
            correct: 0,
            explanation: 'Jaipur, known as the Pink City, is the capital of Rajasthan and a UNESCO World Heritage site.'
        },
        {
            question: 'Which fort is located in Jodhpur?',
            options: ['Amber Fort', 'Mehrangarh Fort', 'Jaisalmer Fort', 'Chittorgarh Fort'],
            correct: 1,
            explanation: 'Mehrangarh Fort is a magnificent fort located in Jodhpur, known as the Blue City.'
        },
        {
            question: 'What is Rajasthan famous for?',
            options: ['Backwaters', 'Deserts and Palaces', 'Tea Gardens', 'Silk Production'],
            correct: 1,
            explanation: 'Rajasthan is famous for its vast Thar Desert, grand palaces, and rich cultural heritage.'
        }
    ],  
    'Gujarat': [
        {
            question: 'Which freedom fighter was born in Gujarat?',
            options: ['Jawaharlal Nehru', 'Mahatma Gandhi', 'Subhas Chandra Bose', 'Sardar Patel'],
            correct: 1,
            explanation: 'Mahatma Gandhi, the Father of the Nation, was born in Porbandar, Gujarat.'
        },
        {
            question: 'What is the famous folk dance of Gujarat?',
            options: ['Bhangra', 'Garba', 'Kathak', 'Lavani'],
            correct: 1,
            explanation: 'Garba and Dandiya are traditional folk dances performed during Navratri in Gujarat.'
        },
        {
            question: 'Which city in Gujarat is famous for diamond cutting?',
            options: ['Ahmedabad', 'Vadodara', 'Surat', 'Rajkot'],
            correct: 2,
            explanation: 'Surat is known as the diamond capital of the world, processing 90% of the worlds diamonds.'
        }
    ],
      "Maharashtra": [
    {
      question: "What is the capital of Maharashtra?",
      options: ["Mumbai", "Pune", "Nagpur", "Nashik"],
      correct: 0,
      explanation: "Mumbai is the capital of Maharashtra and the financial hub of India."
    },
    {
      question: "Which city is known as the ‘Oxford of the East’?",
      options: ["Nagpur", "Pune", "Nashik", "Aurangabad"],
      correct: 1,
      explanation: "Pune is called the ‘Oxford of the East’ because of its many educational institutions."
    },
    {
      question: "Which fort was the capital of the Maratha Empire?",
      options: ["Sinhagad", "Pratapgad", "Raigad", "Torna"],
      correct: 2,
      explanation: "Raigad Fort was the capital of the Maratha Empire under Chhatrapati Shivaji Maharaj."
    },
    {
      question: "Which famous cave temples are near Aurangabad?",
      options: ["Ajanta and Ellora", "Elephanta", "Kanheri", "Karla"],
      correct: 0,
      explanation: "Ajanta and Ellora Caves near Aurangabad are UNESCO World Heritage Sites."
    },
    {
      question: "Which festival marks the birthday of Lord Ganesha?",
      options: ["Diwali", "Ganesh Chaturthi", "Navratri", "Holi"],
      correct: 1,
      explanation: "Ganesh Chaturthi is celebrated grandly in Maharashtra to honor Lord Ganesha."
    },
    {
      question: "Which city is famous for the Bollywood film industry?",
      options: ["Pune", "Mumbai", "Nagpur", "Nashik"],
      correct: 1,
      explanation: "Mumbai is the center of India’s Bollywood film industry."
    },
    {
      question: "What is the state animal of Maharashtra?",
      options: ["Bengal Tiger", "Indian Giant Squirrel", "Leopard", "Blackbuck"],
      correct: 1,
      explanation: "The Indian Giant Squirrel is the state animal of Maharashtra."
    },
    {
      question: "Which dam is built on the Krishna River?",
      options: ["Koyna Dam", "Bhakra Nangal", "Sardar Sarovar", "Hirakud"],
      correct: 0,
      explanation: "Koyna Dam is built on the Krishna River and provides hydroelectric power."
    },
    {
      question: "Which hill station is called the ‘Queen of the Sahyadris’?",
      options: ["Lonavala", "Matheran", "Mahabaleshwar", "Panchgani"],
      correct: 2,
      explanation: "Mahabaleshwar is known as the ‘Queen of the Sahyadris’ for its scenic beauty."
    },
    {
      question: "What is Maharashtra’s state dance form?",
      options: ["Lavani", "Bharatanatyam", "Kathak", "Dandiya"],
      correct: 0,
      explanation: "Lavani is Maharashtra’s traditional folk dance performed to rhythmic beats of the dholki."
    }
  ],

  "Chhattisgarh": [
    {
      question: "What is the capital of Chhattisgarh?",
      options: ["Bilaspur", "Raipur", "Durg", "Korba"],
      correct: 1,
      explanation: "Raipur is the capital of Chhattisgarh and a major industrial city."
    },
    {
      question: "Which waterfall is known as the ‘Niagara of India’?",
      options: ["Chitrakote Falls", "Tirathgarh Falls", "Dudhsagar Falls", "Jog Falls"],
      correct: 0,
      explanation: "Chitrakote Falls in Bastar district is known as the ‘Niagara of India’ for its wide spread."
    },
    {
      question: "Which tribe is the largest in Chhattisgarh?",
      options: ["Gond", "Santhal", "Oraon", "Bhils"],
      correct: 0,
      explanation: "The Gond tribe is the largest tribal group in Chhattisgarh."
    },
    {
      question: "Which steel plant is located in Bhilai?",
      options: ["Tata Steel", "Bhilai Steel Plant", "SAIL Plant", "JSW Steel"],
      correct: 1,
      explanation: "Bhilai Steel Plant is one of India’s largest steel plants operated by SAIL."
    },
    {
      question: "Which dance form is popular in Chhattisgarh?",
      options: ["Gaur Dance", "Garba", "Bihu", "Bhangra"],
      correct: 0,
      explanation: "Gaur Dance is a traditional tribal dance performed in Chhattisgarh."
    },
    {
      question: "Which national park is located in Chhattisgarh?",
      options: ["Kanger Valley", "Sundarbans", "Gir", "Kanha"],
      correct: 0,
      explanation: "Kanger Valley National Park is known for its biodiversity and limestone caves."
    },
    {
      question: "Which mineral is abundantly found in Chhattisgarh?",
      options: ["Iron ore", "Bauxite", "Coal", "Manganese"],
      correct: 2,
      explanation: "Chhattisgarh has vast coal reserves and is a major contributor to India’s coal production."
    },
    {
      question: "Which river flows through Chhattisgarh?",
      options: ["Ganga", "Mahanadi", "Narmada", "Godavari"],
      correct: 1,
      explanation: "The Mahanadi River flows through Chhattisgarh, supporting agriculture and industry."
    },
    {
      question: "Which city is known as the ‘Rice Bowl of Chhattisgarh’?",
      options: ["Bilaspur", "Raipur", "Dhamtari", "Durg"],
      correct: 2,
      explanation: "Dhamtari district is known as the ‘Rice Bowl of Chhattisgarh’ due to its high paddy yield."
    },
    {
      question: "What is the state tree of Chhattisgarh?",
      options: ["Sal", "Neem", "Peepal", "Teak"],
      correct: 0,
      explanation: "Sal is the state tree of Chhattisgarh, found widely in its forests."
    }
  ],

  "Odisha":[
    {
      question: "What is the capital of Odisha?",
      options: ["Puri", "Bhubaneswar", "Cuttack", "Sambalpur"],
      correct: 1,
      explanation: "Bhubaneswar is the capital of Odisha and known as the ‘Temple City of India’."
    },
    {
      question: "Which festival involves pulling large chariots?",
      options: ["Durga Puja", "Rath Yatra", "Onam", "Pongal"],
      correct: 1,
      explanation: "Rath Yatra of Lord Jagannath in Puri is a famous chariot festival."
    },
    {
      question: "Which dance form originated in Odisha?",
      options: ["Kuchipudi", "Bharatanatyam", "Odissi", "Kathak"],
      correct: 2,
      explanation: "Odissi is a classical dance form from Odisha known for its grace and sculpturesque poses."
    },
    {
      question: "Which sea borders Odisha?",
      options: ["Bay of Bengal", "Arabian Sea", "Indian Ocean", "Red Sea"],
      correct: 0,
      explanation: "Odisha lies along the eastern coast bordered by the Bay of Bengal."
    },
    {
      question: "Which lake is the largest brackish water lagoon in India?",
      options: ["Dal Lake", "Chilika Lake", "Vembanad Lake", "Loktak Lake"],
      correct: 1,
      explanation: "Chilika Lake in Odisha is India’s largest brackish water lagoon."
    },
    {
      question: "Which steel plant is located in Rourkela?",
      options: ["Bokaro", "Bhilai", "Rourkela", "Durgapur"],
      correct: 2,
      explanation: "Rourkela Steel Plant was India’s first integrated steel plant built with German collaboration."
    },
    {
      question: "Which animal is found in Bhitarkanika National Park?",
      options: ["Tiger", "Crocodile", "Elephant", "Leopard"],
      correct: 1,
      explanation: "Bhitarkanika National Park is famous for saltwater crocodiles."
    },
    {
      question: "Who built the Konark Sun Temple?",
      options: ["Ashoka", "Narasingha Deva I", "Kharavela", "Krishnadevaraya"],
      correct: 1,
      explanation: "King Narasingha Deva I built the Konark Sun Temple in the 13th century."
    },
    {
      question: "What is Odisha’s state song?",
      options: ["Bande Utkala Janani", "Vande Mataram", "Jana Gana Mana", "Saare Jahan Se Achha"],
      correct: 0,
      explanation: "‘Bande Utkala Janani’ is the official state song of Odisha."
    },
    {
      question: "Which mineral is abundantly available in Odisha?",
      options: ["Iron ore", "Coal", "Limestone", "Copper"],
      correct: 0,
      explanation: "Odisha has one of India’s largest iron ore reserves, especially in Keonjhar district."
    }
  ],
  "Goa":[
    {
      question: "What is the capital of Goa?",
      options: ["Panaji", "Vasco da Gama", "Margao", "Mapusa"],
      correct: 0,
      explanation: "Panaji is the capital of Goa, located on the banks of the Mandovi River."
    },
    {
      question: "Which beach is famous for nightlife in Goa?",
      options: ["Palolem", "Baga", "Colva", "Miramar"],
      correct: 1,
      explanation: "Baga Beach is famous for its nightlife, clubs, and beach parties."
    },
    {
      question: "Which European country ruled Goa before independence?",
      options: ["France", "Britain", "Portugal", "Netherlands"],
      correct: 2,
      explanation: "Portugal ruled Goa for over 450 years before its liberation in 1961."
    },
    {
      question: "Which river flows through Goa?",
      options: ["Mandovi", "Zuari", "Both Mandovi and Zuari", "Sal"],
      correct: 2,
      explanation: "Both Mandovi and Zuari are major rivers flowing through Goa."
    },
    {
      question: "What is the state bird of Goa?",
      options: ["Kingfisher", "Bulbul", "Peacock", "Koel"],
      correct: 0,
      explanation: "The Kingfisher, seen across Goa’s rivers and backwaters, is its state bird."
    },
    {
      question: "Which festival is celebrated with floats and parades in Goa?",
      options: ["Carnival", "Diwali", "Ganesh Chaturthi", "Onam"],
      correct: 0,
      explanation: "Goa Carnival is a colorful festival featuring floats, dances, and music before Lent."
    },
    {
      question: "Which type of architecture is prominent in Old Goa?",
      options: ["Gothic", "Baroque", "Dravidian", "Mughal"],
      correct: 1,
      explanation: "Baroque-style churches in Old Goa reflect Portuguese influence."
    },
    {
      question: "Which church houses the remains of St. Francis Xavier?",
      options: ["Basilica of Bom Jesus", "Se Cathedral", "Church of St. Cajetan", "St. Anne’s Church"],
      correct: 0,
      explanation: "The Basilica of Bom Jesus in Old Goa holds the relics of St. Francis Xavier."
    },
    {
      question: "Which crop is widely used in Goa’s famous liquor ‘Feni’?",
      options: ["Coconut", "Cashew", "Palm", "Rice"],
      correct: 1,
      explanation: "Cashew apples are used to produce Goa’s traditional liquor, Feni."
    },
    {
      question: "Which wildlife sanctuary is located in Goa?",
      options: ["Bhagwan Mahavir Sanctuary", "Kanha National Park", "Periyar Sanctuary", "Bandipur Sanctuary"],
      correct: 0,
      explanation: "Bhagwan Mahavir Sanctuary in the Western Ghats is rich in flora and fauna."
    }
  ]
};

let currentState = null;
let completedStates = new Set();
let stateQuestionIndex = {};

async function loadProfile() {
    try {
        const response = await fetch(`${API_BASE_URL}/profile?username=${USERNAME}`);
        const data = await response.json();

        if (data.success) {
            updateProfileUI(data.user);
        }
    } catch (error) {
        console.error('Error loading profile:', error);
    }
}

async function loadLeaderboard() {
    try {
        const response = await fetch(`${API_BASE_URL}/leaderboard`);
        const data = await response.json();

        const leaderboardContent = document.getElementById('leaderboardContent');
        leaderboardContent.innerHTML = '';

        data.leaderboard.forEach((user, index) => {
            const item = document.createElement('div');
            item.className = 'leaderboard-item';

            let rankClass = '';
            if (index === 0) rankClass = 'gold';
            else if (index === 1) rankClass = 'silver';
            else if (index === 2) rankClass = 'bronze';

            item.innerHTML = `
                <div class="rank ${rankClass}">#${index + 1}</div>
                <div class="user-info">
                    <div class="user-name">${user.username}</div>
                    <div class="user-role">${user.role}</div>
                </div>
                <div class="user-score">${user.score}</div>
            `;

            leaderboardContent.appendChild(item);
        });
    } catch (error) {
        console.error('Error loading leaderboard:', error);
    }
}

function updateProfileUI(user) {
    document.getElementById('score').textContent = user.score;
    document.getElementById('progress').textContent = `${user.progress}%`;
    document.getElementById('role').textContent = user.role;
    document.getElementById('progressBar').style.width = `${user.progress}%`;
}

async function submitScore(scoreIncrement, progressIncrement) {
    try {
        const response = await fetch(`${API_BASE_URL}/submit_score`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username: USERNAME,
                score: scoreIncrement,
                progress: progressIncrement
            })
        });

        const data = await response.json();

        if (data.success) {
            updateProfileUI(data.user);
            await loadLeaderboard();
        }
    } catch (error) {
        console.error('Error submitting score:', error);
    }
}

function setupMapInteractions() {
    const states = document.querySelectorAll('.state');
    const tooltip = document.getElementById('tooltip');

    states.forEach(state => {
        state.addEventListener('mouseenter', (e) => {
            const stateName = state.id;
            tooltip.textContent = stateName;
            tooltip.classList.add('show');
            updateTooltipPosition(e);
        });

        state.addEventListener('mousemove', (e) => {
            updateTooltipPosition(e);
        });

        state.addEventListener('mouseleave', () => {
            tooltip.classList.remove('show');
        });

        state.addEventListener('click', () => {
            const stateName = state.id;
            if (!completedStates.has(stateName)) {
                openQuiz(stateName);
            }
        });
    });
}

function updateTooltipPosition(e) {
    const tooltip = document.getElementById('tooltip');
    const offsetX = 12; // horizontal offset
    const offsetY = 20; // vertical offset

    // Use clientX/clientY for SVG consistency
    tooltip.style.left = `${e.clientX + offsetX}px`;
    tooltip.style.top = `${e.clientY + offsetY}px`;
}

function openQuiz(stateName) {
    currentState = stateName;
    const quizzes = quizData[stateName];

    if (!quizzes || quizzes.length === 0) return;

    if (!stateQuestionIndex[stateName]) {
        stateQuestionIndex[stateName] = 0;
    }

    const currentQuestionIndex = stateQuestionIndex[stateName];
    const quiz = quizzes[currentQuestionIndex];

    const modal = document.getElementById('quizModal');
    const quizContent = document.getElementById('quizContent');

    quizContent.innerHTML = `
        <div class="quiz-progress">Question ${currentQuestionIndex + 1} of ${quizzes.length}</div>
        <h2 class="quiz-question">${quiz.question}</h2>
        <div class="quiz-options">
            ${quiz.options.map((option, index) => `
                <div class="quiz-option" data-index="${index}">${option}</div>
            `).join('')}
        </div>
    `;

    modal.style.display = 'block';

    const options = quizContent.querySelectorAll('.quiz-option');
    options.forEach(option => {
        option.addEventListener('click', () => handleAnswer(option, quiz));
    });
}

function handleAnswer(selectedOption, quiz) {
    const options = document.querySelectorAll('.quiz-option');
    const selectedIndex = parseInt(selectedOption.dataset.index);
    const isCorrect = selectedIndex === quiz.correct;

    options.forEach(option => {
        option.style.pointerEvents = 'none';
        const index = parseInt(option.dataset.index);
        if (index === quiz.correct) {
            option.classList.add('correct');
        } else if (index === selectedIndex && !isCorrect) {
            option.classList.add('incorrect');
        }
    });

    setTimeout(() => {
        showResult(isCorrect, quiz);
    }, 1000);
}

function showResult(isCorrect, quiz) {
    const quizContent = document.getElementById('quizContent');
    const quizzes = quizData[currentState];
    const currentQuestionIndex = stateQuestionIndex[currentState];
    const hasMoreQuestions = currentQuestionIndex < quizzes.length - 1;

    const scoreIncrement = isCorrect ? 50 : 10;

    let totalQuestions = 0;
    Object.values(quizData).forEach(stateQuizzes => {
        totalQuestions += stateQuizzes.length;
    });
    const progressIncrement = Math.floor(100 / totalQuestions);

    const buttonText = hasMoreQuestions ? 'Next Question' : 'Continue';
    const buttonAction = hasMoreQuestions ? 'nextQuestion()' : 'closeQuiz()';

    quizContent.innerHTML = `
        <div class="quiz-result">
            <div class="result-icon">${isCorrect ? '🎉' : '📚'}</div>
            <div class="result-message">
                ${isCorrect ? 'Correct!' : 'Not quite right!'}
            </div>
            <div class="result-explanation">
                ${quiz.explanation}
            </div>
            <div style="margin-bottom: 1rem; color: #667eea; font-weight: 600;">
                +${scoreIncrement} points
            </div>
            <button class="next-btn" onclick="${buttonAction}">${buttonText}</button>
        </div>
    `;

    if (!hasMoreQuestions) {
        completedStates.add(currentState);
        markStateCompleted(currentState);
    }

    submitScore(scoreIncrement, progressIncrement);
}

function nextQuestion() {
    stateQuestionIndex[currentState]++;
    openQuiz(currentState);
}

function markStateCompleted(stateName) {
    const stateElement = document.getElementById(stateName);
    if (stateElement) {
        stateElement.classList.remove('inactive', 'active');
        stateElement.classList.add('completed');
    }
}

function closeQuiz() {
    const modal = document.getElementById('quizModal');
    modal.style.display = 'none';
    currentState = null;
}

document.querySelector('.close').addEventListener('click', closeQuiz);

window.addEventListener('click', (e) => {
    const modal = document.getElementById('quizModal');
    if (e.target === modal) {
        closeQuiz();
    }
});

document.addEventListener('DOMContentLoaded', () => {
    setupMapInteractions();
    loadProfile();
    loadLeaderboard();
});