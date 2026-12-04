# Método — pobreza-migrantes-ue

**Fuente:** Eurostat, Encuesta de Condiciones de Vida de la UE (EU-SILC), conjuntos ilc_peps05n (por ciudadanía) y ilc_peps06n (por país de nacimiento).
**Consulta:** `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ilc_peps05n?format=JSON&lang=EN&age=Y_GE18&sex=T&unit=PC`
**Fecha de extracción:** 2026-12-04

## Definición
Tasa de riesgo de pobreza o exclusión social (indicador AROPE, definición Europa 2030): porcentaje de personas que cumplen al menos una de tres condiciones: (1) riesgo de pobreza monetaria tras transferencias sociales (renta equivalente inferior al 60 % de la mediana nacional), (2) privación material y social severa, o (3) vivir en un hogar con muy baja intensidad laboral.

Franja de edad de referencia: Y_GE18 (personas de 18 años o más). Clasificación principal por ciudadanía: nacionales del país de residencia, ciudadanos de otro Estado miembro de la UE y ciudadanos de fuera de la UE. Se contrasta en el mismo año con la serie paralela por país de nacimiento (ilc_peps06n).

## Límites declarados
1. El umbral de pobreza monetaria es relativo a cada país (60 % de la mediana nacional), no un monto fijo en euros. Una tasa similar en España y en Países Bajos describe distancias distintas respecto a la renta mediana local, no el mismo ingreso absoluto.

2. Ciudadanía y país de nacimiento no miden a las mismas personas. Quienes llevan más años en Europa y tienen ingresos estables suelen nacionalizarse y pasan al grupo de nacionales en ilc_peps05n. Por eso la serie por país de nacimiento (ilc_peps06n) devuelve una tasa menor para personas de fuera de la UE el mismo año.

3. La franja de edad cambia la cifra. Se toma Y_GE18 (adultos de 18 años o más) por ser el corte estándar de Eurostat en pobreza por ciudadanía; el bloque de edades de la pieza muestra cómo cambia el resultado al cortar por jóvenes, edad laboral central o mayores de 65 años.

4. Banderas de fiabilidad y serie. Aunque todos los países con dato aparecen en el ranking, Eurostat marca varios valores con avisos que casi nunca se reproducen en prensa. En esta extracción afectan a la tasa extracomunitaria de: Bulgaria (u), Eslovaquia (bu), Rumanía (u), Lituania (p), Luxemburgo (b), Hungría (u) (`u` = baja fiabilidad por muestra reducida, `b` = ruptura de serie, `p` = dato provisional). Se muestran junto a cada país en la pieza.

5. Es una encuesta de hogares privados (EU-SILC): las personas sin hogar, en centros de acogida colectivos o en situación administrativa sin registro de hogar suelen quedar subrepresentadas. La tasa real en los segmentos más vulnerables puede ser mayor.

6. Los nombres de país están traducidos por nosotros; el código original de Eurostat queda en el campo `pais_fuente` de limpio.json y en crudo.json sin tocar.
