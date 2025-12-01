import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTutorial } from '../context/TutorialContext';
import { ALL_TUTORIALS, Tutorial } from '../data/tutorials';
import { BookOpen, Play, CheckCircle, X } from 'lucide-react';

export default function TutorialLauncher() {
  const { startTutorial, isTutorialCompleted, run } = useTutorial();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleStartTutorial = (tutorial: Tutorial) => {
    setIsOpen(false);
    // Navigate to appropriate screen before starting tutorial if path is specified
    if (tutorial.path) {
      navigate(tutorial.path);
      // Wait for navigation, then start tutorial
      setTimeout(() => {
        startTutorial(tutorial);
      }, 300);
    } else {
      // For tutorials without a path (like onboarding), start immediately
      startTutorial(tutorial);
    }
  };

  if (run) return null;

  const tutorialsByCategory = {
    onboarding: ALL_TUTORIALS.filter(t => t.category === 'onboarding'),
    feature: ALL_TUTORIALS.filter(t => t.category === 'feature'),
    advanced: ALL_TUTORIALS.filter(t => t.category === 'advanced')
  };

  return (
    <>
      {/* Tutorial Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 z-40 bg-primary-600 text-white p-4 rounded-full shadow-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-all hover:scale-110"
        aria-label="Open tutorials"
        title="Tutorials & Guides"
      >
        <BookOpen size={24} />
      </button>

      {/* Tutorial Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
            {/* Header */}
            <div className="bg-primary-600 text-white p-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Tutorials & Guides</h2>
                <p className="text-primary-100 mt-1">Interactive step-by-step guides</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-gray-200 focus:outline-none focus:ring-2 focus:ring-white rounded"
                aria-label="Close tutorials"
              >
                <X size={24} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {/* Onboarding */}
              {tutorialsByCategory.onboarding.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Getting Started</h3>
                  <div className="space-y-3">
                    {tutorialsByCategory.onboarding.map((tutorial) => (
                      <div
                        key={tutorial.id}
                        className="card p-4 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <BookOpen className="text-primary-600" size={20} />
                              <h4 className="font-semibold text-gray-900">{tutorial.name}</h4>
                              {isTutorialCompleted(tutorial.id) && (
                                <CheckCircle className="text-green-500" size={18} aria-label="Completed" />
                              )}
                            </div>
                            <p className="text-sm text-gray-600 mb-3">{tutorial.description}</p>
                            <p className="text-xs text-gray-500">
                              {tutorial.steps.length} steps • {tutorial.category}
                            </p>
                          </div>
                          <button
                            onClick={() => handleStartTutorial(tutorial)}
                            className="btn btn-primary flex items-center space-x-2 ml-4"
                          >
                            <Play size={16} />
                            <span>
                              {isTutorialCompleted(tutorial.id) ? 'Review' : 'Start'}
                            </span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Feature Tutorials */}
              {tutorialsByCategory.feature.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Feature Guides</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {tutorialsByCategory.feature.map((tutorial) => (
                      <div
                        key={tutorial.id}
                        className="card p-4 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center space-x-2">
                            <BookOpen className="text-blue-600" size={18} />
                            <h4 className="font-semibold text-gray-900">{tutorial.name}</h4>
                            {isTutorialCompleted(tutorial.id) && (
                              <CheckCircle className="text-green-500" size={16} aria-label="Completed" />
                            )}
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{tutorial.description}</p>
                        <button
                          onClick={() => handleStartTutorial(tutorial)}
                          className="btn btn-secondary text-sm w-full"
                        >
                          {isTutorialCompleted(tutorial.id) ? 'Review Tutorial' : 'Start Tutorial'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Advanced Tutorials */}
              {tutorialsByCategory.advanced.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Advanced Topics</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {tutorialsByCategory.advanced.map((tutorial) => (
                      <div
                        key={tutorial.id}
                        className="card p-4 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center space-x-2">
                            <BookOpen className="text-purple-600" size={18} />
                            <h4 className="font-semibold text-gray-900">{tutorial.name}</h4>
                            {isTutorialCompleted(tutorial.id) && (
                              <CheckCircle className="text-green-500" size={16} aria-label="Completed" />
                            )}
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{tutorial.description}</p>
                        <button
                          onClick={() => handleStartTutorial(tutorial)}
                          className="btn btn-secondary text-sm w-full"
                        >
                          {isTutorialCompleted(tutorial.id) ? 'Review Tutorial' : 'Start Tutorial'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

