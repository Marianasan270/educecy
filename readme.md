EDUSEX - CECyTEM PLANTEL VILLA VICTORIA

ARCHIVOS

- index.html: portada y módulos educativos protegidos.
- login.html: registro e inicio de sesión.
- estilo.css: diseño responsivo.
- config.js: URL y clave pública de Supabase.
- auth.js: operaciones de autenticación.
- app.js: módulos, mitos, evaluación y panel por rol.
- supabase.sql: tablas, trigger y políticas RLS.


PASOS PARA CONFIGURAR

1. Crea un proyecto en Supabase.

2. En Project Settings > API, copia Project URL y la clave anon/public.

3. Pega esos valores en config.js. Nunca uses service_role en el navegador.

4. Abre SQL Editor y ejecuta todo el contenido de supabase.sql.

5. En Authentication > URL Configuration configura la URL de tu sitio y las redirecciones permitidas.

6. Publica todos los archivos en la misma carpeta de tu hosting.

7. Abre login.html, crea una cuenta y confirma el correo si Supabase lo solicita.

8. Inicia sesión. Después de entrar podrás abrir los módulos.

9. Para designar al administrador, localiza el UUID de una cuenta de confianza en Authentication > Users y ejecuta en SQL Editor:

update public.perfiles
set rol = 'admin'
where id = 'UUID-REAL';

No permitas que los usuarios elijan su propio rol.


IMPORTANTE SOBRE SEGURIDAD

- La clave anon/public está diseñada para usarse en el navegador junto con RLS.
- Jamás publiques la clave service_role.
- El contenido protegido visualmente por JavaScript no sustituye controles del servidor.
  Para datos privados adicionales, crea tablas con RLS y valida permisos en cada consulta.
- Este proyecto no almacena respuestas de evaluación ni conversaciones del chat.
- El chat es orientación educativa por botones, no un canal médico ni un servicio anónimo profesional.
- Verifica los datos locales y directorios antes de publicarlos.
  No agregues cifras municipales sin fuente oficial, año y definición del indicador.


NOTA

El código conserva la identidad textual CECyTEM / Plantel Villa Victoria
y usa una paleta azul.

Inserta los logotipos oficiales autorizados en el encabezado cuando tengas
los archivos de imagen institucionales.