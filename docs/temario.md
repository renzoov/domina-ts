# domina-ts: temario

Aprobado el 2026-12-18. **3 rutas, 25 secciones y 188 lecciones**, más un Reto por sección. Entre corchetes, la versión de TypeScript que trajo la novedad. Las decisiones están en [`decisiones.md`](decisiones.md).

## Ruta 1 · El lenguaje

**0. De 2012 a TypeScript 7** (6 lecciones)
1. Por qué nació
2. Los rivales: CoffeeScript, Flow y Dart
3. De 1.0 a 4.x: las versiones que cambiaron todo
4. La etapa 5
5. 6 y 7: el cambio de motor
6. Tipos en JavaScript: la propuesta de TC39

*Gráfico:* Línea de tiempo interactiva.

**1. Antes de empezar** (7 lecciones)
1. Qué es TypeScript y qué no es
2. ¿Estoy listo? El JavaScript que necesitas
3. Tu primer archivo `.ts`
4. Qué pasa con los tipos al ejecutar
5. Cómo leer un error del compilador
6. El editor como compañero: ver tipos, renombrar, arreglos rápidos
7. ¿Vienes de C# o Java? Por qué los tipos no funcionan igual

*Gráfico:* El mismo error: en JavaScript aparece al ejecutar; en TypeScript, al escribir.

**2. Tipos de todos los días** (7 lecciones)
1. Anotar o dejar que infiera
2. Los primitivos y sus trampas (`String` no es `string`)
3. Arrays y `readonly`
4. Tuplas, con nombres y elementos opcionales
5. Tipos literales: `let` frente a `const`
6. `as const`
7. Alias de tipos

*Gráfico:* Caja con etiqueta: qué valores deja entrar cada tipo.

**3. Objetos** (8 lecciones)
1. Describir un objeto
2. Opcional no es lo mismo que `undefined` (`exactOptionalPropertyTypes`)
3. `readonly` y sus límites
4. `interface` y `type`: diferencias y cuál usar
5. Extender e intersecar
6. Propiedades de más: por qué a veces avisa y a veces no
7. Claves dinámicas: índices, `Record` y `noUncheckedIndexedAccess`
8. `{}`, `object` y `Object`

*Gráfico:* Dos objetos superpuestos: qué propiedades encajan y cuáles sobran.

**4. Funciones** (8 lecciones)
1. Parámetros opcionales, por defecto y rest
2. El retorno: cuándo anotarlo
3. `void`, `undefined` y `never`
4. Tipar la función entera
5. Callbacks y tipado por contexto
6. Sobrecargas y cuándo evitarlas
7. El tipo de `this`
8. Desestructurar parámetros con tipos

*Gráfico:* Datos que entran y salen por una tubería tipada.

**5. Uniones y estrechamiento** (9 lecciones)
1. Uniones: uno u otro
2. `null`, `undefined` y `strictNullChecks`
3. Estrechar con `typeof`, `in`, `instanceof` e igualdad
4. La trampa de la veracidad (`0` y `""`)
5. Uniones discriminadas
6. Exhaustividad con `never`
7. Guardas propias y guardas inferidas [5.5]
8. Funciones de aserción (`asserts`)
9. Estrechamiento en closures y `switch (true)` [5.3 y 5.4]

*Gráfico:* El tipo se va achicando en cada rama del código (animación central del curso).

**6. Los tipos especiales** (7 lecciones)
1. `any`: el que apaga todo
2. `unknown`: el seguro
3. `never`: el imposible
4. Aserciones `as` y `!`: prometer sin pruebas
5. `satisfies`: comprobar sin perder detalle
6. `@ts-expect-error` y `@ts-ignore`
7. Errores en `catch`

*Gráfico:* Mapa de tipos, de `unknown` arriba a `never` abajo.

**7. Pensar en conjuntos** (7 lecciones)
1. Un tipo es un conjunto de valores
2. Tipado estructural
3. Qué cabe en qué: la asignabilidad
4. Ensanchamiento y tipos que evolucionan
5. El mundo de los tipos y el mundo de los valores
6. Varianza, con `in` y `out`
7. Dónde TypeScript no es seguro, y por qué

