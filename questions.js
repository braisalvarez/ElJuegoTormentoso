// ============================================
// PREGUNTAS - El Archivo de las Tormentas
// ============================================

// Preguntas de texto
const textQuestions = [
    {
        type: "text",
        question: "¿Cuál es el nombre del hermano de Kaladin?",
        answers: ["Adolin", "Renarin", "Tien", "Rlain"],
        correct: 2
    },
    {
        type: "text",
        question: "¿Qué orden de Caballeros Radiantes puede usar la Moldeación del alma?",
        answers: ["Portadores del Vacío", "Rompedores del Cielo", "Corredores del Viento", "Danzantes del Filo"],
        correct: 1
    },
    {
        type: "text",
        question: "¿Cómo se llama el spren de Shallan?",
        answers: ["Syl", "Wyndle", "Glys", "Patrón"],
        correct: 3
    },
    {
        type: "text",
        question: "¿Cuál es el nombre del padre de Kaladin?",
        answers: ["Ialai", "Torol", "Sadeas", "Lirin"],
        correct: 3
    },
    {
        type: "text",
        question: "¿Qué nombre recibe la espada esquirlada de Dalinar?",
        answers: ["Juramentada", "Devastación", "Talón Solar", "Sangre Nocturna"],
        correct: 0
    },
    {
        type: "text",
        question: "¿Cuál es el segundo ideal de los Corredores del Viento?",
        answers: ["Recordaré a los olvidados", "Protegeré a aquellos que no puedan protegerse", "Hablaré la verdad", "Trascenderé"],
        correct: 1
    },
    {
        type: "text",
        question: "¿Cómo se llama el spren de Kaladin?",
        answers: ["Patrón", "Marfil", "Wyndle", "Syl"],
        correct: 3
    },
    {
        type: "text",
        question: "¿Quién fue el anterior portador de la hoja esquirlada Juramentada?",
        answers: ["Hacedor de Soles", "Gavilar", "Taravangian", "Adolin"],
        correct: 0
    },
    {
        type: "text",
        question: "¿Qué orden de Radiantes puede ver el futuro?",
        answers: ["Corredores del Viento", "Vigilantes de la Verdad", "Danzantes del Filo", "Forjadores de Vínculos"],
        correct: 1
    },
    {
        type: "text",
        question: "¿Cómo se llama la hija de Dalinar?",
        answers: ["Jasnah", "Navani", "Evi", "No tiene hija"],
        correct: 3
    },
    {
        type: "text",
        question: "¿Cuál es el nombre verdadero de Wit?",
        answers: ["Taravangian", "Rayse", "Hoid", "Frost"],
        correct: 2
    },
    {
        type: "text",
        question: "¿Qué poder tiene el Padre Tormenta?",
        answers: ["Control del agua", "Visiones del pasado y futuro", "Invisibilidad", "Control mental"],
        correct: 1
    },
    {
        type: "text",
        question: "¿En qué orden de Radiantes está Jasnah?",
        answers: ["Forjadores de Vínculos", "Nominadores de lo otro", "Rompedores del Cielo", "Moldeadores de Almas"],
        correct: 1
    },
    {
        type: "text",
        question: "¿Cómo se llama el reino donde viven los spren?",
        answers: ["Braize", "Shadesmar", "Ashyn", "Roshar"],
        correct: 1
    },
    {
        type: "text",
        question: "¿Quién mató al rey Gavilar?",
        answers: ["Moash", "Sadeas", "Szeth", "Amaram"],
        correct: 2
    },
    {
        type: "text",
        question: "¿Qué juramentos pronuncian los Danzantes del Filo?",
        answers: ["Protección", "Verdad", "Justicia", "Recuerdo"],
        correct: 3
    },
    {
        type: "text",
        question: "¿Cuál es el nombre del spren de Dalinar?",
        answers: ["Padre Tormenta", "Syl", "Marfil", "Timbre"],
        correct: 0
    },
    {
        type: "text",
        question: "¿Qué espada esquirlada dejo tirada Adolin?",
        answers: ["Maya", "Sangre Nocturna", "Juramentada", "Talón Solar"],
        correct: 2
    },
    {
        type: "text",
        question: "¿Cómo se llama la esposa de Dalinar?",
        answers: ["Evi", "Navani", "1 y 2 son correctas", "Jasnah"],
        correct: 2
    },
    {
        type: "text",
        question: "¿Qué es un Desecho?",
        answers: ["Un spren corrupto", "Un Radiante traidor", "Una deidad enemiga", "Un Portador del Vacío"],
        correct: 2
    },
    {
        type: "text",
        question: "¿Cuántos órdenes de Caballeros Radiantes existen?",
        answers: ["8", "10", "12", "16"],
        correct: 1
    },
    {
        type: "text",
        question: "¿Qué son las Altas Tormentas?",
        answers: ["Batallas épicas", "Tormentas devastadoras periódicas", "Visiones místicas", "Rituales antiguos"],
        correct: 1
    },
    {
        type: "text",
        question: "¿Cómo se llama el comandante del Puente Cuatro?",
        answers: ["Rock", "Teft", "Kaladin", "Moash"],
        correct: 2
    },
    {
        type: "text",
        question: "¿Qué es la luz tormentosa?",
        answers: ["Una espada", "Una fuente de poder mágico", "Un tipo de spren", "Una ciudad"],
        correct: 1
    },
    {
        type: "text",
        question: "¿Quién es el Herald que fue traicionado por los demás?",
        answers: ["Taln", "Jezrien", "Ishar", "Nale"],
        correct: 0
    },
    {
        type: "text",
        question: "¿Cuál es la profesión original de Kaladin?",
        answers: ["Soldado", "Cirujano/Médico", "Carpintero", "Escriba"],
        correct: 1
    },
    {
        type: "text",
        question: "¿Qué habilidad especial tienen los Forjadores de Vínculos?",
        answers: ["Volar", "Conectar", "Ver el futuro", "Transformación"],
        correct: 1
    },
    {
        type: "text",
        question: "¿Cómo se llama el planeta donde ocurre la historia de El Aliento?",
        answers: ["Scadrial", "Roshar", "Nalthis", "Sel"],
        correct: 2
    },
    {
        type: "text",
        question: "¿Qué son los Portadores del Vacío?",
        answers: ["Cantores que retomaron sus formas de poder", "Radiantes corruptos", "Spren malignos", "Humanos traidores"],
        correct: 0
    },
    {
        type: "text",
        question: "¿Cuál es el apodo de Kaladin entre los hombres del puente?",
        answers: ["El Bendito por la Tormenta", "El Intocado", "El Superviviente", "El Radiante"],
        correct: 0
    },
    {
        type: "text",
        question: "¿Quién es el autor de El Archivo de las Tormentas y Mistborn?",
        answers: ["Brandon Sanderson", "J.R.R. Tolkien", "George R.R. Martin", "Patrick Rothfuss"],
        correct: 0
    },
    // MISTBORN ERA 1
    {
        type: "text",
        question: "¿Cómo se llama el protagonista de Mistborn Era 1?",
        answers: ["Kelsier", "Elend", "Vin", "Sazed"],
        correct: 2
    },
    {
        type: "text",
        question: "¿Qué metal permite convertirse en un nacido de la bruma?",
        answers: ["Atium", "Lerasium", "Electrum", "Oro"],
        correct: 1
    },
    {
        type: "text",
        question: "¿Quién es el líder de la banda de Kelsier?",
        answers: ["Ham", "Breeze", "Dockson", "Kelsier"],
        correct: 3
    },
    {
        type: "text",
        question: "¿Qué es un Nacido de la Bruma?",
        answers: ["Un alomante de peltre", "Alguien que puede quemar todos los metales", "Un ferroquímico", "Un hemalurgista"],
        correct: 1
    },
    {
        type: "text",
        question: "¿Cuántos metales básicos hay en la alomancia?",
        answers: ["8", "10", "16", "12"],
        correct: 2
    },
    {
        type: "text",
        question: "¿Qué metal permite empujar metales?",
        answers: ["Hierro", "Peltre", "Acero", "Estaño"],
        correct: 2
    },
    {
        type: "text",
        question: "¿Qué metal permite atraer metales?",
        answers: ["Acero", "Zinc", "Latón", "Hierro"],
        correct: 3
    },
    {
        type: "text",
        question: "¿Cómo se llama el hermano de Vin?",
        answers: ["Kelsier", "Reen", "Spook", "Elend"],
        correct: 1
    },
    {
        type: "text",
        question: "¿Qué es el Lord Legislador?",
        answers: ["Un noble", "Un skaa", "El emperador inmortal", "Un kandra"],
        correct: 2
    },
    {
        type: "text",
        question: "¿Qué metal quema Sazed como ferroquímico?",
        answers: ["Solo peltre", "Solo estaño", "Múltiples metales", "Solo acero"],
        correct: 2
    },
    {
        type: "text",
        question: "¿Qué son los skaa?",
        answers: ["Los nobles", "Los kandra", "Los inquisidores", "Los esclavos del imperio"],
        correct: 3
    },
    {
        type: "text",
        question: "¿Qué son los Inquisidores de Acero?",
        answers: ["Nobles poderosos", "Criaturas con clavos de metal en los ojos", "Kandras de segunda generación", "Alomantes comunes"],
        correct: 1
    },
    {
        type: "text",
        question: "¿Qué metal mejora los sentidos físicos?",
        answers: ["Peltre", "Zinc", "Latón", "Estaño"],
        correct: 3
    },
    {
        type: "text",
        question: "¿Qué metal mejora la fuerza física?",
        answers: ["Estaño", "Peltre", "Acero", "Hierro"],
        correct: 1
    },
    {
        type: "text",
        question: "¿Cómo se llama el principe que se casa con Vin?",
        answers: ["Straff Venture", "Kelsier", "Elend Venture", "Cett"],
        correct: 2
    },
    {
        type: "text",
        question: "¿Qué son los kandra?",
        answers: ["Criaturas que pueden cambiar de forma", "Alomantes", "Nobles", "Inquisidores"],
        correct: 0
    },
    {
        type: "text",
        question: "¿Cómo se llama el kandra que ayuda a Vin?",
        answers: ["TenSoon", "MeLaan", "Renoux", "Demoux"],
        correct: 0
    },
    {
        type: "text",
        question: "¿Qué metal permite calmar emociones?",
        answers: ["Latón", "Zinc", "Cobre", "Bronce"],
        correct: 0
    },
    {
        type: "text",
        question: "¿Qué metal permite enfurecer emociones?",
        answers: ["Zinc", "Latón", "Bronce", "Cobre"],
        correct: 0
    },
    {
        type: "text",
        question: "¿Qué metal oculta la alomancia?",
        answers: ["Cobre", "Bronce", "Oro", "Electrum"],
        correct: 0
    },
    {
        type: "text",
        question: "¿Qué metal detecta la alomancia?",
        answers: ["Latón", "Cobre", "Zinc", "Bronce"],
        correct: 3
    },
    {
        type: "text",
        question: "¿Cuál es el apodo de Kelsier?",
        answers: ["El Superviviente", "El Nacido de la Bruma", "El Lord", "El Legislador"],
        correct: 0
    },
    {
        type: "text",
        question: "¿Dónde fue enviado Kelsier antes de escapar?",
        answers: ["Los Pozos de Hathsin", "Luthadel", "Urteau", "Fadrex"],
        correct: 0
    },
    {
        type: "text",
        question: "¿Qué es el atium?",
        answers: ["Un metal que permite ver el futuro inmediato", "Un metal común", "Una aleación de hierro", "Un metal emocional"],
        correct: 0
    },
    // MISTBORN ERA 2
    {
        type: "text",
        question: "¿Quién es el protagonista de Mistborn Era 2?",
        answers: ["Steris", "Wayne", "Marasi", "Waxillium Ladrian"],
        correct: 3
    },
    {
        type: "text",
        question: "¿Cuál es el apodo de Waxillium?",
        answers: ["Will", "Wire", "Wane", "Wax"],
        correct: 3
    },
    {
        type: "text",
        question: "¿Qué dos metales puede quemar Wax?",
        answers: ["Acero y hierro", "Peltre y estaño", "Zinc y latón", "Oro y electrum"],
        correct: 0
    },
    {
        type: "text",
        question: "¿Qué habilidad tiene Wayne?",
        answers: ["Leer mentes", "Volar", "Ser invisible", "Crear burbujas de velocidad"],
        correct: 3
    },
    {
        type: "text",
        question: "¿Qué metal quema Wayne?",
        answers: ["Hierro", "Cadmio", "Acero", "Bendaleo"],
        correct: 3
    },
    {
        type: "text",
        question: "¿Cómo se llama la prometida de Wax?",
        answers: ["Steris", "Marasi", "Lessie", "Ranette"],
        correct: 0
    },
    {
        type: "text",
        question: "¿Quién es Armonía?",
        answers: ["Sazed", "Kelsier", "Vin", "El Lord Legislador"],
        correct: 0
    },
    {
        type: "text",
        question: "¿En qué ciudad transcurre Mistborn Era 2?",
        answers: ["Fadrex", "Luthadel", "Urteau", "Elendel"],
        correct: 3
    },
    {
        type: "text",
        question: "¿Qué metal crea burbujas de tiempo lento?",
        answers: ["Hierro", "Bendalloy", "Acero", "Cadmio"],
        correct: 3
    },
    {
        type: "text",
        question: "¿Qué metal crea burbujas de tiempo rápido?",
        answers: ["Atium", "Cadmio", "Bendaleo", "Electrum"],
        correct: 2
    },
    {
        type: "text",
        question: "¿Cómo se llama el tío de Wax?",
        answers: ["Claude", "Wayne", "Edwarn Ladrian", "Tillaume"],
        correct: 2
    },
    {
        type: "text",
        question: "¿Qué habilidad especial tiene Marasi?",
        answers: ["Quemar acero", "Quemar bendalloy", "Quemar cadmio", "Quemar hierro"],
        correct: 2
    },
    {
        type: "text",
        question: "¿Quién fue la primera esposa de Wax?",
        answers: ["Lessie", "Steris", "Marasi", "Ranette"],
        correct: 0
    },
    {
        type: "text",
        question: "¿Qué son los kandra en la Era 2?",
        answers: ["Siguen existiendo y ayudan a la humanidad", "Se extinguieron", "Se convirtieron en humanos", "Gobiernan el mundo"],
        correct: 0
    },
    {
        type: "text",
        question: "¿Qué color tienen los ojos de la nobleza en Alezkar?",
        answers: ["Azules", "Verdes", "Marrones", "Claros"],
        correct: 3
    },
    {
        type: "text",
        question: "¿Cómo se llama la ciudad donde vive Dalinar?",
        answers: ["Kholinar", "Urithiru", "Kharbranth", "Vedenar"],
        correct: 1
    },
    {
        type: "text",
        question: "¿Qué son los glifos?",
        answers: ["Símbolos escritos usados en Roshar", "Tipos de spren", "Armas antiguas", "Títulos nobiliarios"],
        correct: 0
    },
    {
        type: "text",
        question: "¿Cuál es la moneda principal en Roshar?",
        answers: ["Gemas", "Monedas de luz", "Esferas", "Fragmentos"],
        correct: 2
    },
    {
        type: "text",
        question: "¿Qué habilidad tienen los Corredores del Viento?",
        answers: ["Volar y adherencia", "Curación", "Transformación", "Invisibilidad"],
        correct: 0
    },
    {
        type: "text",
        question: "¿Cómo se llama el reino donde vuelven los heraldos al morir?",
        answers: ["Shadesmar", "Nalthis", "Braize", "El Vacío"],
        correct: 2
    },
    {
        type: "text",
        question: "¿Cuántos Heraldos existen?",
        answers: ["5", "10", "12", "7"],
        correct: 1
    },
    {
        type: "text",
        question: "¿Qué son las hojas esquirladas?",
        answers: ["Espadas mágicas poderosas", "Tipos de armor", "Cristales mágicos", "Libros antiguos"],
        correct: 0
    },
    {
        type: "text",
        question: "¿Cómo se llama el mejor amigo de Kaladin del Puente Cuatro?",
        answers: ["Rock", "Teft", "Lopen", "Todos son sus amigos"],
        correct: 3
    },
    // MÁS PREGUNTAS ARCHIVO DE LAS TORMENTAS
    {
        type: "text",
        question: "¿Cuál es el título del primer libro de El Archivo de las Tormentas?",
        answers: ["El Camino de los Reyes", "Palabras Radiantes", "Juramentada", "El Ritmo de la Guerra"],
        correct: 0
    },
    {
        type: "text",
        question: "¿Quién escribió el Diagrama?",
        answers: ["Taravangian", "Dalinar", "Jasnah", "Navani"],
        correct: 0
    },
    {
        type: "text",
        question: "¿Qué son los Parshendi?",
        answers: ["Una raza nativa de Roshar", "Spren malignos", "Caballeros antiguos", "Portadores del Vacío"],
        correct: 0
    },
    {
        type: "text",
        question: "¿Cómo se llama la orden de Jasnah Kholin?",
        answers: ["Nominadores de lo Otro", "Portadores del Polvo", "Tejedores de Luz", "Rompedores del Cielo"],
        correct: 0
    },
       {
        type: "text",
        question: "¿Cuál es el metal que usan en Roshar para la moneda?",
        answers: ["Esfera con luz de tormenta", "Oro", "Platino", "Acero"],
        correct: 0
    },
    {
        type: "text",
        question: "¿Quién mató a Gavilar Kholin?",
        answers: ["Szeth", "Moash", "Sadeas", "Amaram"],
        correct: 0
    },
    {
        type: "text",
        question: "¿Qué orden puede sanar?",
        answers: ["Ninguna", "Solo Corredores del Viento", "Solo Rompedores del Cielo", "Todas las que usan Regresión"],
        correct: 3
    },
    {
        type: "text",
        question: "¿Cómo se llama el hermano de Adolin?",
        answers: ["Kaladin", "Elhokar", "Renarin", "Teft"],
        correct: 2
    },
    {
        type: "text",
        question: "¿Qué ciudad es conocida como la Ciudad de las Campanas?",
        answers: ["Vedenar", "Kholinar", "Urithiru", "Kharbranth"],
        correct: 3
    },
    // MÁS PREGUNTAS MISTBORN
    {
        type: "text",
        question: "¿Cómo murió Kelsier?",
        answers: ["Murió traicionado por Mare", "Los Inquisidores lo capturaron", "Murió en los Pozos de Hathsin", "El Lord Legislador lo mató"],
        correct: 3
    },
    {
        type: "text",
        question: "¿Qué son las brumas?",
        answers: ["Polvo metálico", "Un tipo de spren", "Almas de los muertos", "Una manifestación de Conservación"],
        correct: 3
    },
    {
        type: "text",
        question: "¿Quién traicionó a la banda de Kelsier?",
        answers: ["Clubs", "Marsh", "Dockson", "Nadie"],
        correct: 3
    },
    {
        type: "text",
        question: "¿Qué es Ruina?",
        answers: ["Una ciudad", "Un Inquisidor", "Un noble", "Una esquirla"],
        correct: 3
    },
    {
        type: "text",
        question: "¿Qué es Preservation?",
        answers: ["Un kandra", "Un metal", "Una ciudad", "Una esquirla"],
        correct: 3
    },
    {
        type: "text",
        question: "¿Quién se convierte en el Héroe de las Eras?",
        answers: ["Elend", "Vin", "Kelsier", "Sazed"],
        correct: 3
    },
    {
        type: "text",
        question: "¿Qué ciudad es la capital del Imperio Final?",
        answers: ["Elendel", "Urteau", "Fadrex", "Luthadel"],
        correct: 3
    },
    {
        type: "text",
        question: "¿Qué es un koloss?",
        answers: ["Un alomante", "Un noble", "Un tipo de kandra", "Una criatura creada con hemalurgia"],
        correct: 3
    },
    {
        type: "text",
        question: "¿Quién es el spren de Lift?",
        answers: ["Marfil", "Syl", "Patrón", "Wyndle"],
        correct: 3
    },
    {
        type: "text",
        question: "¿Qué poder tiene Lift además de ser Radiante?",
        answers: ["Controlar el tiempo", "Volar sin luz de tormenta", "Leer mentes", "Convertir comida en Investidura"],
        correct: 3
    },
    {
        type: "text",
        question: "¿Qué heraldo esta relacionado con los Corredores del Viento?",
        answers: ["Taln", "Ash", "Nale", "Jezrien"],
        correct: 3
    },
    {
        type: "text",
        question: "¿Quien fue el primer portador de Odium que aparece?",
        answers: ["Jezrien", "Taravangian", "Rayse", "Tanavast"],
        correct: 2
    },
    {
        type: "text",
        question: "¿Como se llama la espada de Vasher en El Aliento de los Dioses?",
        answers: ["Portadora de Sombras", "Sangre Nocturna", "Desgarradora", "Sombra Nocturna"],
        correct: 1
    },
    {
        type: "text",
        question: "¿Cual fue el cuarto juramento de Szeth?",
        answers: ["No lo hizo", "Juro cumplir la voluntad de Dalinar Kholin.", "Purgaré a los shin de sus falsos líderes, siempre que Dalinar Kholin me lo permita.", "Yo soy la ley"],
        correct: 0
    },
     {
        type: "text",
        question: "¿Quien fue el traidor de la expedición de Shallan en Shadesmar?",
        answers: ["Mraize", "Mayalaran", "Adolin", "Patrón"],
        correct: 3
    },   
     
];

// Pool completo de preguntas (solo texto, SIN imágenes)
const questionsPool = [...textQuestions];

// Exportar para uso en otros archivos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { questionsPool, textQuestions, imageQuestions };
}
