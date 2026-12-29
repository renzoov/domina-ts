import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Opciones de tsconfig distintas de las habituales */
const opcionesTs = z.record(z.string(), z.boolean()).optional();
const comun = { id: z.string(), enunciado: z.string(), bien: z.string(), mal: z.string() };
/** Se enseñan de una en una, después de cada intento */
const pistas = z.array(z.string()).min(2);
/** Lo que no vale para «Haz que compile», salvo que el ejercicio diga otra cosa */
const VETO = String.raw`\bany\b|\bas\b(?!\s+const)|@ts-(ignore|expect-error|nocheck)|[\w)\]]!(?!=)`;
// Todo lo que se puede comprobar se comprueba con el compilador al construir la web (src/util/ejercicios.ts)
export const ejercicio = z.discriminatedUnion('tipo', [
  z.object({ tipo: z.literal('opciones'), ...comun, codigo: z.string().optional(), /** Un tsconfig, un package.json o una salida: se enseña sin comprobar */ texto: z.string().optional(), /** Códigos de error que da el ejemplo */ espera: z.array(z.number()).default([]), opcionesTs, opciones: z.array(z.string()).min(2), correcta: z.number() }),
  /** Se pregunta el tipo de una variable en un punto. La respuesta la da el compilador. */
  z.object({ tipo: z.literal('compilador'), ...comun, codigo: z.string(), preguntas: z.array(z.object({ nombre: z.string(), /** Qué aparición del nombre, contando desde 1 */ vez: z.number(), opciones: z.array(z.string()).min(3) })).min(2) }),
  z.object({ tipo: z.literal('compila'), ...comun, pistas, inicio: z.string(), solucion: z.string(), /** Código que se añade para probar, y lo que debe escribir */ prueba: z.string(), salida: z.string(), veto: z.string().default(VETO) }),
  /** Se escribe un tipo; las pruebas comprueban tipos. */
  z.object({ tipo: z.literal('tipos'), ...comun, pistas, inicio: z.string(), solucion: z.string(), pruebas: z.array(z.object({ si: z.string(), da: z.string() })).min(2), veto: z.string().default(String.raw`\bany\b|@ts-`) }),
  /** Se escriben en el orden correcto; la página los desordena */
  z.object({ tipo: z.literal('ordena'), ...comun, pasos: z.array(z.string()).min(3) }),
  /** Compila, pero falla al ejecutar. Se señala la línea culpable. */
  z.object({ tipo: z.literal('detective'), ...comun, codigo: z.string(), linea: z.number(), salida: z.string(), opcionesTs }),
]);
export type Ejercicio = z.infer<typeof ejercicio>;

const lecciones = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/lecciones' }),
  schema: z.object({
    minutos: z.number(),
    /** La pregunta que abre la lección */
    pregunta: z.string(),
    resumen: z.string(),
    /** Título corto para la cabecera, si el del temario es largo */
    cabecera: z.string().optional(),
    ejercicios: z.array(ejercicio).min(3).max(10).refine((e) => new Set(e.map((x) => x.id)).size === e.length, 'Dos ejercicios con el mismo id'),
  }),
});

/** Guía de un proyecto: pasos que van sumando un solo programa. Se resuelve al construir la web (src/util/guias.ts) */
const guia = z.object({
  minutos: z.number(),
  /** Lo que abre la página */
  pregunta: z.string(),
  pasos: z.array(z.object({
    id: z.string(), titulo: z.string(), explica: z.array(z.string()).min(1), haz: z.array(z.string()).min(1),
    /** Lecciones para repasar, por «seccion/tema» */ repasa: z.array(z.string()).default([]),
    pistas, inicio: z.string(), solucion: z.string(), veto: z.string().default(VETO),
    pruebas: z.array(z.object({ dice: z.string(), codigo: z.string(), falla: z.number().optional(), sale: z.string().optional() })).min(2),
    bien: z.string(),
  })).min(3),
  /** JavaScript que enseña el programa en pantalla. Mira con `typeof` qué hay ya escrito */
  vista: z.string(),
  /** Se añade al archivo que se descarga al terminar, para que al ejecutarlo se vea algo */
  uso: z.string(),
  /** Para seguir por su cuenta */ ideas: z.array(z.string()).min(2),
});
export type Guia = z.infer<typeof guia>;
const proyectos = defineCollection({ loader: glob({ pattern: '*.yaml', base: './src/content/proyectos' }), schema: guia });

/** Guía de un proyecto que se hace en la computadora. Su código y sus comprobaciones están en proyectos/<slug>; las ejecuta «npm run proyectos» */
const descargables = defineCollection({ loader: glob({ pattern: '*.yaml', base: './src/content/descargables' }), schema: z.object({
  minutos: z.number(), pregunta: z.string(),
  /** Orden para ver el programa funcionando nada más instalarlo */ probar: z.string(),
  pasos: z.array(z.object({ id: z.string(), titulo: z.string(), explica: z.array(z.string()).min(1), haz: z.array(z.string()).min(1), repasa: z.array(z.string()).default([]), pistas, bien: z.string() })).min(3),
  ideas: z.array(z.string()).min(2),
}) });
export const collections = { lecciones, proyectos, descargables };
