-- =====================================================================
-- Atlas del Planeta 1.0 · Misión 43
-- Pega TODO este archivo en Supabase: SQL Editor > New query > Run.
-- Se puede correr varias veces: borra y vuelve a crear las tablas de la misión.
-- Crea 4 tablas de ejemplo (registros, registros_clasificados, zonas, libros)
-- y deja a cada una con su política de lectura (RLS).
-- =====================================================================

drop table if exists public.registros cascade;
drop table if exists public.registros_clasificados cascade;
drop table if exists public.zonas cascade;
drop table if exists public.libros cascade;

-- ---------------------------------------------------------------------
-- 1. registros: el catálogo del Atlas (ejercicio en clase)
-- ---------------------------------------------------------------------
create table public.registros (
    id          bigint generated always as identity primary key,
    nombre      text not null,
    tipo        text not null check (tipo in ('especie', 'mineral')),
    zona        text not null,
    rareza      text not null check (rareza in ('comun', 'rara', 'legendaria')),
    peligro     int  not null check (peligro between 0 and 5),
    descripcion text not null,
    imagen      text            -- ruta de la imagen de la ficha; null = la app muestra un icono
);

insert into public.registros (nombre, tipo, zona, rareza, peligro, descripcion) values
    ('Lumirrana',          'especie', 'Selva de cristal',  'comun',      1, 'Rana del tamaño de un puño. Brilla en azul al oscurecer para ahuyentar a los depredadores.'),
    ('Pico de Arena',      'especie', 'Desierto rojo',     'comun',      2, 'Ave corredora que entierra el pico en la arena para oír insectos a un metro de profundidad.'),
    ('Medusa de Bruma',    'especie', 'Costa de niebla',   'rara',       2, 'Flota entre la niebla a la altura de la cabeza. Sus hilos pican, pero no son mortales.'),
    ('Gusano Tambor',      'especie', 'Cuevas profundas',  'rara',       4, 'Mide cuatro metros. Golpea las paredes de la cueva para marcar territorio y se oye a un kilómetro.'),
    ('Oso Escarcha',       'especie', 'Cumbres de hielo',  'rara',       5, 'Depredador de pelaje blanco azulado. Se camufla con la nieve y ataca a quien se acerca a su cría.'),
    ('Helecho Vigía',      'especie', 'Selva de cristal',  'comun',      0, 'Planta que gira sus hojas hacia quien pasa. Es inofensiva y señala dónde hay agua potable.'),
    ('Leviatán de Dunas',  'especie', 'Desierto rojo',     'legendaria', 5, 'Visto una sola vez por un explorador. Se mueve bajo la arena y deja surcos de diez metros de ancho.'),
    ('Cuarzo Cantor',      'mineral', 'Selva de cristal',  'comun',      0, 'Cristal que vibra con el viento y emite un tono agudo. Los exploradores lo usan como alarma.'),
    ('Hematita Roja',      'mineral', 'Desierto rojo',     'comun',      0, 'Roca con mucho hierro que da su color al desierto. Sirve para reparar blindajes.'),
    ('Sal de Bruma',       'mineral', 'Costa de niebla',   'comun',      1, 'Cristales de sal que absorben humedad. Se disuelven si se guardan sin sellar.'),
    ('Obsidiana Pulsante', 'mineral', 'Cuevas profundas',  'rara',       3, 'Vidrio volcánico que late con un pulso de calor. Hay que usar guantes aislantes para tomarla.'),
    ('Corazón de Hielo',   'mineral', 'Cumbres de hielo',  'legendaria', 2, 'Núcleo azul que no se derrite a temperatura ambiente. Genera energía limpia durante años.');

-- RLS: sin esta línea, cualquiera con la llave publishable podría leer, escribir y borrar
alter table public.registros enable row level security;

-- Política: cualquiera puede LEER (select). No hay política de insert, update ni delete.
create policy "Lectura pública de registros"
    on public.registros
    for select
    to anon, authenticated
    using (true);

grant select on public.registros to anon, authenticated;

-- ---------------------------------------------------------------------
-- 2. registros_clasificados: misma forma, RLS activado y SIN política
--    Sirve para ver qué pasa cuando falta la política (Ticket 4 del ejercicio)
-- ---------------------------------------------------------------------
create table public.registros_clasificados (
    id          bigint generated always as identity primary key,
    nombre      text not null,
    tipo        text not null check (tipo in ('especie', 'mineral')),
    zona        text not null,
    rareza      text not null check (rareza in ('comun', 'rara', 'legendaria')),
    peligro     int  not null check (peligro between 0 and 5),
    descripcion text not null,
    imagen      text
);

insert into public.registros_clasificados (nombre, tipo, zona, rareza, peligro, descripcion) values
    ('Sombra de la Grieta', 'especie', 'Cuevas profundas', 'legendaria', 5, 'Registro reservado. Solo lo ve el mando de la misión.'),
    ('Núcleo Inestable',    'mineral', 'Cumbres de hielo', 'legendaria', 4, 'Registro reservado. Solo lo ve el mando de la misión.');

alter table public.registros_clasificados enable row level security;
-- (a propósito, sin create policy)

grant select on public.registros_clasificados to anon, authenticated;

-- ---------------------------------------------------------------------
-- 3. zonas: tabla de la tarea
-- ---------------------------------------------------------------------
create table public.zonas (
    id          bigint generated always as identity primary key,
    nombre      text not null,
    clima       text not null,
    descripcion text not null
);

insert into public.zonas (nombre, clima, descripcion) values
    ('Selva de cristal',  'Húmedo',  'Bosque denso con árboles de corteza transparente. Se camina de noche por la luz de las plantas.'),
    ('Desierto rojo',     'Seco',    'Dunas de arena rica en hierro. De día pasa los 45 grados y de noche baja de cero.'),
    ('Costa de niebla',   'Frío',    'Playas largas cubiertas de bruma casi todo el día. Se ve a pocos metros.'),
    ('Cuevas profundas',  'Cálido',  'Red de túneles bajo la montaña. Hay poco oxígeno a partir del segundo nivel.'),
    ('Cumbres de hielo',  'Helado',  'Picos nevados con vientos fuertes. El campamento más alto está a 4.000 metros.');

alter table public.zonas enable row level security;

create policy "Lectura pública de zonas"
    on public.zonas
    for select
    to anon, authenticated
    using (true);

grant select on public.zonas to anon, authenticated;

-- ---------------------------------------------------------------------
-- 4. libros: tabla de la demo en vivo y de la teoría (biblioteca del barrio)
-- ---------------------------------------------------------------------
create table public.libros (
    id         bigint generated always as identity primary key,
    titulo     text not null,
    autor      text not null,
    disponible boolean not null default true
);

insert into public.libros (titulo, autor, disponible) values
    ('Cien años de soledad',          'Gabriel García Márquez', true),
    ('El principito',                 'Antoine de Saint-Exupéry', true),
    ('Pedro Páramo',                  'Juan Rulfo',             false),
    ('Rayuela',                       'Julio Cortázar',         true),
    ('La ciudad y los perros',        'Mario Vargas Llosa',     false),
    ('Crónica de una muerte anunciada','Gabriel García Márquez', true);

alter table public.libros enable row level security;

create policy "Lectura pública de libros"
    on public.libros
    for select
    to anon, authenticated
    using (true);

grant select on public.libros to anon, authenticated;
