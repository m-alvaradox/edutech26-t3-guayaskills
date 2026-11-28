# ARCO · Asistencia que avisa a tiempo

**Repositorio:** edutech26-t3-guayaskills · **Track T3**, soluciones comerciales y administrativas · Hackathon EduTech Eight Academy by n8n (27 y 28 de noviembre de 2026)

ARCO automatiza el cierre diario de la asistencia de un colegio. A las 12:00 detecta a los estudiantes sin registro de ingreso, los marca como falta injustificada y avisa por Telegram al representante con un enlace para justificar, válido 24 horas. A las 12:15 envía al tutor un reporte del día por correo. Inspección solo revisa y aprueba las justificaciones.

| | |
|---|---|
| Demo desplegada (registro con QR) | https://edutech26-t3-guayaskills-production.up.railway.app/scan |
| Workflows n8n | [`n8n/`](n8n/) |
| Diagrama | [`docs/arquitectura.png`](docs/arquitectura.png) |
| Pitch | [`docs/pitch.pdf`](docs/pitch.pdf) |
| Datos | [`data/README.md`](data/README.md) (solo el dataset sintético del evento) |

---

## 1. Planteamiento de la problemática

La asistencia regular a clases constituye un factor fundamental para el desarrollo académico de los estudiantes, debido a su relación con la continuidad del aprendizaje, el rendimiento escolar y la culminación exitosa de sus estudios. En este contexto, tanto los padres de familia como los docentes desempeñan un papel importante en la prevención del ausentismo escolar, mediante el seguimiento de la asistencia y la identificación oportuna de las inasistencias.

Según [1], el 73 % de los padres de familia considera que asistir regularmente a clases es determinante para el éxito académico y la graduación de sus hijos. Asimismo, [2] señala que el 90 % de los padres encuestados está dispuesto a reducir las ausencias innecesarias, solicitar las tareas pendientes a los docentes y conversar con sus hijos sobre la importancia de asistir a clases. Estas cifras evidencian el interés y compromiso de los representantes por participar activamente en la educación de sus hijos. Sin embargo, para que esta participación sea efectiva, es necesario que dispongan de información oportuna sobre su asistencia escolar.

Por otra parte, los docentes deben cumplir diversas funciones pedagógicas y administrativas, entre las cuales se encuentran el registro de asistencia, la elaboración de reportes y la comunicación con los padres de familia. Cuando estas actividades se realizan manualmente, ya sea mediante registros físicos o plataformas digitales que requieren el ingreso individual de información, pueden generar una carga de trabajo adicional, errores de registro y retrasos en la comunicación de las inasistencias.

De acuerdo con [3], el 52 % de los docentes identifica el exceso de trabajo administrativo como una fuente de estrés laboral, mientras que aproximadamente el 6 % de su tiempo laboral se destina a actividades administrativas. La organización incluye expresamente el registro de asistencia entre estas actividades, lo que evidencia la importancia de optimizar los procesos administrativos dentro de las instituciones educativas.

Por otra parte, [2] identificó que únicamente el 30 % de los padres encuestados reconocía que sus hijos habían faltado diez o más días a clases, aunque todos los estudiantes considerados en la encuesta presentaban esa cantidad de inasistencias. Además, mientras que el 72 % de los padres considera a los docentes como la fuente de mayor confianza para abordar temas relacionados con la asistencia escolar, solamente el 42 % manifestó haber sido contactado personalmente por algún representante de la institución educativa sobre este tema durante los últimos seis meses.

Estos resultados evidencian una brecha entre el interés de los padres de familia por conocer la situación escolar de sus hijos y la comunicación que reciben por parte de las instituciones educativas. A su vez, los procesos manuales de registro, consolidación y comunicación de la asistencia pueden representar una carga administrativa adicional para los docentes, particularmente para aquellos que desempeñan funciones de tutoría.

