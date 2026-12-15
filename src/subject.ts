import { define_subject } from "@opus-perpetuus/imperium-core-kit";
import pkg from "../package.json" with { type: "json" };
import { asociaciones_module } from "./modules/asociaciones/asociaciones.routes.ts";
import { rescate_animal_module } from "./modules/rescate-animal/rescate-animal.routes.ts";
import { registro_emergencias_module } from "./modules/registro-emergencias/registro-emergencias.routes.ts";
import { servicios_realizados_module } from "./modules/servicios-realizados/servicios-realizados.routes.ts";
import { directorio_contactos_module } from "./modules/directorio-contactos/directorio-contactos.routes.ts";
import { categoria_directorio_contactos_module } from "./modules/categoria-directorio-contactos/categoria-directorio-contactos.routes.ts";
import { inventario_sanitario_module } from "./modules/inventario-sanitario/inventario-sanitario.routes.ts";
import { categoria_inventario_sanitario_module } from "./modules/categoria-inventario-sanitario/categoria-inventario-sanitario.routes.ts";
import { inventario_general_module } from "./modules/inventario-general/inventario-general.routes.ts";
import { voluntariado_module } from "./modules/voluntariado/voluntariado.routes.ts";
import { despensa_solidaria_module } from "./modules/despensa-solidaria/despensa-solidaria.routes.ts";
import { categoria_despensa_solidaria_module } from "./modules/categoria-despensa-solidaria/categoria-despensa-solidaria.routes.ts";
import { libro_cuentas_module } from "./modules/libro-cuentas/libro-cuentas.routes.ts";
import { base_volcanica_module } from "./modules/base-volcanica/base-volcanica.routes.ts";
import { categoria_base_volcanica_module } from "./modules/categoria-base-volcanica/categoria-base-volcanica.routes.ts";
import { seed_demo } from "./seed.ts";
import { CORONIUM_LOGO_ICON } from "./logo/coronium-logo.ts";

export const SUBJECT = define_subject({
  id: "SUBJECT-control-emergencias",
  name: "Control de emergencias",
  icon: CORONIUM_LOGO_ICON,
  version: pkg.version,
  image: `ghcr.io/opus-perpetuus/subject-control-emergencias:${pkg.version}`,
  compat: { nox: ">=13.83.0", kit: "^13.0.0" },
  requires: { core: "13.83.0", front: "13.83.0" },
  schema_version: 4,
  public: true,
  menu_root: {
    id: "control-emergencias.root",
    label: "Control de emergencias",
    order: 0,
  },
  modules: [asociaciones_module, rescate_animal_module, registro_emergencias_module, servicios_realizados_module, directorio_contactos_module, categoria_directorio_contactos_module, inventario_sanitario_module, categoria_inventario_sanitario_module, inventario_general_module, voluntariado_module, despensa_solidaria_module, categoria_despensa_solidaria_module, libro_cuentas_module, base_volcanica_module, categoria_base_volcanica_module],
  seed: seed_demo,
});

export const KIRLET = SUBJECT;