*Gráfico:* Diagramas de conjuntos que se mueven al unir e intersecar.

**8. Clases** (10 lecciones)
1. Propiedades e inicialización estricta
2. `private` de TypeScript frente a `#` de JavaScript
3. Parámetros que son propiedades, y por qué hoy se evitan
4. `implements` y `extends`
5. Clases abstractas
6. `override`, accesores y `static`
7. Las clases también son estructurales
8. `this` como tipo y mixins
9. Decoradores estándar [5.0]
10. Decoradores antiguos: los que verás en Angular y NestJS

*Gráfico:* Anatomía de una clase: qué sobrevive al compilar y qué se borra.

**9. Lo que TypeScript agrega a JavaScript** (6 lecciones)
1. `enum` numérico y de texto
2. `const enum` y sus problemas
3. Objetos `as const` como alternativa
4. `namespace`: leerlo en código antiguo
5. Sintaxis borrable y `erasableSyntaxOnly` [5.8]
6. `using` y la gestión de recursos [5.2]

*Gráfico:* Lado a lado: el `.ts` y el JavaScript que genera.

**10. Genéricos** (8 lecciones)
1. Por qué existen
2. Funciones genéricas e inferencia
3. Restricciones con `extends`
4. Interfaces, tipos y clases genéricas
5. Valores por defecto
6. Relacionar parámetros con `keyof`
7. Parámetros `const` [5.0] y `NoInfer` [5.4]
8. Cuándo un genérico sobra

*Gráfico:* El hueco `T` que se llena al llamar a la función.

**11. Tipos a partir de tipos** (8 lecciones)
1. `typeof`: del valor al tipo
2. `keyof`
3. Acceso indexado
4. `Partial`, `Required`, `Readonly`, `Pick` y `Omit`
5. `Record`, `Exclude`, `Extract` y `NonNullable`
6. `ReturnType`, `Parameters` y `Awaited`
7. Una sola fuente de verdad
8. Recorrer objetos: por qué `Object.keys` da `string[]`

*Gráfico:* Un tipo entra en una máquina y sale transformado.

**12. Programar con tipos** (11 lecciones)
1. Tipos mapeados
2. Cambiar modificadores y renombrar claves
3. Tipos condicionales
4. La distribución sobre uniones, y lo que cambió en 7.1
5. `infer`
6. Plantillas de literales
7. Tuplas variádicas
8. Tipos recursivos y sus límites
9. Probar tus tipos
10. Cuándo parar: tipos que nadie entiende
11. Leer tipos y errores largos

*Gráfico:* Un tipo condicional resuelto paso a paso, como una función.

**13. Diseñar con tipos** (9 lecciones)
1. Que los estados imposibles no se puedan escribir
2. Empujar los `null` a los bordes
3. Uniones en lugar de muchos opcionales
4. Una cosa o la otra: «o exclusivo»
5. Tipos con marca (*branded*)
6. Errores como valores: `Result`
7. Aceptar mucho, devolver algo preciso
8. Constructores que guían con tipos
9. Nombrar y documentar: TSDoc

*Gráfico:* Estados posibles e imposibles de una pantalla de carga.

## Ruta 2 · TypeScript en el día a día

**14. `tsconfig` a fondo** (9 lecciones)
1. Qué es y cómo se lee
2. Qué archivos entran: `include`, `files` y `types`
3. `strict`, pieza por pieza
4. Más allá de `strict`
5. `target` y `lib`
6. Emitir o solo comprobar
7. `extends`, `${configDir}` y bases compartidas
8. Referencias entre proyectos
9. Recetas: app web, Node, librería, *monorepo*

*Gráfico:* Panel de interruptores: se activa una opción y cambian los errores.

**15. Módulos** (9 lecciones)
1. Módulo o script
2. `module` y `moduleResolution`: cuál elegir
3. `import type` y `verbatimModuleSyntax`
4. ESM y CommonJS juntos
5. Extensiones en los imports
6. Alias sin `baseUrl`: `paths` e imports con `#`
7. `exports` en `package.json`
8. Importar JSON, CSS y texto: atributos de importación [5.3 y 7.1]
9. `import defer` [5.9] e `import source` [7.1]

