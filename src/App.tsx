import { Routes, Route } from 'react-router-dom';
import { GameProvider } from './context/GameContext';
import { TutorialProvider } from './context/TutorialContext';
import MainMenu from './components/MainMenu';
import StartupScreen from './components/StartupScreen';
import DecisionScreen from './components/DecisionScreen';
import ReportsScreen from './components/ReportsScreen';
import JournalScreen from './components/JournalScreen';
import MemosScreen from './components/MemosScreen';
import SaveLoadScreen from './components/SaveLoadScreen';
import ProFormaScreen from './components/ProFormaScreen';
import HelpScreen from './components/HelpScreen';
import RetireScreen from './components/RetireScreen';
import GameLayout from './components/GameLayout';

function App() {
  return (
    <TutorialProvider>
      <GameProvider>
        <div className="game-screen">
          <Routes>
            <Route path="/" element={<StartupScreen />} />
            <Route path="/help" element={<HelpScreen standalone={true} />} />
            <Route path="/game" element={<GameLayout />}>
              <Route index element={<MainMenu />} />
              <Route path="decisions" element={<DecisionScreen />} />
              <Route path="proforma" element={<ProFormaScreen />} />
              <Route path="reports" element={<ReportsScreen />} />
              <Route path="journal" element={<JournalScreen />} />
              <Route path="memos" element={<MemosScreen />} />
              <Route path="help" element={<HelpScreen standalone={false} />} />
              <Route path="save" element={<SaveLoadScreen mode="save" />} />
              <Route path="load" element={<SaveLoadScreen mode="load" />} />
              <Route path="retire" element={<RetireScreen />} />
            </Route>
          </Routes>
        </div>
      </GameProvider>
    </TutorialProvider>
  );
}

export default App;