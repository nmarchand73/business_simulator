import { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { Step, CallBackProps } from 'react-joyride';

export interface Tutorial {
  id: string;
  name: string;
  description: string;
  steps: Step[];
  category: 'onboarding' | 'feature' | 'advanced';
}

interface TutorialContextType {
  run: boolean;
  stepIndex: number;
  steps: Step[];
  currentTutorial: Tutorial | null;
  completedTutorials: string[];
  startTutorial: (tutorial: Tutorial) => void;
  stopTutorial: () => void;
  resetTutorial: () => void;
  handleJoyrideCallback: (data: CallBackProps) => void;
  isTutorialCompleted: (tutorialId: string) => boolean;
}

const TutorialContext = createContext<TutorialContextType | undefined>(undefined);

export function TutorialProvider({ children }: { children: ReactNode }) {
  const [run, setRun] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [steps, setSteps] = useState<Step[]>([]);
  const [currentTutorial, setCurrentTutorial] = useState<Tutorial | null>(null);
  const [completedTutorials, setCompletedTutorials] = useState<string[]>(() => {
    // Load completed tutorials from localStorage
    const saved = localStorage.getItem('bs_completed_tutorials');
    return saved ? JSON.parse(saved) : [];
  });

  const startTutorial = useCallback((tutorial: Tutorial) => {
    setCurrentTutorial(tutorial);
    setSteps(tutorial.steps);
    setStepIndex(0);
    setRun(true);
  }, []);

  const stopTutorial = useCallback(() => {
    setRun(false);
    setStepIndex(0);
    setCurrentTutorial(null);
  }, []);

  const resetTutorial = useCallback(() => {
    setStepIndex(0);
  }, []);

  const handleJoyrideCallback = useCallback((data: CallBackProps) => {
    const { action, index, status, type } = data;

    if (status === 'finished' || status === 'skipped') {
      if (status === 'finished' && currentTutorial) {
        // Mark tutorial as completed
        const updated = [...completedTutorials, currentTutorial.id];
        setCompletedTutorials(updated);
        localStorage.setItem('bs_completed_tutorials', JSON.stringify(updated));
      }
      stopTutorial();
    } else if (type === 'step:after' || type === 'error:target_not_found') {
      // Update step index
      setStepIndex(index + (action === 'prev' ? -1 : 1));
    }
  }, [currentTutorial, completedTutorials, stopTutorial]);

  const isTutorialCompleted = useCallback((tutorialId: string) => {
    return completedTutorials.includes(tutorialId);
  }, [completedTutorials]);

  return (
    <TutorialContext.Provider
      value={{
        run,
        stepIndex,
        steps,
        currentTutorial,
        completedTutorials,
        startTutorial,
        stopTutorial,
        resetTutorial,
        handleJoyrideCallback,
        isTutorialCompleted
      }}
    >
      {children}
    </TutorialContext.Provider>
  );
}

export function useTutorial() {
  const context = useContext(TutorialContext);
  if (context === undefined) {
    throw new Error('useTutorial must be used within a TutorialProvider');
  }
  return context;
}