*Gráfico:* El camino que sigue un `import` hasta encontrar su archivo.

**16. Archivos `.d.ts`** (7 lecciones)
1. Qué son y cómo leerlos
2. `@types` y DefinitelyTyped
3. `declare` y los globales
4. Escribir tipos para una librería sin tipos
5. Aumentar un módulo
6. Fusión de declaraciones
7. Generar los tuyos e `isolatedDeclarations` [5.5]

*Gráfico:* El `.js` y su `.d.ts` como plano y edificio.

**17. Datos de afuera** (6 lecciones)
1. El tipo que miente: `fetch` y `JSON.parse`
2. Escribe tu propio validador
3. Inferir el tipo desde el esquema
4. Zod, y sus alternativas
5. Formularios y variables de entorno
6. Tipos generados: OpenAPI y bases de datos

*Gráfico:* Una frontera: los datos pasan por un control antes de entrar.

**18. Tipar el entorno** (9 lecciones)
1. El DOM: buscar elementos sin mentir
2. Eventos
3. Promesas y `async`
4. Iteradores y generadores
5. Node.js
6. Colecciones modernas: `Map`, `Set`, `groupBy` y `Temporal`
7. JSX y React
8. Vue, Svelte y Astro
9. Angular y NestJS

*Gráfico:* Árbol de clases del DOM: de `EventTarget` a `HTMLInputElement`.

**19. Herramientas** (8 lecciones)
1. Comprobar y ejecutar son cosas distintas
2. `.ts` directo en Node, Deno y Bun
3. Vite, esbuild y los que solo borran tipos
4. typescript-eslint y Biome
5. Probar con Vitest
6. Depurar con *source maps*
7. TypeScript en la integración continua
8. Revisar código escrito con IA: `any`, `as` y tipos que mienten

*Gráfico:* El recorrido del archivo: editor, comprobación, empaquetado y ejecución.

**20. Migrar y publicar** (8 lecciones)
1. JSDoc y `checkJs`: tipos sin cambiar de archivo
2. Plan para migrar un proyecto
3. Subir a `strict` sin frenar al equipo
4. De TypeScript 5 a 6
5. De TypeScript 6 a 7
6. Publicar una librería con sus tipos
7. Compatibilidad de tipos entre versiones
8. Tipos compartidos en un *monorepo*

*Gráfico:* Un proyecto que pasa de JavaScript a TypeScript archivo por archivo.

## Ruta 3 · Por dentro

**21. El viaje del código** (5 lecciones)
1. El viaje completo
2. Escáner y parser: del texto al árbol
3. *Binder*: a quién pertenece cada nombre
4. *Checker*: el corazón
5. Emisión: JavaScript, `.d.ts` y *source maps*

*Gráfico:* El código pasa por cada etapa, de texto a JavaScript.

**22. El comprobador por dentro** (6 lecciones)
1. Cómo se representa un tipo
2. El grafo de flujo de control
3. Cómo se infiere un genérico
4. Cómo se comparan dos tipos
5. Cómo se elige una sobrecarga
6. De dónde sale un mensaje de error

*Gráfico:* Grafo de flujo de control con el tipo en cada nodo.

**23. Rendimiento y TypeScript en Go** (5 lecciones)
1. Qué hace lento a un tipo
2. Medir: `--extendedDiagnostics` y trazas
3. Compilación incremental
4. Por qué se reescribió en Go
5. Comprobar en paralelo: `--checkers` y `--builders` [7.0]

*Gráfico:* Carrera de compilación: un hilo frente a varios.

**24. El compilador como herramienta** (5 lecciones)
1. El servidor del lenguaje
2. La nueva API [7.1]
3. Recorre un árbol: tu primer analizador
4. *Content mappers*: tipos en Vue, Astro y CSS [7.1]
5. El compilador en el navegador: WebAssembly [7.1]

*Gráfico:* Conversación entre el editor y el servidor del lenguaje.
