# Método — sobrecualificacion-noruega

**Fuente:** Statistisk sentralbyrå (SSB, oficina estadística de Noruega), tablas 13652 (años de residencia) y 13651 (sector económico), PxWebApi v2.
**URL de consulta:** `https://data.ssb.no/api/pxwebapi/v2/tables/13652/data?lang=en&outputFormat=json-stat2&valueCodes%5BKjonn%5D=0%2C1%2C2&valueCodes%5BBotid%5D=999%2C02-09%2C10%2B&valueCodes%5BLandbakgrunn%5D=abc%2Cddd%2Ceee%2Czzz&valueCodes%5BYrke%5D=0-9%2C1-3%2C4-9&valueCodes%5BContentsCode%5D=Lonnstakere%2CMedianMndLonn&valueCodes%5BTid%5D=*`
**Fecha de extracción:** 2026-12-05

## Qué se pidió exactamente

Dos consultas JSON-stat 2.0 sin clave: tabla 13652 (Kjonn=0,1,2; Botid=999,02-09,10+; Landbakgrunn=abc,ddd,eee,zzz; Yrke=0-9,1-3,4-9; ContentsCode=Lonnstakere,MedianMndLonn; Tid=*) y tabla 13651 para 2025 por NACE2007.

## Definición del indicador

Asalariados residentes en Noruega de 20 a 66 años con educación universitaria o superior completada (empleo principal). La tasa de sobrecualificación se calcula como el porcentaje que trabaja en ocupaciones fuera de puestos directivos y profesionales (grupos ISCO/STYRK 4 a 9 sobre el total 0 a 9). El salario reportado es la mediana mensual bruta en coronas noruegas (NOK).

## Límites y aclaraciones

1. Excluye a inmigrantes con menos de dos años de residencia en Noruega y a trabajadores por cuenta propia (solo asalariados con empleo principal).
2. SSB agrupa a las personas inmigrantes en dos grandes bloques de origen: UE/AELC, nórdicos, Reino Unido, EE. UU., Canadá, Australia y Nueva Zelanda por un lado, y resto de Europa, África, Asia y América Latina por el otro. No desglosa nacionalidades individuales en estas tablas.
3. Para los salarios de 2015, SSB utilizó septiembre como mes de referencia y un método salarial distinto al aplicado desde 2016 (noviembre). Por eso las comparaciones salariales de serie arrancan en 2016, mientras que los conteos de asalariados cubren todo el periodo 2015 a 2025.
4. Las cifras corresponden a registros administrativos completos de empleo y nómina en Noruega (no a encuestas muestrales), lo que elimina el error muestral pero depende del registro oficial de títulos extranjeros.

---

*Generado automáticamente por el pipeline de Cardinal Datos. Si el dato de la fuente cambió después de la fecha de extracción, vuelve a correr el script.*
