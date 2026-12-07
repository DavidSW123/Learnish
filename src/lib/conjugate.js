// Verb forms for the six persons in the tenses a newcomer needs first.
// pres: presente · pret: pretérito indefinido · impf: imperfecto · fut: futuro
// cond: condicional · perf: pretérito perfecto (he hablado)

export const PERSONS = ['yo', 'tú', 'él / ella / usted', 'nosotros', 'vosotros', 'ellos / ellas / ustedes'];
export const TENSES = ['pres', 'pret', 'impf', 'perf', 'fut', 'cond'];

const split = (s) => s.split(' ');

const PRESENT = {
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

const PRETERITE = {
  ser: 'fui fuiste fue fuimos fuisteis fueron',
  ir: 'fui fuiste fue fuimos fuisteis fueron',
  estar: 'estuve estuviste estuvo estuvimos estuvisteis estuvieron',
  tener: 'tuve tuviste tuvo tuvimos tuvisteis tuvieron',
  hacer: 'hice hiciste hizo hicimos hicisteis hicieron',
  poder: 'pude pudiste pudo pudimos pudisteis pudieron',
  querer: 'quise quisiste quiso quisimos quisisteis quisieron',
  venir: 'vine viniste vino vinimos vinisteis vinieron',
  decir: 'dije dijiste dijo dijimos dijisteis dijeron',
  saber: 'supe supiste supo supimos supisteis supieron',
  ver: 'vi viste vio vimos visteis vieron',
  dar: 'di diste dio dimos disteis dieron',
  poner: 'puse pusiste puso pusimos pusisteis pusieron',
  dormir: 'dormí dormiste durmió dormimos dormisteis durmieron',
  leer: 'leí leíste leyó leímos leísteis leyeron',
  creer: 'creí creíste creyó creímos creísteis creyeron',
};
// Spelling changes in the yo form only: c→qu, g→gu, z→c before é.
const PRET_YO = { buscar: 'busqué', llegar: 'llegué', pagar: 'pagué', empezar: 'empecé' };

const IMPERFECT = {
  ser: 'era eras era éramos erais eran',
  ir: 'iba ibas iba íbamos ibais iban',
  ver: 'veía veías veía veíamos veíais veían',
};

const FUTURE_STEM = { tener: 'tendr', poder: 'podr', querer: 'querr', venir: 'vendr', decir: 'dir', saber: 'sabr', poner: 'pondr', salir: 'saldr', hacer: 'har' };
const PARTICIPLE = { hacer: 'hecho', decir: 'dicho', ver: 'visto', poner: 'puesto', volver: 'vuelto', escribir: 'escrito', abrir: 'abierto', leer: 'leído', creer: 'creído' };

const ENDINGS = {
  pres: { ar: 'o as a amos áis an', er: 'o es e emos éis en', ir: 'o es e imos ís en' },
  pret: { ar: 'é aste ó amos asteis aron', er: 'í iste ió imos isteis ieron', ir: 'í iste ió imos isteis ieron' },
  impf: { ar: 'aba abas aba ábamos abais aban', er: 'ía ías ía íamos íais ían', ir: 'ía ías ía íamos íais ían' },
};
const FUT = split('é ás á emos éis án');
const COND = split('ía ías ía íamos íais ían');
const HABER = split('he has ha hemos habéis han');

export function participle(inf) {
  if (PARTICIPLE[inf]) return PARTICIPLE[inf];
  return inf.slice(0, -2) + (inf.endsWith('ar') ? 'ado' : 'ido');
}

export function conjugate(inf, tense = 'pres') {
  const group = inf.slice(-2);
  const stem = inf.slice(0, -2);
  if (!['ar', 'er', 'ir'].includes(group)) throw new Error(`Not a Spanish infinitive: ${inf}`);
  if (tense === 'pres') return PRESENT[inf] ? split(PRESENT[inf]) : split(ENDINGS.pres[group]).map((e) => stem + e);
  if (tense === 'pret') {
    if (PRETERITE[inf]) return split(PRETERITE[inf]);
    const forms = split(ENDINGS.pret[group]).map((e) => stem + e);
    if (PRET_YO[inf]) forms[0] = PRET_YO[inf];
    return forms;
  }
  if (tense === 'impf') return IMPERFECT[inf] ? split(IMPERFECT[inf]) : split(ENDINGS.impf[group]).map((e) => stem + e);
  if (tense === 'fut') return FUT.map((e) => (FUTURE_STEM[inf] || inf) + e);
  if (tense === 'cond') return COND.map((e) => (FUTURE_STEM[inf] || inf) + e);
  if (tense === 'perf') return HABER.map((h) => `${h} ${participle(inf)}`);
  throw new Error(`Unknown tense: ${tense}`);
}

export const IRREGULAR = PRESENT;
export const REGULAR = [
  'hablar', 'trabajar', 'necesitar', 'comprar', 'buscar', 'llamar', 'esperar', 'tomar', 'llegar',
  'pagar', 'preguntar', 'ayudar', 'usar', 'terminar', 'comer', 'beber', 'aprender', 'leer', 'creer',
  'vivir', 'escribir', 'abrir',
];
export const DRILL_VERBS = [...Object.keys(PRESENT), ...REGULAR];
