# AI_USAGE.md · Uso de inteligencia artificial en ARCO

Usamos IA generativa **para construir** el proyecto durante la ventana oficial (viernes 27 de noviembre de 2026, 17:00, a sábado 28, 14:00, hora de Ecuador). **ARCO no llama a ningún modelo de IA en producción**: el corte de asistencia, los avisos y el reporte son reglas explícitas en n8n y SQL, revisables línea por línea.

## Herramientas

| Integrante | Herramienta | Para qué |
|---|---|---|
| Andrew | Claude (Anthropic) | Análisis del dataset, investigación, workflows n8n de corte, justificación y reporte, SQL, ayuda con el despliegue y revisión del repositorio |
| Mario | ChatGPT (OpenAI) | Investigación del problema, alcance, arquitectura, estructura y depuración de workflows n8n, casos de prueba |
| Matías Zuniña | Gemini (Google), generación de imágenes | Diseño visual de las pantallas del sistema web de asistencia con QR |
| Diego | GitHub Copilot (VS Code) | Ajustes a la pantalla de escaneo del frontend Next.js |

No subimos datos reales a ninguna herramienta de IA: solo el dataset sintético del evento (CC0) y el código del proyecto.

## Andrew · Claude

Usé Claude para el análisis exploratorio del dataset sintético (`eda.py`, que valida las hipótesis H1 a H4), para la investigación sobre carga docente con fuentes enlazadas (TALIS 2024, LOEI) y para redactar el README del checkpoint 1. También lo usé para diseñar los workflows de n8n (corte de las 12:00 con aviso por Telegram, formulario de justificación de 24 h y reporte HTML por Gmail) y su esquema SQL, un mockup inicial, el arreglo del despliegue del frontend en Railway y la revisión del repositorio contra la guía y la rúbrica. Las decisiones de producto fueron del equipo: corte a las 12:00, un solo aviso por falta, solo Telegram, n8n Form en lugar de Google Forms y aprobación manual de Inspección. Cada cifra la verifiqué corriendo el script sobre los CSV, y los workflows los probé en vivo en n8n Cloud antes de exportarlos.

## Mario · ChatGPT

Utilicé ChatGPT para investigar y fundamentar la problemática, definir el alcance del proyecto, diseñar la arquitectura tecnológica y estructurar los workflows de n8n. Además, lo empleé como asistente durante el desarrollo para configurar nodos, generar expresiones, implementar reglas de negocio para la clasificación de asistencias, identificar y corregir errores, y plantear casos de prueba para validar el funcionamiento de las automatizaciones. Esto me permitió agilizar el desarrollo y optimizar la lógica de los procesos implementados.

## Matías Zuniña · Gemini

Usé Gemini y su herramienta de generación de imágenes para diseñar y refinar visualmente las pantallas del sistema web de asistencia con código QR, partiendo de la interfaz base de control de ingreso. Con ella creé la pantalla de verificación docente con nombre y código, la vista de lista de asistencia del curso, el gráfico de resumen de asistencia por hora y el checklist de alumnos con el estado Presente, la hora de escaneo y la fecha del día.

## Diego · GitHub Copilot

Utilicé GitHub Copilot en VS Code como asistente de programación para revisar la pantalla de escaneo, mostrar el resultado sobre el visor, ocultarlo después de 5 segundos y quitar el botón «Escanear nuevo». Luego validé el cambio con la compilación de Next.js.

## Criterio con el que usamos la IA

- **Verificamos antes de usar.** Las cifras salen del dataset o de fuentes enlazadas; lo no verificado se marca como supuesto.
- **La IA no decide sobre estudiantes.** Ninguna falta se justifica ni se rechaza de forma automática: decide una persona de Inspección.
- **Sin secretos ni datos reales en los prompts.** Las credenciales viven solo en n8n.
- **Probamos en vivo** cada workflow y cada cambio de frontend antes de subirlo.