En consecuencia, la problemática radica en las limitaciones de los procesos de registro, seguimiento y comunicación de la asistencia estudiantil, las cuales pueden incrementar la carga administrativa de los docentes y dificultar que los padres de familia intervengan oportunamente frente a las inasistencias, con posibles consecuencias sobre la continuidad del aprendizaje y el rendimiento académico de los estudiantes.

### Formulación del problema

**¿Cómo optimizar el registro, seguimiento y comunicación de la asistencia estudiantil para reducir la carga administrativa de los docentes tutores y facilitar a los padres de familia el acceso oportuno a la información, contribuyendo a la prevención del ausentismo escolar?**

### Referencias bibliográficas

[1] N+ Univision, “Padres y madres se muestran tolerantes con el ausentismo escolar a pesar de sus consecuencias negativas,” *Univision Noticias*, 5 ago. 2016. [En línea]. Disponible en: [https://www.univision.com/noticias/politica-de-educacion/padres-y-madres-se-muestran-tolerantes-con-el-ausentismo-escolar-a-pesar-de-sus-consecuencias-negativas](https://www.univision.com/noticias/politica-de-educacion/padres-y-madres-se-muestran-tolerantes-con-el-ausentismo-escolar-a-pesar-de-sus-consecuencias-negativas). [Accedido: 27-nov-2026].

[2] Attendance Works, “How Parents Really Feel About Attendance,” 18 feb. 2016. [En línea]. Disponible en: [https://www.attendanceworks.org/parents-really-feel-attendance/](https://www.attendanceworks.org/parents-really-feel-attendance/). [Accedido: 27-nov-2026].

[3] OECD, “The demands of teaching,” en *Results from TALIS 2024: The State of Teaching*. París, Francia: OECD Publishing, 2025. [En línea]. Disponible en: [https://www.oecd.org/en/publications/results-from-talis-2024_90df6235-en/full-report/the-demands-of-teaching_0e941e2f.html](https://www.oecd.org/en/publications/results-from-talis-2024_90df6235-en/full-report/the-demands-of-teaching_0e941e2f.html). [Accedido: 27-nov-2026].

## 2. Usuarios

| Tipo                | Usuario                           | Relación con el problema                                                  |
| ------------------- | --------------------------------- | -------------------------------------------------------------------------- |
| **Principal** | Inspector general                 | Controla el ingreso, registra atrasos y faltas, y contacta a las familias. |
| **Principal** | Tutor de curso                    | Pasa lista, da seguimiento a su curso y entrega reportes de cumplimiento.  |
| Secundario          | Representantes legales (familias) | Necesitan saber si su hijo llegó, llegó tarde o faltó.                  |
| Secundario          | Dirección                        | Necesita indicadores de asistencia para decidir y reportar.                |

## 3. Empatizar

### 3.1 Guía de entrevista

**Inspector / tutor**

1. Cuéntame cómo es un día normal desde que abren la puerta hasta la primera hora de clase.
2. ¿Cómo registras hoy los atrasos y las faltas? ¿Dónde queda ese registro?
3. ¿Cuánto tiempo te toma al día y a la semana pasar lista, llamar a las familias y armar reportes?
4. Cuéntame la última vez que te enteraste tarde de que un estudiante faltaba mucho. ¿Qué pasó?
5. ¿Qué es lo más frustrante de este proceso? ¿Qué dejas de hacer por atenderlo?

**Representante**

1. ¿Cómo sabes hoy si tu hijo llegó al colegio?
2. ¿Alguna vez te enteraste tarde de una falta o de un atraso? ¿Cómo te sentiste?
3. ¿Por qué medio prefieres que el colegio te contacte?

**Dirección**

1. ¿Qué información de asistencia te piden y cada cuánto?
2. ¿Cuánto tarda en llegarte y qué tan confiable es?

### 3.2 Registro de entrevistas

> Personas registradas solo por código, nunca por nombre. Transcripciones anonimizadas en [`docs/entrevistas/`](docs/entrevistas/).

| Código | Rol               | Hallazgo principal | Cita textual breve |
| ------- | ----------------- | ------------------ | ------------------ |
| INSP-01 | Inspector general | _pendiente_      | _pendiente_      |
| TUT-01  | Tutor de curso (10.º EGB, ~70 estudiantes) | Le frustra la impuntualidad sin control, que interrumpe la clase; el control con cartas de alerta se abandonó a los 3 meses. Quiere que los padres vean el registro. Pasar lista no le toma mucho y en su colegio las familias avisan las faltas. | "Habría sido bueno que eso se viera reflejado ante los padres." · [Entrevista 1](docs/entrevistas/entrevista_1.md) |
| REP-01  | Representante     | _pendiente_      | _pendiente_      |
| DIR-01  | Dirección        | _pendiente_      | _pendiente_      |

### 3.3 Mapa de empatía: inspector / tutor

_Hipótesis del equipo, para confirmar o corregir con las entrevistas._

| Cuadrante                 | Contenido                                                                                                                                          |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Piensa y siente** | "Paso más tiempo controlando que acompañando". Ansiedad por que se le escape un caso grave. Siente que el esfuerzo de registrar no se aprovecha. |
| **Dice y hace**     | Pasa lista cada mañana, anota atrasos en papel o en una hoja, llama a las familias una por una y consolida los reportes a fin de mes.             |
| **Ve**              | Filas en la puerta a la hora de entrada, cuadernos y hojas dispersas, estudiantes que llegan solos.                                                |
| **Oye**             | Familias que preguntan "¿mi hijo llegó?", dirección que pide el reporte "para ayer", colegas con la misma carga.                                |
| **Dolores**         | Tareas repetitivas, datos dispersos, llamadas que no contestan, patrones de ausentismo que se notan cuando ya es tarde.                            |
| **Ganancias**       | Tener tiempo para hablar con los estudiantes, saber a tiempo quién necesita ayuda, entregar reportes sin rehacerlos.                              |

### 3.4 Journey del proceso actual (inspector / tutor)

| Etapa                           | Qué hace                                   | Punto de dolor                                                                            |
| ------------------------------- | ------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 1. Ingreso (07:00 a 07:15)      | Recibe a los estudiantes en la puerta.      | No hay registro confiable de la hora de llegada.                                          |
| 2. Pasar lista                  | Llama nombre por nombre en el aula.         | Repetitivo y quita minutos de clase.                                                      |
| 3. Identificar atrasos y faltas | Anota a mano quién llegó tarde o no vino. | Errores, hojas dispersas y sin historial a la mano.                                       |
| 4. Contactar a las familias     | Llama uno por uno a los representantes.     | Toma tiempo, muchas llamadas no se contestan y la familia se entera tarde o no se entera. |
| 5. Seguimiento                  | Intenta recordar quién falta seguido.      | Los casos recurrentes se detectan cuando ya son graves.                                   |
| 6. Reporte mensual              | Consolida los datos para la dirección.     | Retrabajo y cifras que llegan tarde.                                                      |

## 4. Hipótesis del problema y validación

**Datos usados:** solo el dataset sintético del evento. `asistencia.csv` tiene **18.480 registros** (240 estudiantes × 77 días lectivos, del 1 sep al 19 dic de 2025), con las columnas `codigo_estudiante`, `fecha` y `estado`. No incluye la hora de llegada. Se cruzó con `estudiantes.csv` (curso y paralelo). Definimos **atraso** como `estado == atraso` y **falta** como `falta_justificada` + `falta_injustificada`. En total, las faltas son el 7,1 % de los registros y los atrasos el 3,5 %.

| #  | Hipótesis                                                           | Veredicto                                                              | Evidencia                             |
| -- | -------------------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------- |
| H1 | Pocos estudiantes concentran la mayoría de atrasos y faltas (80/20) | **No se cumple el 80/20, pero sí hay concentración en faltas** | Dataset                               |
| H2 | Los atrasos tempranos anticipan faltas posteriores                   | **No se sostiene en el dataset**                                 | Dataset                               |
| H3 | Hay patrones por día, curso u horario                               | **Débil**                                                       | Dataset                               |
| H4 | El control manual consume tiempo del personal docente                | **Parcial (indirecta)**                                          | TALIS 2024 [3] + TUT-01 + estimación propia |

**H1, concentración.**

- El 80 % de los atrasos se reparte entre el **57,9 %** de los estudiantes, y el 94 % tiene al menos uno. Los atrasos están dispersos.
- El 80 % de las faltas está en el **47,9 %** de los estudiantes. El 20 % con más faltas acumula el 43,7 % (y el 48,3 % de las injustificadas).
- **75 estudiantes (31 %) faltaron al 10 % o más de los días (8 o más faltas) y concentran el 61 % de todas las faltas.** 24 estudiantes (10 %) tienen 12 o más faltas.

**H2, atrasos como señal temprana.** Quienes tuvieron 3 o más atrasos en septiembre no faltaron más de octubre a diciembre (7,3 % frente a 6,8 %; Spearman 0,05). La señal relevante son las faltas acumuladas, no los atrasos.

**H3, patrones.**

- Por día: faltas entre 6,7 % y 7,5 % y atrasos entre 3,1 % y 3,8 %. El jueves es el más alto, pero la diferencia es pequeña.
- Por curso y paralelo: más faltas en 10mo EGB A (9,3 %), 3ro BGU B (8,6 %) y 9no EGB A (7,9 %); menos en 8vo EGB A (5,4 %), 9no EGB B (5,8 %) y 2do BGU B (5,8 %).
- Por franja horaria no se puede medir, porque los datos no tienen hora.

**H4, carga de tiempo.**

- Según TALIS 2024 [3], el 52 % de los docentes señala el exceso de trabajo administrativo como fuente de estrés, y el registro de asistencia está entre esas tareas. En América Latina los docentes dedican el 66 % del tiempo de clase a enseñar, frente al 75 % de la OCDE, y el 15 % a tareas administrativas frente al 9 % ([BID, 2025](https://publications.iadb.org/publications/spanish/document/Nota-CIMA-38-TALIS-2024-voces-de-los-docentes-latinoamericanos-ensenar-en-un-mundo-complejo-incierto-y-diverso.pdf)). No hay un dato directo para inspectores en Ecuador.
- **TUT-01 matiza el supuesto:** pasar lista no le toma mucho tiempo y en su colegio las familias avisan las faltas. Lo que más le cuesta es la impuntualidad sin control y las interrupciones de la clase.
- **Estimación propia (supuesto, no dato), a validar en las entrevistas:** pasar lista 5 min × 5 días = 25 min; 10 llamadas × 5 min = 50 min; reportes 30 min. Total ≈ **1,75 h por tutor y semana (≈ 7 h/mes)**.

## 5. Insights

1. **El problema no es "todos llegan tarde", es "un tercio falta mucho".** Los atrasos están repartidos en casi todo el colegio, pero el 31 % de los estudiantes acumula el 61 % de las faltas.
2. **El ausentismo es individual, no del calendario.** Los días y los cursos casi no cambian el panorama. Lo que importa es el historial de cada estudiante.
3. **El dato existe, pero no se usa a tiempo.** El registro diario se hace, pero queda disperso y no permite ver la acumulación de faltas mientras ocurre.
4. **El tiempo del inspector y del tutor se va en tareas repetitivas** (pasar lista, llamar, consolidar) en lugar de acompañar a los estudiantes (supuesto a validar).
5. **Las familias se enteran tarde** de faltas y atrasos (supuesto a validar con REP-01).
6. **Avisar a la familia funciona.** En un experimento aleatorizado con más de 28.000 hogares, informar a los padres de las faltas acumuladas redujo el ausentismo crónico en torno a un 10 % ([Rogers y Feller, 2018, *Nature Human Behaviour*](https://www.nature.com/articles/s41562-018-0328-1)).
7. **Un control manual no se sostiene.** TUT-01 contó que las cartas de alerta por atraso se dejaron de usar a los tres meses.

## 6. Definir: problem statement (POV)

> **El inspector general o tutor de curso** necesita **saber a tiempo qué estudiantes están acumulando faltas y mantener informadas a sus familias** porque **hoy registra la asistencia a mano y con datos dispersos, y los casos de ausentismo crónico (1 de cada 3 estudiantes en el dataset) se descubren cuando ya son graves, mientras pierde horas cada semana en tareas repetitivas.**

## 7. Preguntas "¿Cómo podríamos…?"

- ¿Cómo podríamos reducir el tiempo que el inspector y el tutor dedican a registrar la asistencia?
- ¿Cómo podríamos hacer visible la acumulación de faltas de cada estudiante antes de que se vuelva crónica?
- ¿Cómo podríamos lograr que las familias sepan el mismo día si su hijo llegó, llegó tarde o faltó?
- ¿Cómo podríamos darle a la dirección indicadores confiables sin que nadie rehaga reportes?
- ¿Cómo podríamos hacer todo esto protegiendo los datos de estudiantes menores de edad?

## 8. Datos sintéticos y protección de datos de menores en la investigación

- Usamos **solo el dataset sintético del evento** (CC0, generado por programa con semilla fija). No usamos datos reales de estudiantes ni de familias. Detalle en `data/README.md`.
- En las entrevistas registramos a las personas **solo por código** (INSP-01, TUT-01, REP-01, DIR-01). No guardamos nombres, teléfonos ni datos de estudiantes reales, y pedimos consentimiento verbal para tomar notas.
- La Ley Orgánica de Protección de Datos Personales del Ecuador ([texto LOPDP](https://www.finanzaspopulares.gob.ec/wp-content/uploads/2021/07/ley_organica_de_proteccion_de_datos_personales.pdf)) exige autorización expresa del titular o del representante legal para tratar datos de niñas, niños y adolescentes, y reconoce el derecho a no ser objeto de decisiones basadas solo en valoraciones automatizadas. Estos son **requisitos de diseño** para la siguiente fase: consentimiento del representante, datos mínimos, conservación limitada, acceso por roles y revisión humana.

## 9. Próximos pasos de la investigación

- TUT-01 completada ([entrevista 1](docs/entrevistas/entrevista_1.md)). Completar INSP-01, REP-01 y DIR-01, y ajustar el mapa de empatía y el journey.
- Validar con el inspector y el tutor la estimación de horas.

## 10. Lo que ARCO no resuelve

- No explica **por qué** falta un estudiante ni reemplaza al DECE o la conversación con la familia.
- No aprueba justificaciones por sí solo: **siempre decide una persona de Inspección**.
- No predice deserción con un modelo. Hoy detecta y comunica la falta del día.
- No mide minutos de atraso del dataset, porque no trae hora de llegada.
- Por ahora avisa solo por **Telegram**. WhatsApp quedó fuera porque Twilio y Meta no verificaron números de Ecuador a tiempo.

## 11. Solución

1. **Registro (hasta las 12:00).** El docente escanea el QR del estudiante en `/scan`. El frontend envía el código y la hora a un webhook de n8n, que valida al estudiante y guarda `presente` o `atraso` en la tabla `asistencia`. También se puede cargar la asistencia directo en la tabla.
2. **Corte de las 12:00 (n8n, lunes a viernes).** Todo estudiante del curso sin `presente` ni `atraso` pasa a `falta_injustificada`.
3. **Aviso a la familia (Telegram).** El representante recibe un mensaje con un enlace a un formulario de n8n, válido 24 horas. La tabla `avisos_falta` garantiza **un solo aviso por estudiante y día**.
4. **Justificación.** La familia escribe su nombre, el motivo y un detalle. El formulario solo la acepta si el aviso tiene menos de 24 h y la falta sigue injustificada. Queda en `justificaciones` como `pendiente`.
5. **Reporte de las 12:15 (Gmail).** El tutor recibe un correo HTML con presentes, atrasos, faltas injustificadas, avisos enviados y justificaciones del día.
6. **Revisión humana.** Inspección aprueba o rechaza cada justificación. Al aprobarla, la falta pasa a `falta_justificada`.

## 12. Arquitectura

![Arquitectura de ARCO](docs/arquitectura.png)

| Componente | Tecnología | Archivo |
|---|---|---|
| Registro con QR | Next.js 14 + `html5-qrcode`, desplegado en Railway | `src/frontend/` |
| Registro de asistencia | n8n: webhook `POST /webhook/attendance/register` → Postgres (+ Telegram si hay atraso) | `n8n/WF-01 - Attendance Registration.json` |
| Corte 12:00, aviso y formulario | n8n: Schedule, Postgres, Telegram y Form | `n8n/ARCO · Corte 12_00 (faltas injustificadas).json` |
| Reporte 12:15 | n8n: Schedule, Postgres, Code y Gmail | `n8n/ARCO · Reporte por correo (HTML).json` |
| Base de datos | PostgreSQL en Railway | `data/cargar_dataset.sql`, `n8n/sql/schema.sql` |

Tablas: `estudiantes` y `asistencia` (del dataset), `representantes` (con `telegram_chat_id`), `avisos_falta` y `justificaciones`. Zona horaria: `America/Guayaquil`.

## 13. Automatización: qué verifica, límites y qué pasa si falla

ARCO **no usa un modelo de IA dentro del flujo**. Elegimos reglas explícitas en n8n porque una falta tiene consecuencias para un menor y la decisión debe poder explicarse. La IA sí se usó para construir el proyecto (ver [`AI_USAGE.md`](AI_USAGE.md)).

**Qué verifica**

- Que el código escaneado exista en `estudiantes` antes de registrar la asistencia.
- Que cada estudiante del curso tenga `presente` o `atraso` hoy. Una `falta_justificada` ya registrada se respeta.
- Que no se avise dos veces la misma falta (clave única `codigo_estudiante + fecha` en `avisos_falta`).
- Que la justificación llegue dentro de las 24 h del aviso y que la falta siga como `falta_injustificada`.
- Que solo se escriba a representantes con `telegram_chat_id` registrado.

**Límites conocidos**

- El enlace del formulario no lleva firma: quien conozca el código del estudiante y la fecha podría enviar una justificación. Por eso la aprobación final es manual. Siguiente paso: un token aleatorio por aviso.
- Si nadie registró la asistencia de un curso antes de las 12:00, **todo el curso** queda en falta. Siguiente paso: no correr el corte si el curso tiene 0 registros y avisar al tutor.
- El filtro de la demo está fijo en `8vo EGB A` (nodo *Filtro demo (curso)*). Con `''` revisa todo el colegio.

**Qué pasa si falla**

| Falla | Efecto | Respuesta |
|---|---|---|
| Postgres no responde | El workflow se detiene, no marca ni avisa | Error visible en *Executions*. Se vuelve a correr con *Probar ahora (demo)*; `avisos_falta` evita duplicados. |
| Telegram rechaza un mensaje | Esa familia no recibe aviso, pero la falta queda registrada | Sale en el reporte de 12:15 y el tutor llama. |
| Gmail falla | No llega el reporte | Se reenvía con *Enviar reporte (demo)*; los datos siguen en Postgres. |
| n8n caído a las 12:00 | No hay corte ese día | Se corre a mano antes de medianoche (el SQL usa la fecha del día). |
| La familia no usa Telegram | No recibe aviso | Queda en el reporte para contacto manual. WhatsApp es el siguiente paso. |

## 14. Cómo correrlo

Requisitos: n8n (Cloud o `docker run -it --rm -p 5678:5678 n8nio/n8n`), PostgreSQL, un bot de Telegram creado con @BotFather, una cuenta de Gmail y Node.js 18 o superior.

1. **Variables.** Copia `.env.example` a `.env` y completa tus valores. Nunca subas `.env`.
2. **Base de datos.** Pon `estudiantes.csv` y `asistencia.csv` del dataset del evento en `data/` y ejecuta:
   ```bash
   cd data && psql "$DATABASE_URL" -f cargar_dataset.sql && cd ..
   psql "$DATABASE_URL" -f n8n/sql/schema.sql
   ```
3. **Chat de Telegram de prueba.** Escribe `/start` a tu bot, abre `https://api.telegram.org/bot<TU_TOKEN>/getUpdates`, copia tu `chat.id` y asígnalo a un representante del curso demo:
   ```sql
   UPDATE representantes SET telegram_chat_id = '<TU_CHAT_ID>' WHERE codigo = 'REP-016';
   ```
4. **Credenciales en n8n** (*Credentials → New*): `Railway Postgres` (en Railway: SSL *Require* + *Ignore SSL Issues*), `Telegram Bot` y `Gmail account` (OAuth2).
5. **Importar** los tres workflows de `n8n/` (*Workflows → Import from File*) y elegir tu credencial en cada nodo Postgres, Telegram y Gmail.
6. **Configurar.** En *Config reporte*, el correo del tutor. En *Preparar avisos*, pega en `FORM_URL` la *Production URL* del nodo *Formulario de justificación*. En el nodo de Telegram del registro QR, tu chat de prueba.
7. **Activar** los workflows (interruptor *Active*). Sin activar, el formulario no abre y los horarios no corren.
8. **Frontend.**
   ```bash
   cd src/frontend
   npm install
   ATTENDANCE_API_URL=https://<tu-n8n>/webhook/attendance/register npm run dev
   ```
   Abre http://localhost:3000/scan. En Railway: root `src/frontend`, variable `ATTENDANCE_API_URL` y `PORT=3000`.

**Demo de punta a punta (3 minutos)**

1. Escanear (o insertar) como presentes a EST-001 a EST-017 de 8vo EGB A y dejar sin registro a EST-018.
2. En *Corte 12:00*, pulsar **Probar ahora (demo)**: llega el Telegram con el enlace.
3. Abrir el enlace y enviar la justificación: aparece en `justificaciones` como `pendiente`.
4. Pulsar **Probar ahora** otra vez: el aviso no se repite.
5. En *Reporte por correo*, pulsar **Enviar reporte (demo)**: llega el correo al tutor.

> **Nota sobre la demo:** los estudiantes y representantes son del dataset sintético. Para que lleguen mensajes reales, el equipo asignó sus propios chats de Telegram y un correo de prueba a tres representantes del curso demo. Esos datos están configurados solo en n8n y en la base de datos, **no en este repositorio**.

Repetir el ensayo:
```sql
DELETE FROM avisos_falta    WHERE fecha = (now() AT TIME ZONE 'America/Guayaquil')::date;
DELETE FROM justificaciones WHERE fecha = (now() AT TIME ZONE 'America/Guayaquil')::date;
DELETE FROM asistencia      WHERE fecha::date = (now() AT TIME ZONE 'America/Guayaquil')::date;
```

## 15. Protección de datos de menores en una implementación real

La sección 8 describe cómo protegimos los datos en la investigación. En una implementación real ARCO seguiría la Ley Orgánica de Protección de Datos Personales del Ecuador ([LOPDP](https://www.finanzaspopulares.gob.ec/wp-content/uploads/2021/07/ley_organica_de_proteccion_de_datos_personales.pdf)), que exige la autorización del representante legal para tratar datos de niñas, niños y adolescentes:

- **Consentimiento:** el representante se suscribe al bot por voluntad propia (`/start`) y firma la autorización en la matrícula. Puede darse de baja cuando quiera.
- **Datos mínimos:** el mensaje lleva solo nombre, curso y fecha. Nunca notas, salud, necesidades educativas ni datos de otras familias.
- **Acceso por roles:** el tutor ve su curso e Inspección ve las justificaciones. Las credenciales viven solo en n8n, nunca en el código.
- **Revisión humana:** ninguna decisión sobre un estudiante se toma solo de forma automática (la LOPDP reconoce el derecho a no ser objeto de decisiones basadas únicamente en valoraciones automatizadas).
- **Conservación limitada:** avisos y justificaciones se borran o anonimizan al cerrar el año lectivo.
- **Seguridad:** conexión cifrada (SSL) a la base, enlaces de justificación con caducidad y n8n propio o con acuerdo de tratamiento de datos.

## 16. Viabilidad e impacto

**Ahorro de tiempo (estimación T3).** Los minutos por tarea son supuestos del equipo. TUT-01 indicó que en su colegio las familias avisan las faltas por iniciativa propia, así que el ahorro en llamadas será menor en colegios con familias muy comprometidas; el valor allí es el registro visible para los padres y el reporte automático.

| Tarea | Hoy (manual) | Con ARCO |
|---|---|---|
| Comunicar faltas | 5 min por llamada × ~17 faltas diarias = **~85 min al día por colegio** | 0 min: el aviso sale solo |
| Reporte del tutor | ~30 min por tutor a la semana | 0 min: llega a las 12:15 |
| Revisar justificaciones | Papeles sueltos | ~1 min por justificación en una tabla |

- Con el dataset (1.312 faltas en 77 días), solo las llamadas suman **unas 109 horas por trimestre** en un colegio de 240 estudiantes.
- Con 12 paralelos y un tutor por paralelo, el ahorro es de **~1,3 h por tutor a la semana** (50 min de llamadas + 30 min de reportes). Son **~16 h semanales en el colegio**, unas **640 h en un año lectivo de 40 semanas**.
- A un costo supuesto de USD 6 por hora docente, son **~USD 3.800 al año** de tiempo devuelto a la enseñanza y la tutoría.

**Costo aproximado de operación** (precios de lista, a confirmar): n8n Cloud, plan inicial, ~USD 25 al mes (o n8n autoalojado en Railway por ~USD 5 a 10), PostgreSQL en Railway ~USD 5, Telegram y Gmail gratis. Total: **~USD 30 a 35 al mes**, menos del 10 % del ahorro estimado.

**Quién la usa, quién paga y quién la sostiene.** La usan Inspección y los tutores. La paga la institución con su presupuesto administrativo (colegios particulares) o un distrito educativo (fiscales). La sostiene el área de TI del colegio: los workflows se editan en n8n sin programar.

**Ruta de adopción**

1. Piloto de 2 semanas en un curso (8vo EGB A), con los representantes que acepten Telegram. Medir los minutos ahorrados al tutor, el % de familias avisadas el mismo día y el % de faltas justificadas en 24 h.
2. Extender a todo el colegio (quitar el filtro de curso).
3. Agregar WhatsApp Business y un token firmado en el enlace.
4. Alertar al tutor cuando un estudiante pase el 10 % de faltas, el umbral de ausentismo crónico del análisis.

## 17. Equipo

| Integrante | Rol | Usuario GitHub |
|---|---|---|
| Andrés | Bases de datos, backend (workflows n8n de corte, justificación y reporte) y documentación | [@Anlaye22](https://github.com/Anlaye22) |
| Mario Alvarado | Flujo de automatización (n8n) | [@m-alvaradox](https://github.com/m-alvaradox) |
| Diego Alay | Frontend y presentación (pitch) | [@Dalay20](https://github.com/Dalay20) |
| Matías Zuniña | Frontend y prototipo | [@matias2216](https://github.com/matias2216) |

## 18. Estructura del repositorio

```
├── README.md            este archivo
├── PRIOR_WORK.md        trabajo previo y librerías de terceros
├── AI_USAGE.md          uso de IA declarado por cada integrante
├── LICENSE              MIT
├── .env.example         variables necesarias, sin valores reales
├── docs/
│   ├── arquitectura.png diagrama de la solución
│   ├── entrevistas/     transcripciones anonimizadas
│   └── pitch.pdf        presentación del Show and Tell
├── n8n/                 workflows exportados y SQL del esquema
├── data/                origen del dataset sintético y script de carga
└── src/frontend/        registro con QR (Next.js)
```

Licencia MIT. Datos: dataset sintético del evento (CC0).
