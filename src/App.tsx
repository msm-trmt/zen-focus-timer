import { useEffect } from 'react';
import { useTimer } from './hooks/useTimer';
import { Layout } from './components/layout/Layout';
import { TimerDisplay } from './components/features/TimerDisplay';
import { Controls } from './components/features/Controls';
import { playZenBell, sendNotification, requestNotificationPermission } from './utils/sounds';

function App() {
  const { timeLeft, isActive, mode, toggleTimer, resetTimer, switchMode } = useTimer({
    initialFocusTime: 25 * 60,
    initialBreakTime: 5 * 60,
    onTimerComplete: () => {
      playZenBell();
      const message = mode === 'focus'
        ? "Focus session complete. Time to rest."
        : "Break is over. Ready to focus?";
      sendNotification("Zen Focus Timer", message);
    }
  });

  const totalTime = mode === 'focus' ? 25 * 60 : 5 * 60;

  useEffect(() => {
    // Request permission on mount (or maybe on first interaction)
    requestNotificationPermission();
  }, []);

  return (
    <Layout mode={mode}>
      <header className="absolute top-8 w-full flex justify-center opacity-70">
        <h1 className="text-xl font-medium tracking-widest text-zen-800 uppercase">Zen Focus</h1>
      </header>

      <main className="flex flex-col items-center justify-center w-full flex-1">
        <TimerDisplay
          timeLeft={timeLeft}
          mode={mode}
          totalTime={totalTime}
          isActive={isActive}
        />

        <Controls
          isActive={isActive}
          onToggle={toggleTimer}
          onReset={resetTimer}
          mode={mode}
          onSwitchMode={switchMode}
        />
      </main>

      <footer className="absolute bottom-4 text-xs text-zen-800/40 tracking-widest">
        breathe in · breathe out
      </footer>
    </Layout>
  );
}

export default App;
