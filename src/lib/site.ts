// En Vercel, VERCEL_PROJECT_PRODUCTION_URL trae el dominio de producción (sin https://).
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const CONTACT_EMAIL = "info@acudimosadultos.com";

/** Ciudades donde se atiende. Al agregar una, se actualizan todas las páginas; los títulos usan la primera. */
export const CITIES = ["Medellín"];
export const COVERAGE = new Intl.ListFormat("es").format(CITIES);

/** "Curaciones" -> "Curaciones a domicilio en Medellín", sin repetir "en casa a domicilio". */
export function localTitle(title: string) {
  return `${title}${/casa|domicilio/i.test(title) ? "" : " a domicilio"} en ${CITIES[0]}`;
}
