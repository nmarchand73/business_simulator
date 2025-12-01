import { useState, useEffect } from 'react';
import { useGame } from '../context/GameContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import ConfirmDialog from './ConfirmDialog';
import RenameDialog from './RenameDialog';
import { Save, Upload, Trash2, Edit, Calendar, Building } from 'lucide-react';

interface SaveLoadScreenProps {
  mode: 'save' | 'load';
}

interface SavedSession {
  id: string;
  name: string;
  companyName: string;
  playerName: string;
  level: number;
  year: number;
  lastSaved: string;
  cash: number;
}

export default function SaveLoadScreen({ mode }: SaveLoadScreenProps) {
  const { gameState, saveSession, loadSession } = useGame();
  const navigate = useNavigate();
  const [savedSessions, setSavedSessions] = useState<SavedSession[]>([]);
  const [selectedSession, setSelectedSession] = useState<string | null>(null);
  const [newSessionName, setNewSessionName] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [sessionToDelete, setSessionToDelete] = useState<string | null>(null);
  const [showRenameDialog, setShowRenameDialog] = useState(false);
  const [sessionToRename, setSessionToRename] = useState<{ id: string; name: string } | null>(null);

  useEffect(() => {
    loadSavedSessions();
  }, []);

  const loadSavedSessions = () => {
    const sessions: SavedSession[] = [];
    
    // Scan localStorage for saved sessions
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('bs_session_')) {
        try {
          const sessionData = JSON.parse(localStorage.getItem(key) || '{}');
          sessions.push({
            id: sessionData.session.id,
            name: sessionData.session.name,
            companyName: sessionData.session.companyName,
            playerName: sessionData.session.playerName,
            level: sessionData.session.level,
            year: sessionData.session.year,
            lastSaved: new Date(sessionData.session.lastSaved).toLocaleString(),
            cash: sessionData.finances.cash
          });
        } catch (error) {
          console.error('Error loading session:', error);
        }
      }
    }
    
    setSavedSessions(sessions.sort((a, b) => 
      new Date(b.lastSaved).getTime() - new Date(a.lastSaved).getTime()
    ));
  };

  const handleSave = () => {
    if (!gameState) return;
    
    if (newSessionName.trim()) {
      // Update session name if provided
      gameState.session.name = newSessionName.trim();
    }
    
    saveSession();
    setNewSessionName('');
    loadSavedSessions();
    
    toast.success('Session saved successfully!', { duration: 3000 });
  };

  const handleLoad = () => {
    if (!selectedSession) {
      toast.error('Please select a session to load');
      return;
    }
    
    loadSession(selectedSession);
    toast.success('Session loaded successfully!', { duration: 3000 });
    navigate('/game');
  };

  const handleDelete = (sessionId: string) => {
    setSessionToDelete(sessionId);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    if (!sessionToDelete) return;
    
    localStorage.removeItem(`bs_session_${sessionToDelete}`);
    loadSavedSessions();
    if (selectedSession === sessionToDelete) {
      setSelectedSession(null);
    }
    toast.success('Session deleted', { duration: 2000 });
    setSessionToDelete(null);
    setShowDeleteConfirm(false);
  };

  const handleRename = (sessionId: string, currentName: string) => {
    setSessionToRename({ id: sessionId, name: currentName });
    setShowRenameDialog(true);
  };

  const confirmRename = (newName: string) => {
    if (!sessionToRename) return;
    
    const sessionKey = `bs_session_${sessionToRename.id}`;
    const sessionData = JSON.parse(localStorage.getItem(sessionKey) || '{}');
    sessionData.session.name = newName;
    localStorage.setItem(sessionKey, JSON.stringify(sessionData));
    loadSavedSessions();
    toast.success('Session renamed successfully', { duration: 2000 });
    setSessionToRename(null);
  };

  const validateSessionName = (name: string): boolean => {
    // Original game allows up to 8 characters with specific special characters
    const allowedChars = /^[a-zA-Z0-9$&@!'`~_(){}#-]*$/;
    return name.length <= 8 && allowedChars.test(name);
  };

  if (mode === 'save') {
    if (!gameState) {
      return (
        <div className="max-w-2xl mx-auto">
          <div className="card p-8 text-center">
            <h2 className="text-2xl font-semibold text-gray-600 mb-4">No Active Session</h2>
            <p className="text-gray-500">You need an active game session to save.</p>
          </div>
        </div>
      );
    }

    return (
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <div className="card p-6 md:p-8 mb-8 bg-gradient-to-r from-gray-50 via-blue-50 to-indigo-50 border-l-4 border-gray-500 shadow-lg">
          <div className="flex items-center space-x-4 mb-4">
            <div className="bg-gray-600 text-white p-3 rounded-xl shadow-md">
              <Save size={32} />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">Save Session</h1>
              <p className="text-base md:text-lg text-gray-700 font-semibold">Save your current game progress</p>
            </div>
          </div>
        </div>

        {/* Current Session Info */}
        <div className="card p-6 md:p-8 mb-8 shadow-md">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Current Session</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Session Name:</span>
                <span className="font-medium">{gameState.session.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Company:</span>
                <span className="font-medium">{gameState.session.companyName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">CEO:</span>
                <span className="font-medium">{gameState.session.playerName}</span>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Year:</span>
                <span className="font-medium">{gameState.session.year}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Level:</span>
                <span className="font-medium">{gameState.session.level}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Cash:</span>
                <span className="font-medium font-mono">${gameState.finances.cash.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Save Options */}
        <div className="card p-6 md:p-8 mb-8 shadow-md">
          <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Save Options</h3>
          
          <div className="space-y-6">
            <div>
              <label className="block text-base font-semibold text-gray-900 mb-3">
                Session Name (optional - up to 8 characters)
              </label>
              <input
                type="text"
                maxLength={8}
                value={newSessionName}
                onChange={(e) => setNewSessionName(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-base font-semibold"
                placeholder={gameState.session.name}
              />
              <p className="text-sm text-gray-600 mt-2">
                Allowed characters: letters, numbers, $ & @ ! ' ` ~ _ ( ) {`{ }`} # -
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleSave}
                disabled={!!newSessionName && !validateSessionName(newSessionName)}
                className="flex-1 btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed px-6 py-3 text-lg font-bold rounded-xl shadow-lg hover:shadow-xl"
              >
                💾 Save Session
              </button>
              <button
                onClick={() => setNewSessionName('')}
                className="flex-1 btn btn-secondary px-6 py-3 text-lg font-semibold rounded-xl"
              >
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* Existing Sessions */}
        {savedSessions.length > 0 && (
          <div className="card p-6 md:p-8 mt-8 shadow-md">
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Existing Sessions</h3>
            <div className="space-y-3">
              {savedSessions.map((session) => (
                <div key={session.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200 hover:shadow-md transition-all">
                  <div className="flex items-center space-x-3">
                    <Building className="text-gray-400" size={20} />
                    <div>
                      <div className="font-medium">{session.name}</div>
                      <div className="text-sm text-gray-600">
                        {session.companyName} • Year {session.year} • Level {session.level}
                      </div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-500">
                    {session.lastSaved}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Load Mode
  return (
    <div className="max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="card p-6 md:p-8 mb-8 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 border-l-4 border-blue-500 shadow-lg">
        <div className="flex items-center space-x-4 mb-4">
          <div className="bg-blue-600 text-white p-3 rounded-xl shadow-md">
            <Upload size={32} />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">Load Session</h1>
            <p className="text-base md:text-lg text-blue-700 font-semibold">Continue a previously saved game</p>
          </div>
        </div>
      </div>

      {savedSessions.length === 0 ? (
        <div className="card p-12 md:p-16 text-center shadow-md">
          <Upload size={64} className="mx-auto mb-6 text-gray-300" />
          <h3 className="text-2xl font-bold text-gray-900 mb-3">No Saved Sessions</h3>
          <p className="text-base text-gray-600 mb-8 max-w-md mx-auto">
            You don't have any saved game sessions yet. Start a new game and save your progress to continue later.
          </p>
          <button
            onClick={() => navigate('/')}
            className="btn btn-primary px-8 py-3 text-lg font-bold rounded-xl shadow-lg hover:shadow-xl"
          >
            Start New Game
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Session List */}
          <div className="lg:col-span-2">
            <div className="card p-6 md:p-8 shadow-md">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Saved Sessions ({savedSessions.length})</h2>
              
              <div className="space-y-4">
                {savedSessions.map((session) => (
                  <div
                    key={session.id}
                    className={`p-5 md:p-6 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                      selectedSession === session.id
                        ? 'border-primary-500 bg-primary-50 shadow-md'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50 hover:shadow-md'
                    }`}
                    onClick={() => setSelectedSession(session.id)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        <Building className="text-gray-400 mt-1" size={20} />
                        <div>
                          <h3 className="font-semibold text-gray-900">{session.name}</h3>
                          <div className="text-sm text-gray-600 mt-1">
                            <div>{session.companyName}</div>
                            <div>CEO: {session.playerName}</div>
                          </div>
                          <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                            <span>Year {session.year}</span>
                            <span>Level {session.level}</span>
                            <span>${session.cash.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRename(session.id, session.name);
                          }}
                          className="p-1 text-gray-400 hover:text-gray-600"
                          title="Rename"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(session.id);
                          }}
                          className="p-1 text-gray-400 hover:text-red-600"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 mt-3 text-xs text-gray-500">
                      <Calendar size={12} />
                      <span>Last saved: {session.lastSaved}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Session Details & Actions */}
          <div className="lg:col-span-1">
            {selectedSession ? (
              <div className="card p-6 md:p-8 shadow-md">
                {(() => {
                  const session = savedSessions.find(s => s.id === selectedSession);
                  if (!session) return <div>Session not found</div>;

                  return (
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Session Details</h3>
                      
                      <div className="space-y-3 mb-6">
                        <div>
                          <div className="text-sm text-gray-600">Session Name</div>
                          <div className="font-medium">{session.name}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600">Company</div>
                          <div className="font-medium">{session.companyName}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600">CEO</div>
                          <div className="font-medium">{session.playerName}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600">Progress</div>
                          <div className="font-medium">Year {session.year}, Level {session.level}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600">Cash Position</div>
                          <div className="font-medium font-mono">${session.cash.toLocaleString()}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600">Last Saved</div>
                          <div className="font-medium">{session.lastSaved}</div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <button
                          onClick={handleLoad}
                          className="w-full btn btn-primary"
                        >
                          Load Session
                        </button>
                        
                        <button
                          onClick={() => handleRename(session.id, session.name)}
                          className="w-full btn btn-secondary"
                        >
                          Rename Session
                        </button>
                        
                        <button
                          onClick={() => handleDelete(session.id)}
                          className="w-full btn bg-red-600 text-white hover:bg-red-700"
                        >
                          Delete Session
                        </button>
                      </div>
                    </div>
                  );
                })()}
              </div>
            ) : (
              <div className="card p-8 text-center">
                <Upload size={48} className="mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Select a Session</h3>
                <p className="text-gray-600 text-sm">
                  Choose a saved session from the list to view details and load options
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Instructions */}
      <div className="card p-4 mt-6">
        <h3 className="font-semibold text-gray-900 mb-2">Instructions</h3>
        <div className="text-sm text-gray-600 space-y-1">
          <p>• Click on a session to select it, then use the Load button</p>
          <p>• Use the Rename and Delete buttons to manage sessions</p>
          <p>• Loading a session does not destroy the saved copy</p>
          <p>• You can reload the same session multiple times</p>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={showDeleteConfirm}
        onClose={() => {
          setShowDeleteConfirm(false);
          setSessionToDelete(null);
        }}
        onConfirm={confirmDelete}
        title="Delete Session"
        message="Are you sure you want to delete this session? This action cannot be undone."
        type="danger"
        confirmText="Delete"
        cancelText="Cancel"
      />

      {/* Rename Dialog */}
      {sessionToRename && (
        <RenameDialog
          isOpen={showRenameDialog}
          onClose={() => {
            setShowRenameDialog(false);
            setSessionToRename(null);
          }}
          onConfirm={confirmRename}
          currentName={sessionToRename.name}
          maxLength={8}
        />
      )}
    </div>
  );
}