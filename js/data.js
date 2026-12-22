// ─────────────────────────────────────────────────────────────
//  VOTANTES: email = <id>@gala2026.com · contraseña = <id>2026
// ─────────────────────────────────────────────────────────────
window.GALA_VOTANTES = [
  { id: "matias",   nombre: "Matías" },
  { id: "pancho",   nombre: "Pancho" },
  { id: "diego",    nombre: "Diego" },
  { id: "omar",     nombre: "Omar" },
  { id: "javi",     nombre: "Javi" },
  { id: "erick",    nombre: "Erick" },
  { id: "gotigoti", nombre: "Goti Goti" },
  { id: "joako",    nombre: "Joako" },
  { id: "pato",     nombre: "Pato" },
  { id: "dikson",   nombre: "Dikson" },
  { id: "lalo",     nombre: "Lalo" },
  { id: "shagy",    nombre: "Shagy" },
].map((v) => ({ ...v, email: `${v.id}@gala2026.com`, password: `${v.id}2026` }));


// ─────────────────────────────────────────────────────────────
//  CATEGORÍAS
//  - id: solo minúsculas, números y "_" (no cambiarlo después de que voten)
//  - nominados: todos los amigos; también puedes votar por ti mismo
//  - la última del array es la gran final (Balón de Oro)
// ─────────────────────────────────────────────────────────────
const cat = (id, icono, titulo, subtitulo, extra = {}) => ({
  id, icono, titulo, subtitulo,
  candidatos: window.GALA_VOTANTES.map((v) => v.nombre),
  ...extra,
});

window.GALA_CATEGORIAS = [
  cat("muralla",        "🧱", "La Muralla",            "Por ahí no pasa nadie. Ni la pelota, ni el rival, ni el aire."),
  cat("se_la_echa",     "😎", "El que más se la echa", "Mete un gol en la pichanga y lo grita como final del Mundial."),
  cat("mago",           "🪄", "El Mago",               "La pide, la esconde y la hace bailar. El dueño del mediocampo."),
  cat("se_la_come",     "🍽️", "El que se la come",     "Cuando le llega la pelota, el resto del equipo deja de existir."),
  cat("killer",         "🎯", "El Killer",             "Huele el gol. Le queda una y no perdona."),
  cat("actor",          "🎭", "Óscar al Mejor Actor",  "Lo rozan y se retuerce como si le hubieran disparado. Merece la estatuilla."),
  cat("arquitecto",     "📐", "El Arquitecto",         "Ve pases que nadie más ve. Las asistencias tienen su firma."),
  cat("pata_de_palo",   "🪵", "Pata de Palo",          "Le pega como puede… y la pelota va a donde ella quiere."),
  cat("pulmon",         "🫁", "El Pulmón",             "Corre los 90 minutos, los descuentos y vuelve a buscar las pelotas."),
  cat("fantasma",       "👻", "El Fantasma",           "¿Estaba jugando? Nadie lo vio en todo el partido."),
  cat("tanque",         "🛡️", "El Tanque",             "Gana todos los choques. Chocar con él es chocar con una pared."),
  cat("dt_frustrado",   "📋", "El DT Frustrado",       "Le da instrucciones a todo el equipo… menos a sí mismo."),
  cat("canonazo",       "💥", "Cañonazo",              "El mejor pegador de lejos. Cuando patea, el arquero reza."),
  cat("puntual",        "⏰", "El Puntual",            "Siempre llega a la hora… a la hora de que el partido ya terminó."),
  cat("sombrerito",     "🎩", "El Sombrerito",         "Túneles, rabonas y taquitos. Juega para la tribuna."),
  cat("pecho_frio",     "🥶", "El Pecho Frío",         "Brilla en los amistosos y desaparece en los partidos que importan."),
  cat("mano_de_piedra", "🪨", "Mano de Piedra",        "Pierde y se enoja, discute, patea la pelota lejos y se va sin despedirse."),
  cat("balon_de_oro",   "🏆", "Balón de Oro",          "El mejor de todos. El rey de la cancha.", { final: true }),
];
