// Texts of the 404 page. Fixed on purpose: the page never repeats the address that was typed (D-028).
// Code lines use the «kind|text» markup of src/lib/code.ts.
export const notFound = {
  title: "Página não encontrada",
  eyebrow: "Erro 404",
  heading: ["Esta página", "não existe."],
  lead: "Procurei e não encontrei nada neste endereço. Ele pode ter mudado ou ter sido digitado com algum erro.",
  home: "Voltar para o início",
  links: [
    { label: "Projetos", href: "/#projetos" },
    { label: "Contato", href: "/#contato" },
  ],
  file: "404.ts",
  code: [
    "«c|// nada por aqui, e tudo bem»",
    "«k|const» pagina = «f|buscar»(endereco)",
    "",
    "«k|if» (!pagina) {",
    "  «k|return» «f|voltarAoInicio»()",
    "}",
  ],
  safetyTitle: "Recebeu este link em meu nome?",
  safety:
    "Confira quem enviou antes de informar qualquer dado. Este site nunca pede senha, pagamento ou documentos. Os meus endereços estão no rodapé.",
};
