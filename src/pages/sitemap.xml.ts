import type { APIRoute } from 'astro';
import { APARATOS } from '../data/aparatos';
import { BATERIAS } from '../data/bateria-virtual';

const pages = ['/', '/precio-luz-manana', '/comparador-tarifas-luz', '/compania-luz-mas-barata', '/dar-de-alta-la-luz', '/cambio-titular-luz', '/consumo', ...APARATOS.map((a) => `/consumo/${a.slug}`), '/companias/iberdrola', '/companias/octopus-energy', '/companias/gana-energia', '/companias/holaluz', '/precio-luz-hoy-endesa', '/precio-luz-hoy-iberdrola', '/precio-luz-hoy-naturgy', '/bono-social-luz', '/que-potencia-contratar', '/tarifa-luz-coche-electrico', '/bateria-virtual', ...BATERIAS.map((b) => `/bateria-virtual/${b.slug}`), '/como-ganamos-dinero', '/aviso-legal', '/privacidad', '/cookies'];

export const GET: APIRoute = ({ site }) => {
  // Fecha del despliegue: cada publicación cambia precios, rankings o textos.
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = pages.map((p) => `<url><loc>${new URL(p, site).href}</loc><lastmod>${lastmod}</lastmod></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, {
    headers: { 'Content-Type': 'application/xml' },
  });
};
