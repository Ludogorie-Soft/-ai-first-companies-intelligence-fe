/**
 * Mirrors the API's canonical 28-oblast list.
 * The API remains the authority and rejects anything else.
 */

export const NATIONWIDE_LOCATION = 'all' as const;

export interface OblastOption {
  id: string;
  labelBg: string;
  labelEn: string;
  location: string;
}

export const BULGARIAN_OBLASTS: readonly OblastOption[] = [
  { id: 'благоевград',    labelBg: 'Благоевград',         labelEn: 'Blagoevgrad',          location: 'област Благоевград' },
  { id: 'бургас',         labelBg: 'Бургас',              labelEn: 'Burgas',               location: 'област Бургас' },
  { id: 'варна',          labelBg: 'Варна',               labelEn: 'Varna',                location: 'област Варна' },
  { id: 'велико търново', labelBg: 'Велико Търново',      labelEn: 'Veliko Tarnovo',       location: 'област Велико Търново' },
  { id: 'видин',          labelBg: 'Видин',               labelEn: 'Vidin',                location: 'област Видин' },
  { id: 'враца',          labelBg: 'Враца',               labelEn: 'Vratsa',               location: 'област Враца' },
  { id: 'габрово',        labelBg: 'Габрово',             labelEn: 'Gabrovo',              location: 'област Габрово' },
  { id: 'добрич',         labelBg: 'Добрич',              labelEn: 'Dobrich',              location: 'област Добрич' },
  { id: 'кърджали',       labelBg: 'Кърджали',            labelEn: 'Kardzhali',            location: 'област Кърджали' },
  { id: 'кюстендил',      labelBg: 'Кюстендил',           labelEn: 'Kyustendil',           location: 'област Кюстендил' },
  { id: 'ловеч',          labelBg: 'Ловеч',               labelEn: 'Lovech',               location: 'област Ловеч' },
  { id: 'монтана',        labelBg: 'Монтана',             labelEn: 'Montana',              location: 'област Монтана' },
  { id: 'пазарджик',      labelBg: 'Пазарджик',           labelEn: 'Pazardzhik',           location: 'област Пазарджик' },
  { id: 'перник',         labelBg: 'Перник',              labelEn: 'Pernik',               location: 'област Перник' },
  { id: 'плевен',         labelBg: 'Плевен',              labelEn: 'Pleven',               location: 'област Плевен' },
  { id: 'пловдив',        labelBg: 'Пловдив',             labelEn: 'Plovdiv',              location: 'област Пловдив' },
  { id: 'разград',        labelBg: 'Разград',             labelEn: 'Razgrad',              location: 'област Разград' },
  { id: 'русе',           labelBg: 'Русе',                labelEn: 'Ruse',                 location: 'област Русе' },
  { id: 'силистра',       labelBg: 'Силистра',            labelEn: 'Silistra',             location: 'област Силистра' },
  { id: 'сливен',         labelBg: 'Сливен',              labelEn: 'Sliven',               location: 'област Сливен' },
  { id: 'смолян',         labelBg: 'Смолян',              labelEn: 'Smolyan',              location: 'област Смолян' },
  { id: 'софия',          labelBg: 'София (столица)',     labelEn: 'Sofia (capital)',      location: 'София-град' },
  { id: 'софия област',   labelBg: 'София (област)',      labelEn: 'Sofia (province)',     location: 'Софийска област' },
  { id: 'стара загора',   labelBg: 'Стара Загора',        labelEn: 'Stara Zagora',         location: 'област Стара Загора' },
  { id: 'търговище',      labelBg: 'Търговище',           labelEn: 'Targovishte',          location: 'област Търговище' },
  { id: 'хасково',        labelBg: 'Хасково',             labelEn: 'Haskovo',              location: 'област Хасково' },
  { id: 'шумен',          labelBg: 'Шумен',               labelEn: 'Shumen',               location: 'област Шумен' },
  { id: 'ямбол',          labelBg: 'Ямбол',               labelEn: 'Yambol',               location: 'област Ямбол' },
] as const;

/** Caps for a single oblast search. */
export const OBLAST_MAX_RESULTS = [10, 20, 30, 50] as const;
/** Caps for a nationwide (Цяла България) search — country-wide total. */
export const NATIONWIDE_MAX_RESULTS = [50, 100, 200, 300, 500] as const;

export function maxResultsOptionsFor(nationwide: boolean): readonly number[] {
  return nationwide ? NATIONWIDE_MAX_RESULTS : OBLAST_MAX_RESULTS;
}

export function defaultMaxResultsFor(nationwide: boolean): number {
  return nationwide ? 50 : 20;
}

export function oblastLabel(oblast: OblastOption, lang: 'bg' | 'en'): string {
  return lang === 'en' ? oblast.labelEn : oblast.labelBg;
}
