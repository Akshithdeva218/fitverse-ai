
import React, { useState, useMemo } from 'react';
import { Screen } from './types';
import Welcome from './pages/Welcome';
import Chat from './pages/Chat';
import Profile from './pages/Profile';
import Activity from './pages/Activity';
import Plans from './pages/Plans';
import Progress from './pages/Progress';
import Settings from './pages/Settings';
import Header from './components/Header';
import { UserProvider } from './context/UserContext';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.Welcome);

  const activeScreen = useMemo(() => {
    switch (currentScreen) {
      case Screen.Chat:
        return <Chat />;
      case Screen.Profile:
        return <Profile />;
      case Screen.Activity:
        return <Activity />;
      case Screen.Plans:
        return <Plans />;
      case Screen.Progress:
        return <Progress />;
      case Screen.Settings:
        return <Settings />;
      case Screen.Welcome:
      default:
        return <Welcome onGetStarted={() => setCurrentScreen(Screen.Chat)} />;
    }
  }, [currentScreen]);

  return (
    <UserProvider>
      <div className="min-h-screen w-full bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 text-white font-sans flex flex-col">
        {currentScreen !== Screen.Welcome && <Header currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />}
        <main className="flex-grow flex flex-col p-4 md:p-6">
          {activeScreen}
        </main>
      </div>
    </UserProvider>
  );
};

export default App;
