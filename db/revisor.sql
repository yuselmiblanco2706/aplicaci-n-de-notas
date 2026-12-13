-- Etapa 7: usuario de SOLO LECTURA para revisar los datos desde Cliente_A.
-- Ejecutar una vez en Windows (PowerShell), con el contenedor encendido:
--   Get-Content db\revisor.sql | docker exec -i notas-db psql -U postgres -d notas
CREATE ROLE revisor LOGIN PASSWORD 'revisor123';
GRANT CONNECT ON DATABASE notas TO revisor;
GRANT USAGE ON SCHEMA public TO revisor;
-- Puede leer notas y nombres/correos de usuarios, pero NO la tabla de sesiones
GRANT SELECT ON notas TO revisor;
GRANT SELECT (id, nombre, email, creado_en) ON usuarios TO revisor;
