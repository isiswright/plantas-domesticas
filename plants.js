// Catálogo com dados validados nos sites ASPCA e no NC STATE EXTENSION.
// Para adicionar uma planta: copie um bloco { ... }, troque o id e preencha pt, en e es.
// environment usa sempre os nomes em português; light: indireta, baixa, direta; pets: safe, toxic.
window.PLANTS = [
  {
    id: "clorofito",
    scientific: "Chlorophytum comosum",
    photo: "images/clorofito.jpg",
    emoji: "🌱", color: "#dfe9d1", pets: "safe",
    environment: ["Sala","Quarto","Cozinha"],
    light: ["indireta"],
    pt: {
      name: "Clorofito",
      description: "Folhagem arqueada, resistente e ótima para vasos suspensos.",
      water: "Regue quando a camada superficial do solo estiver seca.",
      soil: "Substrato leve, bem drenado.",
      care: "Evite sol intenso e água acumulada no vaso."
    },
    en: {
      name: "Spider plant",
      description: "Arching, hardy foliage that looks great in hanging baskets.",
      water: "Water when the top layer of soil is dry.",
      soil: "Light, well-draining potting mix.",
      care: "Avoid harsh sun and standing water in the pot."
    },
    es: {
      name: "Cinta",
      description: "Follaje arqueado y resistente, ideal para macetas colgantes.",
      water: "Riega cuando la capa superficial del suelo esté seca.",
      soil: "Sustrato ligero y bien drenado.",
      care: "Evita el sol intenso y el agua acumulada en la maceta."
    }
  },
  {
    id: "jiboia",
    scientific: "Epipremnum aureum",
    photo: "images/jiboia.jpg",
    emoji: "🌿", color: "#d7e3bf", pets: "toxic",
    environment: ["Sala","Quarto","Cozinha"],
    light: ["indireta","baixa"],
    pt: {
      name: "Jiboia",
      description: "Uma trepadeira popular de folhas em formato de coração.",
      water: "Deixe a superfície do substrato secar entre regas.",
      soil: "Solo rico em matéria orgânica, com boa drenagem.",
      care: "Pode ser conduzida como trepadeira ou pendente."
    },
    en: {
      name: "Golden pothos",
      description: "A popular climber with heart-shaped leaves.",
      water: "Let the soil surface dry out between waterings.",
      soil: "Rich in organic matter, with good drainage.",
      care: "Can be trained as a climber or left to trail."
    },
    es: {
      name: "Poto",
      description: "Trepadora popular con hojas en forma de corazón.",
      water: "Deja secar la superficie del sustrato entre riegos.",
      soil: "Suelo rico en materia orgánica, con buen drenaje.",
      care: "Puede guiarse como trepadora o crecer colgante."
    }
  },
  {
    id: "espada",
    scientific: "Dracaena trifasciata",
    photo: "images/espada.jpg",
    emoji: "🪴", color: "#e5e7c6", pets: "toxic",
    environment: ["Sala","Quarto","Cozinha"],
    light: ["indireta","baixa"],
    pt: {
      name: "Espada-de-são-jorge",
      description: "Folhas verticais e esculturais, com manutenção simples.",
      water: "Regue moderadamente, após o solo secar bem.",
      soil: "Substrato muito bem drenado.",
      care: "Evite excesso de água, que pode apodrecer as raízes."
    },
    en: {
      name: "Snake plant",
      description: "Upright, sculptural leaves that need very little care.",
      water: "Water sparingly, once the soil has dried out well.",
      soil: "Very well-draining potting mix.",
      care: "Avoid overwatering, which can rot the roots."
    },
    es: {
      name: "Lengua de suegra",
      description: "Hojas verticales y esculturales, de mantenimiento sencillo.",
      water: "Riega con moderación, cuando el suelo esté bien seco.",
      soil: "Sustrato con muy buen drenaje.",
      care: "Evita el exceso de agua, que puede pudrir las raíces."
    }
  },
  {
    id: "lirio",
    scientific: "Spathiphyllum wallisii",
    photo: "images/lirio.jpg",
    emoji: "🌼", color: "#e4e9dd", pets: "toxic",
    environment: ["Sala","Banheiro","Quarto"],
    light: ["indireta","baixa"],
    pt: {
      name: "Lírio-da-paz",
      description: "Folhagem verde e espatas brancas elegantes.",
      water: "Regue quando a superfície do substrato começar a secar.",
      soil: "Solo fértil, úmido e bem drenado.",
      care: "Evite sol direto forte e mantenha fora do alcance dos pets."
    },
    en: {
      name: "Peace lily",
      description: "Green foliage with elegant white spathes.",
      water: "Water when the soil surface starts to dry.",
      soil: "Fertile, moist, well-draining soil.",
      care: "Avoid strong direct sun and keep out of reach of pets."
    },
    es: {
      name: "Lirio de la paz",
      description: "Follaje verde con elegantes espatas blancas.",
      water: "Riega cuando la superficie del sustrato empiece a secarse.",
      soil: "Suelo fértil, húmedo y bien drenado.",
      care: "Evita el sol directo fuerte y mantenlo fuera del alcance de las mascotas."
    }
  },
  {
    id: "palmeira",
    scientific: "Chamaedorea elegans",
    photo: "images/palmeira.jpg",
    emoji: "🌴", color: "#d9e7dc", pets: "safe",
    environment: ["Sala","Quarto"],
    light: ["indireta","baixa"],
    pt: {
      name: "Palmeira-chamaedórea",
      description: "Palmeira compacta que traz leveza aos ambientes.",
      water: "Regue quando os primeiros centímetros do solo secarem.",
      soil: "Solo rico e drenado.",
      care: "Prefere luz filtrada e umidade moderada."
    },
    en: {
      name: "Parlor palm",
      description: "A compact palm that brings a light feel to any room.",
      water: "Water when the top few centimeters of soil are dry.",
      soil: "Rich, well-draining soil.",
      care: "Prefers filtered light and moderate humidity."
    },
    es: {
      name: "Palmera de salón",
      description: "Palmera compacta que aporta ligereza a los ambientes.",
      water: "Riega cuando se sequen los primeros centímetros del suelo.",
      soil: "Suelo rico y bien drenado.",
      care: "Prefiere luz filtrada y humedad moderada."
    }
  },
  {
    id: "babosa",
    scientific: "Aloe vera",
    photo: "images/babosa.jpg",
    emoji: "🌵", color: "#e6e4ca", pets: "toxic",
    environment: ["Sala","Cozinha","Área externa"],
    light: ["direta","indireta"],
    pt: {
      name: "Babosa",
      description: "Suculenta conhecida pelas folhas carnudas.",
      water: "Regue profundamente e espere o substrato secar.",
      soil: "Substrato para suculentas, com excelente drenagem.",
      care: "Adapte gradualmente ao sol e evite encharcamento."
    },
    en: {
      name: "Aloe vera",
      description: "A succulent known for its fleshy leaves.",
      water: "Water deeply, then wait for the soil to dry out.",
      soil: "Succulent mix with excellent drainage.",
      care: "Introduce it to the sun gradually and avoid soggy soil."
    },
    es: {
      name: "Sábila",
      description: "Suculenta conocida por sus hojas carnosas.",
      water: "Riega en profundidad y espera a que el sustrato se seque.",
      soil: "Sustrato para suculentas, con excelente drenaje.",
      care: "Adáptala al sol poco a poco y evita encharcarla."
    }
  },
  {
    id: "violeta",
    scientific: "Streptocarpus ionanthus",
    photo: "images/violeta.jpg",
    emoji: "🌸", color: "#e9dfeb", pets: "safe",
    environment: ["Sala","Quarto","Cozinha"],
    light: ["indireta"],
    pt: {
      name: "Violeta-africana",
      description: "Pequena planta florida, ideal para espaços compactos.",
      water: "Regue sem molhar excessivamente as folhas.",
      soil: "Substrato leve e aerado.",
      care: "Prefere iluminação indireta brilhante."
    },
    en: {
      name: "African violet",
      description: "A small flowering plant, ideal for compact spaces.",
      water: "Water without getting the leaves too wet.",
      soil: "Light, airy potting mix.",
      care: "Prefers bright, indirect light."
    },
    es: {
      name: "Violeta africana",
      description: "Pequeña planta con flores, ideal para espacios compactos.",
      water: "Riega sin mojar demasiado las hojas.",
      soil: "Sustrato ligero y aireado.",
      care: "Prefiere luz indirecta brillante."
    }
  },
  {
    id: "bromelia",
    scientific: "Guzmania lingulata",
    photo: "images/bromelia.jpg",
    emoji: "🌺", color: "#dce9d5", pets: "safe",
    environment: ["Sala","Quarto","Escritório"],
    light: ["indireta"],
    pt: {
      name: "Bromélia",
      description: "Planta tropical com brácteas coloridas, ideal para decoração de interiores.",
      water: "Regar moderadamente, evitando encharcar o substrato.",
      soil: "Substrato leve, arejado e bem drenado.",
      care: "Manter em local iluminado, sem sol direto intenso."
    },
    en: {
      name: "Bromeliad",
      description: "A tropical plant with colorful bracts, great for decorating indoors.",
      water: "Water moderately, without soaking the soil.",
      soil: "Light, airy, well-draining mix.",
      care: "Keep in a bright spot, away from intense direct sun."
    },
    es: {
      name: "Bromelia",
      description: "Planta tropical con brácteas coloridas, ideal para decorar interiores.",
      water: "Riega con moderación, sin encharcar el sustrato.",
      soil: "Sustrato ligero, aireado y bien drenado.",
      care: "Mantenla en un lugar luminoso, sin sol directo intenso."
    }
  },
  {
    id: "rabo-burro",
    scientific: "Sedum morganianum",
    photo: "images/rabo-burro.jpg",
    emoji: "🌿", color: "#d9e7d7", pets: "safe",
    environment: ["Sala","Varanda"],
    light: ["indireta","direta"],
    pt: {
      name: "Rabo-de-burro",
      description: "Suculenta pendente com folhas carnudas, ideal para vasos suspensos.",
      water: "Regar apenas quando o substrato estiver seco.",
      soil: "Substrato próprio para suculentas, com excelente drenagem.",
      care: "Evitar manuseio frequente, pois suas folhas se desprendem facilmente."
    },
    en: {
      name: "Burro's tail",
      description: "A trailing succulent with plump leaves, ideal for hanging pots.",
      water: "Water only when the soil is dry.",
      soil: "Succulent mix with excellent drainage.",
      care: "Handle as little as possible, since the leaves fall off easily."
    },
    es: {
      name: "Cola de burro",
      description: "Suculenta colgante de hojas carnosas, ideal para macetas suspendidas.",
      water: "Riega solo cuando el sustrato esté seco.",
      soil: "Sustrato para suculentas, con excelente drenaje.",
      care: "Evita manipularla con frecuencia, porque sus hojas se desprenden fácilmente."
    }
  },
  {
    id: "echeveria",
    scientific: "Echeveria elegans",
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Echeveria-elegans-rose.jpg?width=960",
    emoji: "🌵", color: "#dce8df", pets: "safe",
    environment: ["Sala","Varanda"],
    light: ["direta","indireta"],
    pt: {
      name: "Echevéria",
      description: "Suculenta ornamental com folhas organizadas em formato de roseta.",
      water: "Regar quando o substrato estiver completamente seco.",
      soil: "Substrato arenoso e bem drenado.",
      care: "Oferecer bastante luminosidade e evitar água acumulada entre as folhas."
    },
    en: {
      name: "Echeveria",
      description: "An ornamental succulent with leaves arranged in a rosette.",
      water: "Water when the soil is completely dry.",
      soil: "Sandy, well-draining mix.",
      care: "Give it plenty of light and keep water from pooling between the leaves."
    },
    es: {
      name: "Echeveria",
      description: "Suculenta ornamental con hojas dispuestas en forma de roseta.",
      water: "Riega cuando el sustrato esté completamente seco.",
      soil: "Sustrato arenoso y bien drenado.",
      care: "Dale mucha luz y evita que se acumule agua entre las hojas."
    }
  },
  {
    id: "palmeira-rabo-peixe",
    scientific: "Caryota mitis",
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Caryota%20mitis%20kz2.JPG?width=960",
    emoji: "🌴", color: "#d7e7d5", pets: "toxic",
    environment: ["Sala","Varanda"],
    light: ["indireta"],
    pt: {
      name: "Palmeira-rabo-de-peixe",
      description: "Palmeira tropical de folhas recortadas. Seus frutos são tóxicos e representam risco para cães e gatos.",
      water: "Manter o substrato levemente úmido, sem encharcar.",
      soil: "Solo fértil, rico em matéria orgânica e bem drenado.",
      care: "Precisa de espaço e umidade. Seus frutos contêm cristais de oxalato de cálcio e não devem ser ingeridos por animais."
    },
    en: {
      name: "Fishtail palm",
      description: "A tropical palm with jagged leaves. Its fruits are toxic and pose a risk to dogs and cats.",
      water: "Keep the soil lightly moist, never soggy.",
      soil: "Fertile, well-draining soil, rich in organic matter.",
      care: "Needs space and humidity. Its fruits contain calcium oxalate crystals and must not be eaten by animals."
    },
    es: {
      name: "Palmera cola de pez",
      description: "Palmera tropical de hojas recortadas. Sus frutos son tóxicos y representan un riesgo para perros y gatos.",
      water: "Mantén el sustrato ligeramente húmedo, sin encharcar.",
      soil: "Suelo fértil, rico en materia orgánica y bien drenado.",
      care: "Necesita espacio y humedad. Sus frutos contienen cristales de oxalato de calcio y los animales no deben ingerirlos."
    }
  },
  {
    id: "palmeira-rabo-cavalo",
    scientific: "Beaucarnea recurvata",
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Ponytail%20Palm%20Houseplant.jpg?width=960",
    emoji: "🌴", color: "#e0e8d5", pets: "safe",
    environment: ["Sala","Varanda","Escritório"],
    light: ["direta","indireta"],
    pt: {
      name: "Pata-de-elefante",
      description: "Planta ornamental com tronco engrossado e folhas longas e arqueadas.",
      water: "Regar somente depois que o substrato secar.",
      soil: "Substrato bem drenado, semelhante ao utilizado para suculentas.",
      care: "Evitar excesso de água e oferecer boa luminosidade."
    },
    en: {
      name: "Ponytail palm",
      description: "An ornamental plant with a swollen trunk and long, arching leaves.",
      water: "Water only after the soil has dried out.",
      soil: "Well-draining mix, similar to one for succulents.",
      care: "Avoid overwatering and provide good light."
    },
    es: {
      name: "Pata de elefante",
      description: "Planta ornamental de tronco engrosado y hojas largas y arqueadas.",
      water: "Riega solo después de que el sustrato se seque.",
      soil: "Sustrato bien drenado, similar al de las suculentas.",
      care: "Evita el exceso de agua y ofrécele buena luz."
    }
  },
  {
    id: "gloxinia",
    scientific: "Sinningia speciosa",
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Sinningia%20speciosa%20(cultivar)%2002.jpg?width=960",
    emoji: "🌸", color: "#e8dce5", pets: "safe",
    environment: ["Sala","Quarto"],
    light: ["indireta"],
    pt: {
      name: "Gloxínia",
      description: "Planta ornamental com flores grandes e aveludadas de cores intensas.",
      water: "Manter o substrato levemente úmido durante o crescimento.",
      soil: "Substrato leve, fértil e bem drenado.",
      care: "Evitar molhar diretamente as folhas e flores."
    },
    en: {
      name: "Gloxinia",
      description: "An ornamental plant with large, velvety flowers in intense colors.",
      water: "Keep the soil lightly moist while it is growing.",
      soil: "Light, fertile, well-draining mix.",
      care: "Avoid wetting the leaves and flowers directly."
    },
    es: {
      name: "Gloxinia",
      description: "Planta ornamental con flores grandes y aterciopeladas de colores intensos.",
      water: "Mantén el sustrato ligeramente húmedo durante el crecimiento.",
      soil: "Sustrato ligero, fértil y bien drenado.",
      care: "Evita mojar directamente las hojas y las flores."
    }
  },
  {
    id: "fitonia",
    scientific: "Fittonia albivenis",
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/White%20Nerve%20Plant%20(Fittonia%20albivenis).jpg?width=960",
    emoji: "🍃", color: "#d9e7dc", pets: "safe",
    environment: ["Sala","Quarto","Escritório"],
    light: ["indireta","baixa"],
    pt: {
      name: "Fitônia",
      description: "Planta pequena com folhas marcadas por nervuras brancas, rosas ou vermelhas.",
      water: "Manter o substrato levemente úmido, evitando encharcar.",
      soil: "Solo leve, rico em matéria orgânica e com boa drenagem.",
      care: "Prefere alta umidade e não tolera sol direto forte."
    },
    en: {
      name: "Nerve plant",
      description: "A small plant whose leaves are marked with white, pink or red veins.",
      water: "Keep the soil lightly moist, without soaking it.",
      soil: "Light soil, rich in organic matter, with good drainage.",
      care: "Prefers high humidity and does not tolerate strong direct sun."
    },
    es: {
      name: "Fitonia",
      description: "Planta pequeña con hojas marcadas por nervaduras blancas, rosadas o rojas.",
      water: "Mantén el sustrato ligeramente húmedo, sin encharcar.",
      soil: "Suelo ligero, rico en materia orgánica y con buen drenaje.",
      care: "Prefiere humedad alta y no tolera el sol directo fuerte."
    }
  },
  {
    id: "polka-dot",
    scientific: "Hypoestes phyllostachya",
    photo: "images/polka-dot.jpg",
    emoji: "🍃", color: "#e9dce2", pets: "safe",
    environment: ["Sala","Quarto","Escritório"],
    light: ["indireta"],
    pt: {
      name: "Planta-confete",
      description: "Planta de folhagem colorida com manchas rosas, brancas ou vermelhas.",
      water: "Regar quando a superfície do substrato começar a secar.",
      soil: "Substrato fértil, leve e bem drenado.",
      care: "Podar as pontas para estimular crescimento compacto."
    },
    en: {
      name: "Polka dot plant",
      description: "Colorful foliage splashed with pink, white or red.",
      water: "Water when the soil surface starts to dry.",
      soil: "Fertile, light, well-draining mix.",
      care: "Pinch back the tips to encourage compact growth."
    },
    es: {
      name: "Planta confeti",
      description: "Follaje colorido con manchas rosadas, blancas o rojas.",
      water: "Riega cuando la superficie del sustrato empiece a secarse.",
      soil: "Sustrato fértil, ligero y bien drenado.",
      care: "Poda las puntas para estimular un crecimiento compacto."
    }
  },
  {
    id: "rosa",
    scientific: "Rosa spp.",
    photo: "images/rosa.jpg",
    emoji: "🌹", color: "#e8dedc", pets: "safe",
    environment: ["Varanda"],
    light: ["direta"],
    pt: {
      name: "Roseira",
      description: "Planta ornamental conhecida por suas flores perfumadas e variadas cores.",
      water: "Regar profundamente quando a superfície do solo estiver seca.",
      soil: "Solo fértil, rico em matéria orgânica e bem drenado.",
      care: "Precisa de sol, ventilação e podas periódicas. Os espinhos podem machucar animais."
    },
    en: {
      name: "Rose",
      description: "An ornamental plant known for its fragrant flowers in many colors.",
      water: "Water deeply when the soil surface is dry.",
      soil: "Fertile, well-draining soil, rich in organic matter.",
      care: "Needs sun, good airflow and regular pruning. The thorns can injure animals."
    },
    es: {
      name: "Rosal",
      description: "Planta ornamental conocida por sus flores perfumadas de variados colores.",
      water: "Riega en profundidad cuando la superficie del suelo esté seca.",
      soil: "Suelo fértil, rico en materia orgánica y bien drenado.",
      care: "Necesita sol, ventilación y podas periódicas. Las espinas pueden lastimar a los animales."
    }
  },
  {
    id: "costela",
    scientific: "Monstera deliciosa",
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/New%20Monstera%20Deliciosa%20Leaf.jpg?width=960",
    emoji: "🌿", color: "#d7e5d4", pets: "toxic",
    environment: ["Sala","Quarto","Escritório"],
    light: ["indireta"],
    pt: {
      name: "Costela-de-adão",
      description: "Planta tropical com folhas grandes e recortadas, muito utilizada na decoração de interiores.",
      water: "Regue quando os primeiros centímetros do substrato estiverem secos.",
      soil: "Substrato rico em matéria orgânica, arejado e bem drenado.",
      care: "Evite sol direto intenso. Ofereça um tutor para apoiar seu crescimento."
    },
    en: {
      name: "Swiss cheese plant",
      description: "A tropical plant with large, split leaves, very popular in home decor.",
      water: "Water when the top few centimeters of soil are dry.",
      soil: "Airy, well-draining mix, rich in organic matter.",
      care: "Avoid intense direct sun. Provide a stake to support its growth."
    },
    es: {
      name: "Costilla de Adán",
      description: "Planta tropical de hojas grandes y recortadas, muy usada en la decoración de interiores.",
      water: "Riega cuando los primeros centímetros del sustrato estén secos.",
      soil: "Sustrato rico en materia orgánica, aireado y bien drenado.",
      care: "Evita el sol directo intenso. Ponle un tutor para apoyar su crecimiento."
    }
  },
  {
    id: "zamioculca",
    scientific: "Zamioculcas zamiifolia",
    photo: "images/zamioculca.jpg",
    emoji: "🪴", color: "#dce8d8", pets: "toxic",
    environment: ["Sala","Quarto","Escritório"],
    light: ["indireta","baixa"],
    pt: {
      name: "Zamioculca",
      description: "Planta resistente, com folhas verdes e brilhantes, conhecida por exigir pouca manutenção.",
      water: "Regue apenas quando boa parte do substrato estiver seca.",
      soil: "Substrato leve e bem drenado.",
      care: "Evite excesso de água. Regue uma vez por mês no inverno e duas vezes no verão, somente quando o solo estiver completamente seco. Tolera pouca luz, mas cresce melhor com luz indireta."
    },
    en: {
      name: "ZZ plant",
      description: "A tough plant with glossy green leaves, known for needing little care.",
      water: "Water only when most of the soil is dry.",
      soil: "Light, well-draining mix.",
      care: "Avoid overwatering. Water once a month in winter and twice a month in summer, only when the soil is completely dry. Tolerates low light but grows better in indirect light."
    },
    es: {
      name: "Zamioculca",
      description: "Planta resistente, de hojas verdes y brillantes, conocida por exigir poco mantenimiento.",
      water: "Riega solo cuando buena parte del sustrato esté seca.",
      soil: "Sustrato ligero y bien drenado.",
      care: "Evita el exceso de agua. Riega una vez al mes en invierno y dos veces al mes en verano, solo cuando el suelo esté completamente seco. Tolera poca luz, pero crece mejor con luz indirecta."
    }
  },
  {
    id: "filodendro-coracao",
    scientific: "Philodendron hederaceum",
    photo: "images/filodendro-coracao.jpg",
    emoji: "💚", color: "#d8e7d5", pets: "toxic",
    environment: ["Sala","Quarto","Escritório"],
    light: ["indireta"],
    pt: {
      name: "Filodendro-coração",
      description: "Trepadeira ornamental com folhas em formato de coração, ideal para vasos suspensos.",
      water: "Regue quando a camada superficial do substrato estiver seca.",
      soil: "Substrato fértil, leve e bem drenado.",
      care: "Pode crescer como planta pendente ou trepadeira. Evite sol direto forte."
    },
    en: {
      name: "Heartleaf philodendron",
      description: "An ornamental climber with heart-shaped leaves, ideal for hanging pots.",
      water: "Water when the top layer of soil is dry.",
      soil: "Fertile, light, well-draining mix.",
      care: "Can trail or climb. Avoid strong direct sun."
    },
    es: {
      name: "Filodendro corazón",
      description: "Trepadora ornamental con hojas en forma de corazón, ideal para macetas colgantes.",
      water: "Riega cuando la capa superficial del sustrato esté seca.",
      soil: "Sustrato fértil, ligero y bien drenado.",
      care: "Puede crecer colgante o como trepadora. Evita el sol directo fuerte."
    }
  },
  {
    id: "dracena",
    scientific: "Dracaena fragrans",
    photo: "images/dracena.jpg",
    emoji: "🌴", color: "#dce5d4", pets: "toxic",
    environment: ["Sala","Quarto","Escritório"],
    light: ["indireta","baixa"],
    pt: {
      name: "Dracena",
      description: "Planta tropical de folhas longas e arqueadas, frequentemente utilizada em salas e escritórios.",
      water: "Regue quando os primeiros centímetros do solo estiverem secos.",
      soil: "Substrato fértil e bem drenado.",
      care: "Prefere luz indireta. Evite encharcamento e correntes de ar frio."
    },
    en: {
      name: "Corn plant",
      description: "A tropical plant with long, arching leaves, often used in living rooms and offices.",
      water: "Water when the top few centimeters of soil are dry.",
      soil: "Fertile, well-draining mix.",
      care: "Prefers indirect light. Avoid soggy soil and cold drafts."
    },
    es: {
      name: "Palo de Brasil",
      description: "Planta tropical de hojas largas y arqueadas, muy usada en salas y oficinas.",
      water: "Riega cuando los primeros centímetros del suelo estén secos.",
      soil: "Sustrato fértil y bien drenado.",
      care: "Prefiere luz indirecta. Evita el encharcamiento y las corrientes de aire frío."
    }
  },
  {
    id: "calateia",
    scientific: "Goeppertia makoyana",
    photo: "images/calateia.jpg",
    emoji: "🌿", color: "#DCE8D5", pets: "safe",
    environment: ["Sala","Quarto","Banheiro","Escritório"],
    light: ["indireta"],
    pt: {
      name: "Calateia-pavão",
      description: "Planta tropical de folhas ornamentais com desenhos verdes semelhantes às penas de um pavão.",
      water: "Mantenha o solo levemente úmido, sem encharcar. Reduza a rega no inverno.",
      soil: "Substrato rico em matéria orgânica, com perlita e boa drenagem.",
      care: "Prefere alta umidade e temperaturas amenas. Use água filtrada ou da chuva e evite sol direto."
    },
    en: {
      name: "Peacock plant",
      description: "A tropical plant whose patterned green leaves resemble peacock feathers.",
      water: "Keep the soil lightly moist, without soaking it. Water less in winter.",
      soil: "Mix rich in organic matter, with perlite and good drainage.",
      care: "Prefers high humidity and mild temperatures. Use filtered water or rainwater and avoid direct sun."
    },
    es: {
      name: "Calatea pavo real",
      description: "Planta tropical de hojas ornamentales con dibujos verdes similares a las plumas de un pavo real.",
      water: "Mantén el suelo ligeramente húmedo, sin encharcar. Reduce el riego en invierno.",
      soil: "Sustrato rico en materia orgánica, con perlita y buen drenaje.",
      care: "Prefiere humedad alta y temperaturas suaves. Usa agua filtrada o de lluvia y evita el sol directo."
    }
  },
  {
    id: "figueira",
    scientific: "Ficus lyrata",
    photo: "images/figueira.jpg",
    emoji: "🌳", color: "#D4E3CF", pets: "toxic",
    environment: ["Sala","Quarto","Escritório"],
    light: ["indireta"],
    pt: {
      name: "Figueira-lira",
      description: "Árvore tropical ornamental com folhas grandes, verdes e nervuras bem marcadas.",
      water: "Regue quando a superfície do substrato começar a secar, evitando encharcamento.",
      soil: "Solo rico, levemente ácido e bem drenado.",
      care: "Prefere luz indireta intensa e temperatura estável. Evite sol forte da tarde e mantenha longe dos pets."
    },
    en: {
      name: "Fiddle-leaf fig",
      description: "An ornamental tropical tree with large green leaves and bold veins.",
      water: "Water when the soil surface starts to dry, avoiding soggy soil.",
      soil: "Rich, slightly acidic, well-draining soil.",
      care: "Prefers bright indirect light and steady temperatures. Avoid strong afternoon sun and keep away from pets."
    },
    es: {
      name: "Ficus lira",
      description: "Árbol tropical ornamental de hojas grandes y verdes con nervaduras bien marcadas.",
      water: "Riega cuando la superficie del sustrato empiece a secarse, sin encharcar.",
      soil: "Suelo rico, ligeramente ácido y bien drenado.",
      care: "Prefiere luz indirecta intensa y temperatura estable. Evita el sol fuerte de la tarde y mantenlo lejos de las mascotas."
    }
  },
  {
    id: "orquidea",
    scientific: "Phalaenopsis sp.",
    photo: "images/orquidea.jpg",
    emoji: "🌸", color: "#E7DCE8", pets: "safe",
    environment: ["Sala","Quarto","Banheiro","Escritório"],
    light: ["indireta"],
    pt: {
      name: "Orquídea-borboleta",
      description: "Orquídea tropical de folhas largas e flores delicadas, muito cultivada em ambientes internos.",
      water: "Regue quando o substrato estiver próximo de secar, permitindo a saída completa do excesso de água.",
      soil: "Substrato próprio para orquídeas, preferencialmente à base de casca de árvore.",
      care: "Prefere ambiente aquecido, úmido e com luz filtrada. Evite água acumulada nas raízes."
    },
    en: {
      name: "Moth orchid",
      description: "A tropical orchid with broad leaves and delicate flowers, widely grown indoors.",
      water: "Water when the mix is almost dry, letting all the excess water drain out.",
      soil: "Orchid mix, preferably bark-based.",
      care: "Prefers a warm, humid spot with filtered light. Avoid water sitting around the roots."
    },
    es: {
      name: "Orquídea mariposa",
      description: "Orquídea tropical de hojas anchas y flores delicadas, muy cultivada en interiores.",
      water: "Riega cuando el sustrato esté casi seco, dejando salir todo el exceso de agua.",
      soil: "Sustrato para orquídeas, preferentemente a base de corteza de árbol.",
      care: "Prefiere un ambiente cálido, húmedo y con luz filtrada. Evita el agua acumulada en las raíces."
    }
  },
  {
    id: "samambaia",
    scientific: "Nephrolepis exaltata",
    photo: "images/samambaia.jpg",
    emoji: "🌿", color: "#D5E8D2", pets: "safe",
    environment: ["Sala","Banheiro","Varanda"],
    light: ["indireta"],
    pt: {
      name: "Samambaia-de-boston",
      description: "Samambaia de folhagem volumosa e arqueada, ideal para vasos suspensos e ambientes úmidos.",
      water: "Mantenha o substrato úmido, sem encharcar. Reduza a frequência no inverno.",
      soil: "Substrato rico em matéria orgânica, com boa drenagem.",
      care: "Prefere alta umidade e luz indireta. Evite ar muito seco e exposição prolongada ao sol forte."
    },
    en: {
      name: "Boston fern",
      description: "A fern with full, arching foliage, ideal for hanging pots and humid rooms.",
      water: "Keep the soil moist, without soaking it. Water less often in winter.",
      soil: "Mix rich in organic matter, with good drainage.",
      care: "Prefers high humidity and indirect light. Avoid very dry air and long exposure to strong sun."
    },
    es: {
      name: "Helecho de Boston",
      description: "Helecho de follaje voluminoso y arqueado, ideal para macetas colgantes y ambientes húmedos.",
      water: "Mantén el sustrato húmedo, sin encharcar. Riega con menos frecuencia en invierno.",
      soil: "Sustrato rico en materia orgánica, con buen drenaje.",
      care: "Prefiere humedad alta y luz indirecta. Evita el aire muy seco y la exposición prolongada al sol fuerte."
    }
  },
  {
    id: "calateia-cascavel",
    scientific: "Goeppertia insignis",
    photo: "images/calateia-cascavel.jpg",
    emoji: "🌿", color: "#dfe8d6", pets: "safe",
    environment: ["Banheiro","Sala","Quarto"],
    light: ["indireta"],
    pt: {
      name: "Calateia-cascavel",
      description: "Folhas longas e onduladas, com manchas que lembram a pele de uma cobra.",
      water: "Mantenha o solo úmido, sem encharcar, na primavera e no verão. Regue menos no inverno.",
      soil: "Substrato leve, rico em matéria orgânica e bem drenado.",
      care: "Precisa de umidade alta e não gosta de correntes de ar. Evite molhar as folhas para prevenir manchas de fungos."
    },
    en: {
      name: "Rattlesnake plant",
      description: "Long, wavy leaves with markings that recall snakeskin.",
      water: "Keep the soil moist, without soaking it, in spring and summer. Water less in winter.",
      soil: "Light, well-draining mix, rich in organic matter.",
      care: "Needs high humidity and dislikes drafts. Avoid wetting the leaves to prevent fungal spots."
    },
    es: {
      name: "Calatea cascabel",
      description: "Hojas largas y onduladas, con manchas que recuerdan la piel de una serpiente.",
      water: "Mantén el suelo húmedo, sin encharcar, en primavera y verano. Riega menos en invierno.",
      soil: "Sustrato ligero, rico en materia orgánica y bien drenado.",
      care: "Necesita humedad alta y no le gustan las corrientes de aire. Evita mojar las hojas para prevenir manchas de hongos."
    }
  },
  {
    id: "flor-de-cera",
    scientific: "Hoya carnosa",
    photo: "images/flor-de-cera.jpg",
    emoji: "🌸", color: "#ebe3e6", pets: "safe",
    environment: ["Banheiro","Sala","Quarto"],
    light: ["indireta"],
    pt: {
      name: "Flor-de-cera",
      description: "Trepadeira de folhas grossas, com cachos de flores que parecem feitas de cera.",
      water: "Deixe o substrato secar entre as regas e use água em temperatura ambiente.",
      soil: "Substrato solto, rico em matéria orgânica e de drenagem rápida.",
      care: "Gosta de umidade alta e luz indireta clara. Tanto o excesso quanto a falta de água fazem as folhas caírem."
    },
    en: {
      name: "Wax plant",
      description: "A thick-leaved climber with clusters of flowers that look made of wax.",
      water: "Let the soil dry between waterings and use room-temperature water.",
      soil: "Loose, fast-draining mix, rich in organic matter.",
      care: "Likes high humidity and bright indirect light. Both too much and too little water make the leaves drop."
    },
    es: {
      name: "Flor de cera",
      description: "Trepadora de hojas gruesas, con racimos de flores que parecen hechas de cera.",
      water: "Deja secar el sustrato entre riegos y usa agua a temperatura ambiente.",
      soil: "Sustrato suelto, rico en materia orgánica y de drenaje rápido.",
      care: "Le gustan la humedad alta y la luz indirecta clara. Tanto el exceso como la falta de agua hacen caer las hojas."
    }
  },
  {
    id: "anturio",
    scientific: "Anthurium andraeanum",
    photo: "images/anturio.jpg",
    emoji: "🌺", color: "#f0dfdc", pets: "toxic",
    environment: ["Banheiro","Sala","Escritório"],
    light: ["indireta"],
    pt: {
      name: "Antúrio",
      description: "Folhas brilhantes em formato de coração e flores vermelhas duradouras.",
      water: "Regue quando os primeiros 2 a 3 cm do solo estiverem secos. O excesso de água apodrece as raízes.",
      soil: "Solo úmido, bem drenado e levemente ácido.",
      care: "Prefere umidade entre 60% e 80%. Não tolera correntes de ar frio nem mudanças bruscas de temperatura."
    },
    en: {
      name: "Flamingo flower",
      description: "Glossy heart-shaped leaves and long-lasting red flowers.",
      water: "Water when the top 2 to 3 cm (about 1 in) of soil are dry. Too much water rots the roots.",
      soil: "Moist, well-draining, slightly acidic soil.",
      care: "Prefers 60% to 80% humidity. Does not tolerate cold drafts or sudden temperature changes."
    },
    es: {
      name: "Anturio",
      description: "Hojas brillantes en forma de corazón y flores rojas duraderas.",
      water: "Riega cuando los primeros 2 a 3 cm del suelo estén secos. El exceso de agua pudre las raíces.",
      soil: "Suelo húmedo, bien drenado y ligeramente ácido.",
      care: "Prefiere una humedad de entre 60 % y 80 %. No tolera corrientes de aire frío ni cambios bruscos de temperatura."
    }
  },
  {
    id: "singonio",
    scientific: "Syngonium podophyllum",
    photo: "images/singonio.jpg",
    emoji: "🌿", color: "#dde9d3", pets: "toxic",
    environment: ["Banheiro","Sala","Quarto"],
    light: ["indireta"],
    pt: {
      name: "Singônio",
      description: "Folhas em formato de seta, que mudam de forma conforme a planta cresce.",
      water: "Mantenha o solo levemente úmido, sem encharcar.",
      soil: "Substrato úmido e bem drenado.",
      care: "Gosta de calor e umidade alta. Evite sol direto, que queima e desbota as folhas."
    },
    en: {
      name: "Arrowhead plant",
      description: "Arrow-shaped leaves that change form as the plant grows.",
      water: "Keep the soil lightly moist, without soaking it.",
      soil: "Moist, well-draining mix.",
      care: "Likes warmth and high humidity. Avoid direct sun, which burns and fades the leaves."
    },
    es: {
      name: "Singonio",
      description: "Hojas en forma de flecha, que cambian de forma a medida que la planta crece.",
      water: "Mantén el suelo ligeramente húmedo, sin encharcar.",
      soil: "Sustrato húmedo y bien drenado.",
      care: "Le gustan el calor y la humedad alta. Evita el sol directo, que quema y decolora las hojas."
    }
  },
  {
    id: "aspidistra",
    scientific: "Aspidistra elatior",
    photo: "images/aspidistra.jpg",
    emoji: "🌿", color: "#dbe5d4", pets: "safe",
    environment: ["Sala","Quarto","Escritório"],
    light: ["baixa","indireta"],
    pt: {
      name: "Planta-ferro",
      description: "Folhas largas e verde-escuras, conhecida por ser quase indestrutível.",
      water: "Regue regularmente da primavera ao outono e pouco no inverno. Tolera bem a seca.",
      soil: "Solo rico e bem drenado, mas também tolera solos pobres.",
      care: "Não tolera sol direto. É uma das plantas mais resistentes para cantos com pouca luz."
    },
    en: {
      name: "Cast iron plant",
      description: "Broad, dark green leaves; known for being nearly indestructible.",
      water: "Water regularly from spring to fall and sparingly in winter. Tolerates drought well.",
      soil: "Rich, well-draining soil, though it also tolerates poor soils.",
      care: "Does not tolerate direct sun. One of the toughest plants for low-light corners."
    },
    es: {
      name: "Aspidistra",
      description: "Hojas anchas de color verde oscuro, conocida por ser casi indestructible.",
      water: "Riega con regularidad de primavera a otoño y poco en invierno. Tolera bien la sequía.",
      soil: "Suelo rico y bien drenado, aunque también tolera suelos pobres.",
      care: "No tolera el sol directo. Es una de las plantas más resistentes para rincones con poca luz."
    }
  },
  {
    id: "palmeira-rafis",
    scientific: "Rhapis excelsa",
    photo: "images/palmeira-rafis.jpg",
    emoji: "🌴", color: "#d9e6d8", pets: "safe",
    environment: ["Sala","Quarto","Escritório"],
    light: ["baixa","indireta"],
    pt: {
      name: "Palmeira-ráfis",
      description: "Palmeira de folhas em leque, elegante e de crescimento lento.",
      water: "Regue regularmente na época de crescimento e menos no inverno, mantendo o solo levemente úmido.",
      soil: "Substrato bem drenado e levemente ácido.",
      care: "Aguenta sombra profunda e ar seco. Fique atento a ácaros e cochonilhas."
    },
    en: {
      name: "Lady palm",
      description: "An elegant, slow-growing palm with fan-shaped leaves.",
      water: "Water regularly in the growing season and less in winter, keeping the soil lightly moist.",
      soil: "Well-draining, slightly acidic mix.",
      care: "Handles deep shade and dry air. Watch for spider mites and scale insects."
    },
    es: {
      name: "Palmera rapis",
      description: "Palmera elegante de hojas en abanico y crecimiento lento.",
      water: "Riega con regularidad en la época de crecimiento y menos en invierno, manteniendo el suelo ligeramente húmedo.",
      soil: "Sustrato bien drenado y ligeramente ácido.",
      care: "Soporta la sombra profunda y el aire seco. Presta atención a los ácaros y las cochinillas."
    }
  },
  {
    id: "peperomia",
    scientific: "Peperomia obtusifolia",
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Peperomia%20obtusifolia%203-OB9.jpg?width=960",
    emoji: "🪴", color: "#e2ead6", pets: "safe",
    environment: ["Sala","Quarto","Escritório","Cozinha"],
    light: ["indireta","baixa"],
    pt: {
      name: "Peperômia",
      description: "Folhas arredondadas, grossas e brilhantes, ótima para mesas e prateleiras.",
      water: "Deixe o substrato secar um pouco entre as regas. O excesso de água é o principal problema.",
      soil: "Substrato bem drenado.",
      care: "Aguenta meses com pouca luz. O sol forte queima as folhas."
    },
    en: {
      name: "Baby rubber plant",
      description: "Rounded, thick, glossy leaves; great for tables and shelves.",
      water: "Let the soil dry a little between waterings. Overwatering is the main problem.",
      soil: "Well-draining mix.",
      care: "Copes with months of low light. Strong sun burns the leaves."
    },
    es: {
      name: "Peperomia",
      description: "Hojas redondeadas, gruesas y brillantes, ideal para mesas y estantes.",
      water: "Deja secar un poco el sustrato entre riegos. El exceso de agua es el principal problema.",
      soil: "Sustrato bien drenado.",
      care: "Aguanta meses con poca luz. El sol fuerte quema las hojas."
    }
  },
  {
    id: "aglaonema",
    scientific: "Aglaonema commutatum",
    photo: "images/aglaonema.jpg",
    emoji: "🌿", color: "#dfe7d8", pets: "toxic",
    environment: ["Sala","Quarto","Escritório"],
    light: ["baixa","indireta"],
    pt: {
      name: "Aglaonema",
      description: "Folhagem estampada em verde e prata, muito resistente.",
      water: "Mantenha o solo úmido da primavera ao outono e regue menos no inverno. Evite água fria.",
      soil: "Substrato bem drenado e levemente ácido.",
      care: "Excelente para ambientes com pouca luz. As folhas podem escurecer com ar muito seco ou correntes de ar."
    },
    en: {
      name: "Chinese evergreen",
      description: "Foliage patterned in green and silver, and very hardy.",
      water: "Keep the soil moist from spring to fall and water less in winter. Avoid cold water.",
      soil: "Well-draining, slightly acidic mix.",
      care: "Excellent for low-light rooms. Leaves may darken in very dry air or drafts."
    },
    es: {
      name: "Aglaonema",
      description: "Follaje estampado en verde y plata, muy resistente.",
      water: "Mantén el suelo húmedo de primavera a otoño y riega menos en invierno. Evita el agua fría.",
      soil: "Sustrato bien drenado y ligeramente ácido.",
      care: "Excelente para ambientes con poca luz. Las hojas pueden oscurecerse con aire muy seco o corrientes de aire."
    }
  },
  {
    id: "comigo-ninguem-pode",
    scientific: "Dieffenbachia seguine",
    photo: "images/comigo-ninguem-pode.jpg",
    emoji: "🌿", color: "#e3e9d2", pets: "toxic",
    environment: ["Sala","Escritório"],
    light: ["baixa","indireta"],
    pt: {
      name: "Comigo-ninguém-pode",
      description: "Folhas grandes manchadas de verde e branco, muito comum nas casas brasileiras.",
      water: "Regue bem e espere os primeiros 2 a 3 cm do solo secarem antes de regar de novo.",
      soil: "Solo solto, fértil, rico em matéria orgânica e bem drenado.",
      care: "ATENÇÃO: altamente tóxica e pode ser fatal para pets. Mantenha longe de animais e crianças e lave as mãos após manusear."
    },
    en: {
      name: "Dumb cane",
      description: "Large leaves splashed with green and white, very common in Brazilian homes.",
      water: "Water well, then wait for the top 2 to 3 cm (about 1 in) of soil to dry before watering again.",
      soil: "Loose, fertile, well-draining soil, rich in organic matter.",
      care: "WARNING: highly toxic and can be fatal to pets. Keep away from animals and children, and wash your hands after handling."
    },
    es: {
      name: "Dieffenbachia",
      description: "Hojas grandes manchadas de verde y blanco, muy común en los hogares brasileños.",
      water: "Riega bien y espera a que se sequen los primeros 2 a 3 cm del suelo antes de volver a regar.",
      soil: "Suelo suelto, fértil, rico en materia orgánica y bien drenado.",
      care: "ATENCIÓN: altamente tóxica y puede ser mortal para las mascotas. Mantenla lejos de animales y niños y lávate las manos después de manipularla."
    }
  }
];
