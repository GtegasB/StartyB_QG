import { Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "./components/AppShell";
import { AccessPage } from "./pages/AccessPage";
import { DashboardPage } from "./pages/DashboardPage";
import { HomePage } from "./pages/HomePage";
import { LeanModulePage } from "./pages/LeanModulePage";
import { PlaceholderPage } from "./pages/PlaceholderPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { VenturesPage } from "./pages/VenturesPage";

const placeholderPages = [
  {
    path: "/estruturacao",
    title: "Estruturacao",
    description:
      "Area para organizar frentes ainda em definicao, modelagem e desenho de estrutura operacional.",
    focus: "Frentes em desenho",
    primaryBlock: {
      title: "Base do modulo",
      description:
        "Deve existir como camada de construcao, nao como landing ou app operacional.",
      items: [
        "frentes em estruturacao",
        "status de definicao",
        "gaps principais",
        "proximas decisoes"
      ]
    },
    secondaryBlock: {
      title: "Evolucao futura",
      description:
        "Pode evoluir para playbooks e trilhas de montagem, desde que preserve a natureza de comando do QG.",
      items: [
        "modelos de estrutura",
        "rituais de setup",
        "checklists de entrada",
        "referencias e memoria"
      ]
    }
  },
  {
    path: "/agentes",
    title: "Agentes",
    description:
      "Modulo para visualizar capacidade ativa, papeis e distribuicao de especialidades dentro do ecossistema.",
    focus: "Capacidade operacional",
    primaryBlock: {
      title: "Camada inicial",
      description:
        "O foco e dar visibilidade da capacidade disponivel sem virar painel de RH.",
      items: [
        "agentes ativos",
        "especialidade principal",
        "frente vinculada",
        "status de disponibilidade"
      ]
    },
    secondaryBlock: {
      title: "Abertura futura",
      description:
        "A evolucao pode consolidar memoria de contribuicao e backlog por agente.",
      items: [
        "historico de entregas",
        "capacidade por ciclo",
        "alocacao por frente",
        "sinal de ociosidade"
      ]
    }
  },
  {
    path: "/capital",
    title: "Capital",
    description:
      "Pagina desenhada para leitura executiva de capital, alocacao e tensao financeira de forma enxuta.",
    focus: "Leitura financeira inicial",
    primaryBlock: {
      title: "Minimo util",
      description:
        "A camada inicial nao precisa de profundidade contabil, mas precisa de clareza executiva.",
      items: [
        "frentes com pressao financeira",
        "proximos compromissos",
        "sinal de folego",
        "prioridades de capital"
      ]
    },
    secondaryBlock: {
      title: "Evolucao posterior",
      description:
        "A fase seguinte pode aprofundar dashboards e leituras historicas quando o nucleo estiver estavel.",
      items: [
        "serie historica",
        "projecoes",
        "cenarios de alocacao",
        "alertas automaticos"
      ]
    }
  },
  {
    path: "/memoria",
    title: "Memoria",
    description:
      "Espaco para contexto acumulado, historico de continuidade e registro vivo da inteligencia operacional.",
    focus: "Continuar sem perder contexto",
    primaryBlock: {
      title: "Primeiro recorte",
      description:
        "A camada inicial deve priorizar continuidade pratica e nao um repositorio enciclopedico.",
      items: [
        "marcos recentes",
        "contexto por frente",
        "riscos herdados",
        "continuidades abertas"
      ]
    },
    secondaryBlock: {
      title: "Escala futura",
      description:
        "A memoria pode crescer depois com indexacao, filtros e conexao entre decisoes e documentos.",
      items: [
        "busca estruturada",
        "linha do tempo",
        "tags de contexto",
        "relacao com reunioes"
      ]
    }
  }
];

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="/ventures" element={<VenturesPage />} />
        <Route path="/projetos" element={<ProjectsPage />} />
        <Route path="/acessos" element={<AccessPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/decisoes" element={<LeanModulePage moduleKey="decisoes" />} />
        <Route path="/reunioes" element={<LeanModulePage moduleKey="reunioes" />} />
        <Route path="/documentos" element={<LeanModulePage moduleKey="documentos" />} />
        {placeholderPages.map((page) => (
          <Route
            key={page.path}
            path={page.path}
            element={<PlaceholderPage {...page} />}
          />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
