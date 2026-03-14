import { Navigate, Route, Routes } from "react-router-dom";
import { SiteShell } from "./components/SiteShell";
import { HomePage } from "./pages/HomePage";
import { InstitutionalPage } from "./pages/InstitutionalPage";

const pages = [
  {
    path: "/sobre",
    kicker: "Visao da StartyB",
    title: "A StartyB existe para estruturar crescimento com metodo.",
    description:
      "Como venture builder e tech factory, a StartyB conecta visao estrategica, desenho de estrutura e implementacao digital com disciplina.",
    strategicNote: "Casa oficial da marca e da tese institucional.",
    highlights: [
      {
        title: "Papel institucional",
        description:
          "O site apresenta a marca, a proposta de valor e a visao da empresa sem disputar espaco com camadas operacionais.",
        items: [
          "clareza estrategica",
          "autoridade institucional",
          "leitura limpa",
          "narrativa madura"
        ]
      },
      {
        title: "Forma de atuar",
        description:
          "A StartyB organiza negocios por meio de arquitetura, sistema, produto e operacao, sempre com visao de continuidade.",
        items: [
          "validacao",
          "estrutura",
          "aceleracao",
          "governanca digital"
        ]
      }
    ]
  },
  {
    path: "/ecossistema",
    kicker: "Mapa oficial",
    title: "O ecossistema StartyB funciona por ambientes bem separados.",
    description:
      "Institucional, QG, App, Admin e Go cumprem papeis diferentes. Essa separacao nao e detalhe: e infraestrutura de clareza.",
    strategicNote: "O QG segue como hub oficial de comando.",
    highlights: [
      {
        title: "Camadas centrais",
        description:
          "Cada ambiente tem funcao propria dentro da arquitetura da StartyB.",
        items: [
          "startyb.com.br para institucional",
          "qg.startyb.com.br para comando",
          "app.startyb.com.br para operacao",
          "admin.startyb.com.br para retaguarda"
        ]
      },
      {
        title: "Regra de fronteira",
        description:
          "Nao misturar ambientes e o que sustenta consistencia de experiencia e governanca.",
        items: [
          "site nao vira landing page",
          "QG nao vira institucional",
          "App nao vira hub",
          "Go nao compete com a casa da marca"
        ]
      }
    ]
  },
  {
    path: "/lideranca",
    kicker: "Contexto executivo",
    title: "Cesar Tulio ocupa o papel de CEO da StartyB.",
    description:
      "A lideranca aparece aqui como contexto institucional e direcionamento estrategico, nao como adorno promocional.",
    strategicNote: "Lideranca com visao, direcao e responsabilidade executiva.",
    highlights: [
      {
        title: "Papel institucional da lideranca",
        description:
          "O site reforca a presenca executiva de forma clara e coerente com o posicionamento da marca.",
        items: [
          "clareza de direcao",
          "contexto de lideranca",
          "consistencia institucional",
          "visao de longo prazo"
        ]
      },
      {
        title: "Ligacao com o ecossistema",
        description:
          "A lideranca tambem ajuda a amarrar marca, arquitetura e comando do QG dentro da narrativa oficial.",
        items: [
          "marca",
          "estrutura digital",
          "QG como hub",
          "continuidade estrategica"
        ]
      }
    ]
  },
  {
    path: "/qg",
    kicker: "Entrada estrategica",
    title: "O QG e a principal ponte entre a marca e a operacao do ecossistema.",
    description:
      "O institucional explica. O QG organiza, comanda e distribui acessos para os demais ambientes da StartyB.",
    strategicNote: "Toda jornada importante deve conseguir convergir para o QG.",
    highlights: [
      {
        title: "O que o QG faz",
        description:
          "O QG nao e uma pagina institucional. Ele e a camada de comando do ecossistema.",
        items: [
          "visao executiva",
          "acessos oficiais",
          "contexto das frentes",
          "distribuicao para App e Admin"
        ]
      },
      {
        title: "Como o institucional aponta para o QG",
        description:
          "A ponte entre os dois ambientes deve ser clara, recorrente e sem ambiguidade funcional.",
        items: [
          "CTA estrategico",
          "bloco institucional explicativo",
          "entrada para o hub",
          "contexto de navegacao"
        ]
      }
    ]
  },
  {
    path: "/contato",
    kicker: "Entrada institucional",
    title: "Contato e alinhamento estrategico com a StartyB.",
    description:
      "Esta pagina existe para abrir relacionamento institucional, direcionar conversas e orientar o proximo passo dentro do ecossistema.",
    strategicNote: "Contato institucional primeiro. Fluxo operacional depois, quando fizer sentido.",
    highlights: [
      {
        title: "O que deve acontecer aqui",
        description:
          "O foco e receber contexto, orientar a jornada e evitar dispersao de canais.",
        items: [
          "apresentacao institucional",
          "alinhamento inicial",
          "direcionamento para o ambiente certo",
          "continuidade estruturada"
        ]
      },
      {
        title: "O que nao deve acontecer aqui",
        description:
          "O contato institucional nao deve virar uma landing promocional nem um fluxo operacional do App.",
        items: [
          "sem campanha agressiva",
          "sem bastidor administrativo",
          "sem formulario operacional complexo",
          "sem ruptura com o QG"
        ]
      }
    ]
  }
];

export default function App() {
  return (
    <Routes>
      <Route element={<SiteShell />}>
        <Route index element={<HomePage />} />
        {pages.map((page) => (
          <Route
            key={page.path}
            path={page.path}
            element={<InstitutionalPage {...page} />}
          />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
