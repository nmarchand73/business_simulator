import Joyride from 'react-joyride';
import { useTutorial } from '../context/TutorialContext';

export default function TutorialOverlay() {
  const {
    run,
    stepIndex,
    steps,
    handleJoyrideCallback
  } = useTutorial();

  if (!run || steps.length === 0) return null;

  return (
    <Joyride
      steps={steps}
      run={run}
      stepIndex={stepIndex}
      continuous={true}
      showProgress={true}
      showSkipButton={true}
      callback={handleJoyrideCallback}
      floaterProps={{
        disableAnimation: false,
      }}
      scrollToFirstStep={true}
      spotlightClicks={false}
      styles={{
        options: {
          primaryColor: '#4F46E5', // primary-600
          zIndex: 10000,
        },
        tooltip: {
          borderRadius: 8,
          maxWidth: 400,
        },
        tooltipContainer: {
          textAlign: 'left' as const,
        },
        buttonNext: {
          backgroundColor: '#4F46E5',
          borderRadius: 6,
          padding: '8px 16px',
          fontSize: '14px',
          fontWeight: 600,
        },
        buttonBack: {
          color: '#4F46E5',
          marginRight: 10,
          fontSize: '14px',
        },
        buttonSkip: {
          color: '#6B7280',
          fontSize: '14px',
        },
      }}
      locale={{
        back: 'Previous',
        close: 'Close',
        last: 'Complete',
        next: 'Next',
        skip: 'Skip',
      }}
    />
  );
}
