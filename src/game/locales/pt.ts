const pt = {
  code: "pt-BR",
  title: "Malandro & Mané",
  titleParts: { top: "Malandro", joiner: "&", bottom: "Mané" },
  byline: "by Portal Entrelinhas",
  splash: {
    brand: "Portal Entrelinhas",
    loading: "Carregando",
  },
  common: {
    language: "Idioma",
    audioOn: "Áudio ligado",
    audioOff: "Áudio mudo",
    coins: "Moedas permanentes",
    soon: "Em breve",
    menu: "Menu",
  },
  home: {
    chooseCharacter: "Escolha seu personagem",
    male: "Masculino",
    female: "Feminino",
    start: "Iniciar vida",
    startAge: "(18 anos)",
    shop: "Preparar Vida (Loja)",
    achievements: "Mural de Conquistas",
    module: "Módulo 1",
  },
  hud: {
    age: (years: number) => `${years} anos`,
    day: (day: number, total: number) => `Dia ${day} / ${total}`,
    month: (month: number, total: number) => `Mês ${month} / ${total}`,
    money: (amount: number) => `R$ ${amount.toLocaleString("pt-BR")}`,
    balance: "Saldo bancário",
    vulnerability: "Indicadores de vulnerabilidade",
  },
  stats: {
    energy: "Energia",
    emotional: "Emocional",
    calm: "Calma",
    shield: "Blindagem",
  },
  scene: {
    title: "Cenário",
    note: "Reservado para o Módulo 2",
    advance: "Avançar 1 Dia",
  },
};

export type Locale = typeof pt;
export default pt;
