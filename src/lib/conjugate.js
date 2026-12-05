// Present tense (presente de indicativo).

export const PERSONS = ['yo', 'tú', 'él / ella / usted', 'nosotros', 'vosotros', 'ellos / ellas / ustedes'];

const ENDINGS = {
  ar: ['o', 'as', 'a', 'amos', 'áis', 'an'],
  er: ['o', 'es', 'e', 'emos', 'éis', 'en'],
  ir: ['o', 'es', 'e', 'imos', 'ís', 'en'],
};

export const IRREGULAR = {
  ser: 'soy eres es somos sois son',
  estar: 'estoy estás está estamos estáis están',
  tener: 'tengo tienes tiene tenemos tenéis tienen',
  ir: 'voy vas va vamos vais van',
  hacer: 'hago haces hace hacemos hacéis hacen',
  poder: 'puedo puedes puede podemos podéis pueden',
  querer: 'quiero quieres quiere queremos queréis quieren',
  venir: 'vengo vienes viene venimos venís vienen',
  decir: 'digo dices dice decimos decís dicen',
  saber: 'sé sabes sabe sabemos sabéis saben',
  ver: 'veo ves ve vemos veis ven',
  dar: 'doy das da damos dais dan',
  salir: 'salgo sales sale salimos salís salen',
  poner: 'pongo pones pone ponemos ponéis ponen',
  pensar: 'pienso piensas piensa pensamos pensáis piensan',
  volver: 'vuelvo vuelves vuelve volvemos volvéis vuelven',
  dormir: 'duermo duermes duerme dormimos dormís duermen',
  entender: 'entiendo entiendes entiende entendemos entendéis entienden',
  empezar: 'empiezo empiezas empieza empezamos empezáis empiezan',
  cerrar: 'cierro cierras cierra cerramos cerráis cierran',
  conocer: 'conozco conoces conoce conocemos conocéis conocen',
};

export const REGULAR = [
  'hablar', 'trabajar', 'necesitar', 'comprar', 'buscar', 'llamar', 'esperar', 'tomar', 'llegar',
  'pagar', 'preguntar', 'ayudar', 'usar', 'terminar', 'comer', 'beber', 'aprender', 'leer', 'creer',
  'vivir', 'escribir', 'abrir',
];

export function conjugate(inf) {
  if (IRREGULAR[inf]) return IRREGULAR[inf].split(' ');
  const stem = inf.slice(0, -2);
  const end = ENDINGS[inf.slice(-2)];
  if (!end) throw new Error(`Not a Spanish infinitive: ${inf}`);
  return end.map((e) => stem + e);
}

export const DRILL_VERBS = [...Object.keys(IRREGULAR), ...REGULAR];
