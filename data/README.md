# Datos de ARCO

Usamos **solo el dataset sintético oficial del Hackathon EduTech Eight Academy by n8n** (licencia CC0, generado por programa con semilla fija). No contiene datos reales de estudiantes, familias ni docentes.

| Archivo | Contenido |
|---|---|
| `estudiantes.csv` | 240 estudiantes (EST-001 a EST-240) con curso y paralelo |
| `asistencia.csv` | 18.480 registros (240 estudiantes × 77 días lectivos, 1 sep – 19 dic 2025): `codigo_estudiante`, `fecha`, `estado` |

Los CSV no se suben al repo: se descargan del sitio del evento.

**Cargar en Postgres:** ejecutar `cargar_dataset.sql` (crea las tablas `estudiantes` y `asistencia` e importa los CSV).

**Datos de la demo:** para probar la mensajería, el equipo asignó sus propios chats de Telegram y un correo de prueba a tres representantes ficticios del curso demo (8vo EGB A). Esos datos son solo del equipo y se configuran en n8n y en la base, no en este repositorio.