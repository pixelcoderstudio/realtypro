/**
 * Image registry for RealtyPro.
 * Generated photography is bundled through Vite (inlined into the build).
 * Stock photography is used only for additional variety and every consumer
 * renders a designed fallback surface if a remote image fails to load.
 */
import hero from "./hero.jpg";
import villa from "./villa.jpg";
import penthouse from "./penthouse.jpg";
import apartment from "./apartment.jpg";
import townhouse from "./townhouse.jpg";
import living from "./living.jpg";
import kitchen from "./kitchen.jpg";
import cityDubai from "./city-dubai.jpg";
import cityLondon from "./city-london.jpg";
import model from "./model.jpg";

export const PHOTOS = {
  hero,
  villa,
  penthouse,
  apartment,
  townhouse,
  living,
  kitchen,
  cityDubai,
  cityLondon,
  model,
};

/* Stock photography (Pexels — free stock licence) */
export const STOCK_ARCH = [
  "https://images.pexels.com/photos/15422346/pexels-photo-15422346.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  "https://images.pexels.com/photos/8134821/pexels-photo-8134821.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  "https://images.pexels.com/photos/12359215/pexels-photo-12359215.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  "https://images.pexels.com/photos/30580640/pexels-photo-30580640.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  "https://images.pexels.com/photos/1974596/pexels-photo-1974596.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  "https://images.pexels.com/photos/29334668/pexels-photo-29334668.png?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  "https://images.pexels.com/photos/7031604/pexels-photo-7031604.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  "https://images.pexels.com/photos/7031406/pexels-photo-7031406.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  "https://images.pexels.com/photos/16631149/pexels-photo-16631149.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
];

export const STOCK_CITY = [
  "https://images.pexels.com/photos/14840760/pexels-photo-14840760.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  "https://images.pexels.com/photos/15629500/pexels-photo-15629500.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  "https://images.pexels.com/photos/29123790/pexels-photo-29123790.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  "https://images.pexels.com/photos/28279109/pexels-photo-28279109.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  "https://images.pexels.com/photos/30147234/pexels-photo-30147234.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  "https://images.pexels.com/photos/33133727/pexels-photo-33133727.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  "https://images.pexels.com/photos/18441167/pexels-photo-18441167.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  "https://images.pexels.com/photos/31205346/pexels-photo-31205346.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
];

export const EXTERIORS = [villa, apartment, townhouse, hero, ...STOCK_ARCH];
export const INTERIORS = [living, kitchen, penthouse];
export const CITYSCAPES = [cityDubai, cityLondon, ...STOCK_CITY];

/** Deterministic gallery for a listing: cover + interior + city + exterior. */
export function galleryFor(index, cover) {
  const set = [
    cover,
    INTERIORS[index % INTERIORS.length],
    INTERIORS[(index + 1) % INTERIORS.length],
    CITYSCAPES[index % CITYSCAPES.length],
    EXTERIORS[(index + 4) % EXTERIORS.length],
  ];
  return set.filter((src, i, arr) => src && arr.indexOf(src) === i);
}

export { hero, villa, penthouse, apartment, townhouse, living, kitchen, cityDubai, cityLondon, model };
