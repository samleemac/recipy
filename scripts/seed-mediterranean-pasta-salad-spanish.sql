-- ============================================================
-- Recipy — Limited Edition: Spanish Mediterranean Pasta Salad
--
-- 1. Marks the English "Mediterranean Pasta Salad with Creamy Tofu
--    Dressing" as a limited edition and gives it a variant_group.
-- 2. Inserts a published Spanish language variant (is_primary=false)
--    in the same variant_group, so it stays out of listings and search
--    but is one tap away from the recipe page's language toggle, with
--    the "Learn Spanish" cooking mode.
--
-- Ingredient groups and items are in the same order as the English
-- recipe (the learning view pairs them by position), and steps match
-- one-for-one. Quantities, photo, macros and timings are copied from
-- the English row so the two editions never drift apart.
--
-- Run AFTER limited-edition-migration.sql, in the Supabase SQL editor.
-- Idempotent: re-running updates the existing rows.
-- ============================================================

-- 1. Promote the English original to a limited edition + variant group.
update public.recipes
set is_limited_edition = true,
    variant_group      = 'mediterranean-pasta-salad-creamy-tofu-dressing',
    language           = 'en',
    is_primary         = true
where slug = 'mediterranean-pasta-salad-creamy-tofu-dressing';

-- 2. Insert / refresh the Spanish variant.
insert into public.recipes (
  slug, author_id, title, intro, cuisine, time, difficulty,
  base_servings, serving_noun, tags, photo_url, fact, macros, equipment,
  ingredient_groups, steps, status, published_at,
  language, is_limited_edition, variant_group, is_primary
)
select
  'mediterranean-pasta-salad-creamy-tofu-dressing-es',
  en.author_id,
  'Ensalada mediterránea de pasta con aliño cremoso de tofu',
  'Una ensalada de pasta que sacia de verdad, cargada de garbanzos ahumados y crujientes, alubias cremosas, tomates jugosos, aceitunas y espinacas tiernas. El tofu sedoso hace que el aliño de limón y tahini quede rico y aterciopelado, y cada ración va llena de proteína vegetal.',
  'Mediterránea',
  en.time,
  en.difficulty,
  en.base_servings,
  'ración',
  array['Vegana','Vegetariana','Proteína','Pasta'],
  en.photo_url,
  '{
  "title": "¿Por qué tofu sedoso?",
  "body": "El tofu sedoso se convierte en un aliño finísimo sin nada de lácteos. Junto con los garbanzos, las alubias y la levadura nutricional, esta ensalada aporta unos 31 g de proteína vegetal y 17 g de fibra por ración."
}'::jsonb,
  en.macros,
  array['Bandeja de horno grande','Cazo grande','Escurridor','Bol grande','Batidora de vaso potente','Cuchillo afilado','Tabla de cortar'],
  '[
  {
    "name": "Pasta",
    "items": [
      {
        "text": "macarrones (penne) secos",
        "unit": "g",
        "amount": 300
      }
    ]
  },
  {
    "name": "Garbanzos crujientes",
    "items": [
      {
        "text": "garbanzos, escurridos, enjuagados y bien secos",
        "unit": "lata de 400 g",
        "amount": 1
      },
      {
        "text": "alubias blancas o judiones, escurridos y enjuagados",
        "unit": "lata de 400 g",
        "amount": 1
      },
      {
        "text": "pimentón ahumado",
        "unit": "cdta",
        "amount": 1
      },
      {
        "text": "ajo en polvo",
        "unit": "cdta",
        "amount": 0.5
      },
      {
        "text": "orégano seco",
        "unit": "cdta",
        "amount": 0.5
      },
      {
        "text": "sal fina",
        "unit": "cdta",
        "amount": 0.5
      },
      {
        "text": "pimienta negra recién molida",
        "unit": "cdta",
        "amount": 0.25
      },
      {
        "text": "aceite de oliva",
        "unit": "cda",
        "amount": 1
      }
    ]
  },
  {
    "name": "Ensalada",
    "items": [
      {
        "text": "espinacas, salteadas hasta que estén tiernas",
        "unit": "g",
        "amount": 100
      },
      {
        "text": "pepino, en dados",
        "unit": "",
        "amount": 0.5
      },
      {
        "text": "cebolla morada, en juliana fina",
        "unit": "",
        "amount": 0.5
      },
      {
        "text": "tomates cherry, en mitades",
        "unit": "g",
        "amount": 150
      },
      {
        "text": "aceitunas Kalamata, en mitades",
        "unit": "g",
        "amount": 75
      },
      {
        "text": "perejil fresco, picado",
        "unit": "g",
        "amount": 15
      }
    ]
  },
  {
    "name": "Aliño cremoso de tofu",
    "items": [
      {
        "text": "tofu sedoso",
        "unit": "g",
        "amount": 250
      },
      {
        "text": "limón, exprimido",
        "unit": "",
        "amount": 1
      },
      {
        "text": "aceite de oliva",
        "unit": "cda",
        "amount": 2
      },
      {
        "text": "tahini",
        "unit": "cda",
        "amount": 1
      },
      {
        "text": "levadura nutricional",
        "unit": "cda",
        "amount": 1
      },
      {
        "text": "mostaza de Dijon",
        "unit": "cdta",
        "amount": 1
      },
      {
        "text": "ajo, pelado",
        "unit": "diente",
        "amount": 1
      },
      {
        "text": "orégano seco",
        "unit": "cdta",
        "amount": 0.5
      },
      {
        "text": "pimentón ahumado",
        "unit": "cdta",
        "amount": 0.5
      },
      {
        "text": "sal fina, y un poco más al gusto",
        "unit": "cdta",
        "amount": 0.5
      },
      {
        "text": "pimienta negra recién molida",
        "unit": "cdta",
        "amount": 0.25
      },
      {
        "text": "agua fría (de 2 a 4 cda, según haga falta)",
        "unit": "cda",
        "amount": 3
      }
    ]
  },
  {
    "name": "Para terminar",
    "items": [
      {
        "text": "pimentón ahumado",
        "unit": "cdta",
        "amount": 0.25
      },
      {
        "text": "perejil fresco, picado grueso",
        "unit": "g",
        "amount": 5
      },
      {
        "text": "limón, en gajos",
        "unit": "",
        "amount": 1
      },
      {
        "text": "pimienta negra recién molida",
        "unit": "cdta",
        "amount": 0.25
      }
    ]
  }
]'::jsonb,
  '[
  {
    "title": "Aliña los garbanzos",
    "time": 5,
    "timers": [],
    "desc": "Precalienta el horno a 200 °C (180 °C con ventilador). Escurre los garbanzos y las alubias y ponlos en un bol. Añade el aceite de oliva, el pimentón ahumado, el ajo en polvo, el orégano, la sal y la pimienta, y mezcla hasta que queden bien cubiertos. Pásalos a una bandeja de horno.",
    "tip": "Guarda el aliño que sobre en el bol para regar la ensalada después."
  },
  {
    "title": "Asa hasta que crujan",
    "time": 30,
    "timers": [
      {
        "mins": 25,
        "context": ""
      }
    ],
    "desc": "Asa las legumbres 25 minutos, sacudiendo la bandeja a mitad de cocción, hasta que estén doradas y crujientes por los bordes. Déjalas reposar en la bandeja mientras montas la ensalada.",
    "tip": "Cuece la pasta y prepara el aliño mientras se asan los garbanzos: la receta lleva unos 45 minutos en total."
  },
  {
    "title": "Cuece la pasta",
    "time": 15,
    "timers": [
      {
        "mins": 15,
        "context": ""
      }
    ],
    "desc": "Pon a hervir un cazo grande de agua con bastante sal. Cuece la pasta al dente, siguiendo el tiempo del paquete, escúrrela bien y déjala templar unos minutos.",
    "tip": "No la enjuagues: un poco de almidón en la superficie ayuda a que el aliño de tofu se agarre."
  },
  {
    "title": "Cocina las espinacas al vapor",
    "time": 3,
    "timers": [],
    "desc": "Cocina las espinacas al vapor con una pizca de sal hasta que se ablanden. Si quieres un toque extra, exprime por encima un poco de zumo de tu limón.",
    "tip": "Si tienes el cazo adecuado, puedes cocerlas al vapor encima de la pasta mientras hierve."
  },
  {
    "title": "Prepara la ensalada",
    "time": 5,
    "timers": [],
    "desc": "Añade a las espinacas el pepino en dados, la cebolla morada en juliana, los tomates cherry en mitades, las aceitunas y el perejil picado.",
    "tip": ""
  },
  {
    "title": "Tritura el aliño de tofu",
    "time": 5,
    "timers": [],
    "desc": "Pon en la batidora el tofu sedoso, el zumo de limón, el aceite de oliva, el tahini, la levadura nutricional, la mostaza, el ajo, el orégano, el pimentón ahumado, la sal y la pimienta. Tritura hasta que quede totalmente fino, añadiendo el agua cucharada a cucharada hasta que el aliño esté cremoso pero se pueda verter. Prueba y rectifica de sal.",
    "tip": ""
  },
  {
    "title": "Mezcla la ensalada",
    "time": 3,
    "timers": [],
    "desc": "Añade la pasta ya templada a las verduras. Vierte casi todo el aliño cremoso de tofu y mezcla bien hasta que la pasta, las legumbres y las verduras queden cubiertas. Añade más aliño si hace falta.",
    "tip": ""
  },
  {
    "title": "Termina y sirve",
    "time": 2,
    "timers": [],
    "desc": "Sirve la ensalada en una fuente o en cuencos y pon encima los garbanzos y las alubias crujientes. Termina con pimentón ahumado, perejil, gajos de limón y mucha pimienta negra. Sírvela templada, a temperatura ambiente o fría.",
    "tip": ""
  }
]'::jsonb,
  'published',
  now(),
  'es',
  true,
  'mediterranean-pasta-salad-creamy-tofu-dressing',
  false
from public.recipes en
where en.slug = 'mediterranean-pasta-salad-creamy-tofu-dressing'
on conflict (slug) do update set
  title              = excluded.title,
  intro              = excluded.intro,
  cuisine            = excluded.cuisine,
  tags               = excluded.tags,
  fact               = excluded.fact,
  macros             = excluded.macros,
  equipment          = excluded.equipment,
  serving_noun       = excluded.serving_noun,
  ingredient_groups  = excluded.ingredient_groups,
  steps              = excluded.steps,
  photo_url          = excluded.photo_url,
  status             = excluded.status,
  language           = excluded.language,
  is_limited_edition = excluded.is_limited_edition,
  variant_group      = excluded.variant_group,
  is_primary         = excluded.is_primary;

-- Verify:
-- select slug, language, is_primary, is_limited_edition, variant_group
-- from public.recipes where variant_group = 'mediterranean-pasta-salad-creamy-tofu-dressing';
