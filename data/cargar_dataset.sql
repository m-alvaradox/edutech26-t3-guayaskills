-- ARCO · carga del dataset sintético del evento en PostgreSQL
-- Uso (desde la carpeta data/, con estudiantes.csv y asistencia.csv del evento):
--   psql "$DATABASE_URL" -f cargar_dataset.sql
-- Luego ejecutar n8n/sql/schema.sql.

CREATE TABLE IF NOT EXISTS estudiantes (
  codigo               TEXT PRIMARY KEY,
  nombre_ficticio      TEXT,
  curso                TEXT,
  paralelo             TEXT,
  anio_nacimiento      TEXT,
  genero               TEXT,
  necesidad_educativa  TEXT,
  beca_porcentaje      TEXT,
  representante_codigo TEXT,
  fecha_ingreso        TEXT
);

CREATE TABLE IF NOT EXISTS asistencia (
  codigo_estudiante TEXT NOT NULL REFERENCES estudiantes(codigo),
  fecha             DATE NOT NULL,
  estado            TEXT NOT NULL   -- presente | atraso | falta | falta_justificada | falta_injustificada
);

\copy estudiantes FROM 'estudiantes.csv' WITH (FORMAT csv, HEADER true)
\copy asistencia  FROM 'asistencia.csv'  WITH (FORMAT csv, HEADER true)

SELECT (SELECT count(*) FROM estudiantes) AS estudiantes,   -- esperado 240
       (SELECT count(*) FROM asistencia)  AS asistencia;    -- esperado 18480
