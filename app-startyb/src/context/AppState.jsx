import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  initialJourneys,
  initialRecords,
  initialStructuringForm,
  structuringSteps
} from "../data/appSeed";

const STORAGE_KEY = "startyb-app-v1";

const AppStateContext = createContext(null);

function clampProgress(value) {
  return Math.max(0, Math.min(100, value));
}

function deriveJourneyProgress(stepIndex) {
  return clampProgress(Math.round(((stepIndex + 1) / structuringSteps.length) * 100));
}

function readStoredState() {
  if (typeof window === "undefined") {
    return null;
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);

  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function createBaseState() {
  return {
    journeys: initialJourneys,
    records: initialRecords,
    structuringForm: initialStructuringForm,
    activeStep: 1
  };
}

export function AppStateProvider({ children }) {
  const [state, setState] = useState(() => readStoredState() ?? createBaseState());

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const metrics = useMemo(() => {
    const activeJourneys = state.journeys.filter((item) => item.status !== "Concluido");
    const criticalItems = state.journeys.filter(
      (item) => item.priority === "Alta" || item.status === "Bloqueado"
    );

    return {
      activeJourneys: activeJourneys.length,
      completedStages: state.records.filter((item) => item.status === "Concluido").length,
      criticalItems: criticalItems.length,
      recordsToday: state.records.filter((item) => item.createdAt.includes("Hoje")).length,
      ownershipCount: state.journeys.filter((item) => item.owner).length
    };
  }, [state.journeys, state.records]);

  const dashboard = useMemo(() => {
    const currentJourney =
      state.journeys.find((item) => item.id === state.structuringForm.journeyId) ??
      state.journeys[0];

    return {
      currentJourney,
      activeItems: state.journeys.slice(0, 3),
      recentRecords: state.records.slice(0, 4)
    };
  }, [state.journeys, state.records, state.structuringForm.journeyId]);

  function setActiveStep(nextStep) {
    setState((current) => ({
      ...current,
      activeStep: nextStep
    }));
  }

  function updateStructuringField(name, value) {
    setState((current) => ({
      ...current,
      structuringForm: {
        ...current.structuringForm,
        [name]: value
      }
    }));
  }

  function saveDraft() {
    setState((current) => {
      const timestamp = "Hoje, agora";
      const draftTitle =
        current.structuringForm.initiative || "Rascunho de estruturacao";
      const nextJourneys = current.journeys.map((journey) =>
        journey.id === current.structuringForm.journeyId
          ? {
              ...journey,
              updatedAt: timestamp,
              context: current.structuringForm.currentNote || journey.context
            }
          : journey
      );

      return {
        ...current,
        journeys: nextJourneys,
        records: [
          {
            id: `record-${Date.now()}`,
            journeyId: current.structuringForm.journeyId,
            title: draftTitle,
            note:
              current.structuringForm.currentNote ||
              "Rascunho salvo para continuidade posterior.",
            status: "Rascunho",
            createdAt: timestamp
          },
          ...current.records
        ]
      };
    });
  }

  function advanceStructuring() {
    setState((current) => {
      const nextStepIndex = Math.min(
        current.activeStep + 1,
        structuringSteps.length - 1
      );
      const progress = deriveJourneyProgress(nextStepIndex);
      const journeyId = current.structuringForm.journeyId;

      const nextJourneys = current.journeys.map((journey) => {
        if (journey.id !== journeyId) {
          return journey;
        }

        return {
          ...journey,
          title: current.structuringForm.initiative || journey.title,
          owner: current.structuringForm.owner || journey.owner,
          nextMilestone:
            current.structuringForm.nextMilestone || journey.nextMilestone,
          blocker: "",
          context: current.structuringForm.currentNote || journey.context,
          currentStepIndex: nextStepIndex,
          progress,
          status: nextStepIndex === structuringSteps.length - 1 ? "Concluido" : "Em andamento",
          updatedAt: "Hoje, agora"
        };
      });

      return {
        ...current,
        activeStep: nextStepIndex,
        journeys: nextJourneys,
        records: [
          {
            id: `record-${Date.now()}`,
            journeyId,
            title:
              current.structuringForm.initiative ||
              structuringSteps[current.activeStep].title,
            note:
              current.structuringForm.currentNote ||
              `Etapa ${structuringSteps[current.activeStep].title} atualizada com sucesso.`,
            status: nextStepIndex === structuringSteps.length - 1 ? "Concluido" : "Atualizado",
            createdAt: "Hoje, agora"
          },
          ...current.records
        ]
      };
    });
  }

  function selectJourney(journeyId) {
    setState((current) => {
      const selectedJourney = current.journeys.find((item) => item.id === journeyId);

      if (!selectedJourney) {
        return current;
      }

      return {
        ...current,
        activeStep: selectedJourney.currentStepIndex,
        structuringForm: {
          ...current.structuringForm,
          journeyId: selectedJourney.id,
          initiative: selectedJourney.title,
          owner: selectedJourney.owner,
          nextMilestone: selectedJourney.nextMilestone,
          currentNote: selectedJourney.context,
          economicFocus:
            current.structuringForm.economicFocus ||
            "Estruturacao e continuidade operacional"
        }
      };
    });
  }

  const value = {
    journeys: state.journeys,
    records: state.records,
    structuringForm: state.structuringForm,
    activeStep: state.activeStep,
    metrics,
    dashboard,
    steps: structuringSteps,
    setActiveStep,
    updateStructuringField,
    saveDraft,
    advanceStructuring,
    selectJourney
  };

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);

  if (!context) {
    throw new Error("useAppState must be used inside AppStateProvider");
  }

  return context;
}
