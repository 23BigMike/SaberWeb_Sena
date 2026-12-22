-- =====================================================================
-- Comprueba que la base de datos publicada coincide con el MER.
-- Solo lee el catálogo: no cambia nada. Ejecutar en Supabase → SQL Editor
-- (cada consulta por separado) y comparar con
-- DOCUMENTACION_PLAN_MEJORAMIENTO/02_MODELO_ENTIDAD_RELACION.md
-- =====================================================================

-- 1. Columnas, tipos y obligatoriedad
select table_name, ordinal_position as n, column_name, data_type, is_nullable, column_default
from information_schema.columns
where table_schema = 'public' and table_name in ('perfiles', 'grupos', 'resultados')
order by table_name, ordinal_position;

-- 2. Claves primarias, foráneas, únicas y restricciones CHECK
--    (validada = false: hay filas anteriores a la versión 6 que no la cumplen)
select conrelid::regclass as tabla, conname as restriccion, contype as tipo,
       convalidated as validada, pg_get_constraintdef(oid) as definicion
from pg_constraint
where connamespace = 'public'::regnamespace
order by 1, 3, 2;

-- 3. Índices
select tablename, indexname, indexdef from pg_indexes where schemaname = 'public' order by 1, 2;

-- 4. Políticas de seguridad por fila (RLS)
select tablename, policyname, cmd, roles, qual, with_check from pg_policies where schemaname = 'public' order by 1, 2;

-- 5. Quién puede ejecutar cada función
select p.proname as funcion,
       has_function_privilege('anon', p.oid, 'execute') as estudiante_anonimo,
       has_function_privilege('authenticated', p.oid, 'execute') as docente
from pg_proc p where p.pronamespace = 'public'::regnamespace order by 1;
