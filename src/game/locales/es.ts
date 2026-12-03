import type { Locale } from "./pt";

const es: Locale = {
  code: "es",
  title: "Vivo y Bobo",
  titleParts: { top: "Vivo", joiner: "y", bottom: "Bobo" },
  byline: "by Portal Entrelinhas",
  splash: {
    brand: "Portal Entrelinhas",
    loading: "Cargando",
  },
  common: {
    language: "Idioma",
    audioOn: "Audio activado",
    audioOff: "Audio en silencio",
    coins: "Monedas permanentes",
    soon: "Próximamente",
    menu: "Menú",
  },
  home: {
    chooseCharacter: "Elige tu personaje",
    male: "Masculino",
    female: "Femenino",
    start: "Iniciar vida",
    startAge: "(18 años)",
    shop: "Preparar Vida (Tienda)",
    achievements: "Mural de Logros",
    module: "Módulo 1",
  },
  hud: {
    age: (years) => `${years} años`,
    day: (day, total) => `Día ${day} / ${total}`,
    month: (month, total) => `Mes ${month} / ${total}`,
    money: (amount) => `$ ${amount.toLocaleString("es")}`,
    balance: "Saldo bancario",
    vulnerability: "Indicadores de vulnerabilidad",
  },
  stats: {
    energy: "Energía",
    emotional: "Emocional",
    calm: "Calma",
    shield: "Blindaje",
  },
  scene: {
    title: "Escenario",
    note: "Reservado para el Módulo 2",
    advance: "Avanzar 1 Día",
  },
};

export default es;
