import { useState, useEffect } from 'react';
import { useGame } from '../context/GameContext';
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
  const [savedSessions, setSavedSessions] = useState<SavedSession[]>([]);
  const [selectedSession, setSelectedSession] = useState<string | null>(null);
  const [newSessionName, setNewSessionName] = useState('');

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
    
    alert('Session saved successfully!');
  };

  const handleLoad = () => {
    if (!selectedSession) return;
    
    loadSession(selectedSession);
    alert('Session loaded successfully!');
  };

  const handleDelete = (sessionId: string) => {
    if (confirm('Are you sure you want to delete this session? This action cannot be undone.')) {
      localStorage.removeItem(`bs_session_${sessionId}`);
      loadSavedSessions();
      if (selectedSession === sessionId) {
        setSelectedSession(null);
      }
    }
  };

  const handleRename = (sessionId: string, currentName: string) => {
    const newName = prompt('Enter new session name:', currentName);
    if (newName && newName.trim() && newName !== currentName) {
      const sessionKey = `bs_session_${sessionId}`;
      const sessionData = JSON.parse(localStorage.getItem(sessionKey) || '{}');
      sessionData.session.name = newName.trim();
      localStorage.setItem(sessionKey, JSON.stringify(sessionData));
      loadSavedSessions();
    }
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
      <div className="max-w-4xl mx-auto">
        <div className="card p-6 mb-6">
          <div className="flex items-center space-x-3 mb-4">
            <Save className="text-primary-600" size={32} />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Save Session</h1>
              <p className="text-gray-600">Save your current game progress</p>
            </div>
          </div>
        </div>

        {/* Current Session Info */}
        <div className="card p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Current Session</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-4">Save Options</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Session Name (optional - up to 8 characters)
              </label>
              <input
                type="text"
                maxLength={8}
                value={newSessionName}
                onChange={(e) => setNewSessionName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder={gameState.session.name}
              />
              <p className="text-xs text-gray-500 mt-1">
                Allowed characters: letters, numbers, $ & @ ! ' ` ~ _ ( ) {`{ }`} # -
              </p>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={handleSave}
                disabled={!!newSessionName && !validateSessionName(newSessionName)}
                className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Save Session
              </button>
              <button
                onClick={() => setNewSessionName('')}
                className="btn btn-secondary"
              >
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* Existing Sessions */}
        {savedSessions.length > 0 && (
          <div className="card p-6 mt-6">
            <h3 className="text-lg font-semibold mb-4">Existing Sessions</h3>
            <div className="space-y-2">
              {savedSessions.map((session) => (
                <div key={session.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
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
    <div className="max-w-6xl mx-auto">
      <div className="card p-6 mb-6">
        <div className="flex items-center space-x-3 mb-4">
          <Upload className="text-primary-600" size={32} />
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Load Session</h1>
            <p className="text-gray-600">Continue a previously saved game</p>
          </div>
        </div>
      </div>

      {savedSessions.length === 0 ? (
        <div className="card p-12 text-center">
          <Upload size={64} className="mx-auto mb-4 text-gray-300" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Saved Sessions</h3>
          <p className="text-gray-600">You don't have any saved game sessions yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Session List */}
          <div className="lg:col-span-2">
            <div className="card p-6">
              <h2 className="text-lg font-semibold mb-4">Saved Sessions ({savedSessions.length})</h2>
              
              <div className="space-y-3">
                {savedSessions.map((session) => (
                  <div
                    key={session.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-all ${
                      selectedSession === session.id
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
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
              <div className="card p-6">
                {(() => {
                  const session = savedSessions.find(s => s.id === selectedSession);
                  if (!session) return <div>Session not found</div>;

                  return (
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Session Details</h3>
                      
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
    </div>
  );
}