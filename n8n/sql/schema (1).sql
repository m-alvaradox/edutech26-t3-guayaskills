-- ARCO · esquema para los workflows de n8n
-- Ejecutar en la Console de Railway (psql). Es seguro correrlo más de una vez.
-- Tablas que ya existen y se usan: estudiantes, asistencia (codigo_estudiante, fecha, estado).
-- Mario escribe en asistencia: estado = presente | atraso | falta.
-- El corte de las 12:00 deja falta_injustificada; Inspección puede pasarla a falta_justificada.

-- 1. Representantes (celular ficticio, datos sintéticos). Los avisos van por Telegram.
CREATE TABLE IF NOT EXISTS representantes (
  codigo  TEXT PRIMARY KEY,
  celular TEXT                        -- formato E.164, ej. +593990000012
);
ALTER TABLE representantes DROP COLUMN IF EXISTS canal_aviso;
-- Solo reciben avisos quienes tienen telegram_chat_id.
ALTER TABLE representantes ADD COLUMN IF NOT EXISTS telegram_chat_id TEXT;

-- REP-012 -> +593990000012 (número ficticio)
INSERT INTO representantes (codigo, celular)
SELECT DISTINCT representante_codigo,
       '+59399000' || lpad(substring(representante_codigo from 5), 4, '0')
FROM estudiantes
WHERE representante_codigo IS NOT NULL
ON CONFLICT (codigo) DO NOTHING;

-- 2. Avisos de falta enviados (evita duplicados y marca el inicio de las 24 h del enlace).
CREATE TABLE IF NOT EXISTS avisos_falta (
  codigo_estudiante TEXT NOT NULL REFERENCES estudiantes(codigo),
  fecha             DATE NOT NULL,
  enviado_en        TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (codigo_estudiante, fecha)
);

-- 3. Justificaciones enviadas por las familias desde el formulario (válido 24 h tras el aviso).
-- Inspección las revisa: revision = pendiente | aprobada | rechazada.
CREATE TABLE IF NOT EXISTS justificaciones (
  id                SERIAL PRIMARY KEY,
  codigo_estudiante TEXT NOT NULL REFERENCES estudiantes(codigo),
  fecha             DATE NOT NULL,
  representante     TEXT,
  motivo            TEXT,
  detalle           TEXT,
  enviado_en        TIMESTAMPTZ NOT NULL DEFAULT now(),
  revision          TEXT NOT NULL DEFAULT 'pendiente',
  UNIQUE (codigo_estudiante, fecha)
);

-- 4. Chat de Telegram del equipo (8vo EGB A: EST-018, EST-019, EST-020)
--    Los UPDATE están en sql/numeros_reales.local.sql, que NO se sube al repo público.

-- 5. Consultas útiles para la demo
-- Estado del día por curso:
-- SELECT e.curso, e.paralelo, a.estado, count(*)
-- FROM asistencia a JOIN estudiantes e ON e.codigo = a.codigo_estudiante
-- WHERE a.fecha::date = (now() AT TIME ZONE 'America/Guayaquil')::date
-- GROUP BY 1,2,3 ORDER BY 1,2,3;

-- Repetir un ensayo (permite volver a avisar hoy):
-- DELETE FROM avisos_falta WHERE fecha = (now() AT TIME ZONE 'America/Guayaquil')::date;
-- DELETE FROM justificaciones WHERE fecha = (now() AT TIME ZONE 'America/Guayaquil')::date;
