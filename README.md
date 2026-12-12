# ADAZ — sistema personal de progreso

ADAZ es una aplicación personal para organizar el estudio, el negocio de Oro Laminado, el entrenamiento, las metas y la revisión semanal. Esta edición se distribuye como PWA para PC y como APK Android Personal.

## Módulos

- **Hoy y calendario:** tareas, prioridades y planificación personal 2026–2027.
- **ADAZ Academy:** prácticas originales para ICFES, IELTS Academic, fundamentos de Medicina y Negocios/Oro Laminado. Las preguntas originales ADAZ no son oficiales; los recursos oficiales se enlazan desde sus sitios de origen.
- **Negocio:** registro de compras, productos, costos, ventas y pedidos.
- **ADAZ Health:** planificación de entrenamiento y registro de actividad.
- **Metas y finanzas personales:** objetivos personales separados del capital del negocio.
- **Datos locales:** el progreso se guarda en el dispositivo. La exportación/importación JSON permite crear y restaurar respaldos.

## Ejecutar en local

Desde la carpeta raíz ejecuta:

```bash
python -m http.server 8000
```

Abre `http://localhost:8000/`. Algunas funciones PWA/Android requieren HTTPS; abrir el HTML como archivo no equivale a probarlas en producción.

## Android

El proyecto compila únicamente **ADAZ Personal** (`com.adaz.personal`). El flujo `.github/workflows/build-adaz-apks.yml` genera un APK debug Personal; no es un APK firmado de lanzamiento. Un build correcto no sustituye la validación en un teléfono Android real.

## Integraciones y límites

- Supabase proporciona autenticación y almacenamiento para las funciones personales que estén configuradas.
- La Edge Function `adaz-planner` está desplegada, pero JACOB permanece pausado por defecto, con JWT obligatorio y compuerta `ADAZ_ENABLE_JACOB`.
- Abrir Spotify o enlaces externos no equivale a una integración de control remoto estable.
- Los recordatorios `.ics` dependen de la aplicación de calendario del teléfono; la PWA no garantiza notificaciones cuando está cerrada.

## Privacidad y mantenimiento

No introduzcas claves `service_role`, contraseñas, tokens ni códigos de doble factor en formularios, HTML, JavaScript o APK. Las actualizaciones deben conservar las claves y estructuras de almacenamiento local: nunca se debe borrar el progreso para resolver errores.

Las migraciones de Supabase deben mantenerse sincronizadas con el historial del repositorio y comprobarse antes de modificar RLS o funciones. No reinicies el proyecto ni elimines filas como método de reparación.
