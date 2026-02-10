import { useState } from 'react';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import DeviceDiscoveryScreen from './screens/DeviceDiscoveryScreen';
import PairingScreen from './screens/PairingScreen';
import RemoteControlScreen from './screens/RemoteControlScreen';
import LoginButton from './components/LoginButton';
import ProfileSetup from './components/ProfileSetup';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useGetCallerUserProfile } from './hooks/useQueries';
import { Tv, Radio, Gamepad2 } from 'lucide-react';

type Screen = 'discovery' | 'pairing' | 'remote';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('discovery');
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();

  const isAuthenticated = !!identity;
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  if (showProfileSetup) {
    return (
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
        <div className="min-h-screen bg-background">
          <ProfileSetup />
        </div>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <div className="min-h-screen bg-background flex flex-col">
        {/* Header */}
        <header className="border-b border-border/40 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                  <Tv className="w-6 h-6 text-accent-foreground" />
                </div>
                <div>
                  <h1 className="text-xl font-bold tracking-tight">Project Larry</h1>
                  <p className="text-xs text-muted-foreground">TV Remote Control</p>
                </div>
              </div>
              <LoginButton />
            </div>
          </div>
        </header>

        {/* Navigation Tabs */}
        <nav className="border-b border-border/40 bg-card/30">
          <div className="container mx-auto px-4">
            <div className="flex gap-1">
              <button
                onClick={() => setCurrentScreen('discovery')}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors relative ${
                  currentScreen === 'discovery'
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Radio className="w-4 h-4" />
                Discovery
                {currentScreen === 'discovery' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />
                )}
              </button>
              <button
                onClick={() => setCurrentScreen('pairing')}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors relative ${
                  currentScreen === 'pairing'
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Tv className="w-4 h-4" />
                Pairing
                {currentScreen === 'pairing' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />
                )}
              </button>
              <button
                onClick={() => setCurrentScreen('remote')}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors relative ${
                  currentScreen === 'remote'
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Gamepad2 className="w-4 h-4" />
                Remote
                {currentScreen === 'remote' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />
                )}
              </button>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 container mx-auto px-4 py-6">
          {currentScreen === 'discovery' && <DeviceDiscoveryScreen />}
          {currentScreen === 'pairing' && <PairingScreen />}
          {currentScreen === 'remote' && <RemoteControlScreen />}
        </main>

        {/* Footer */}
        <footer className="border-t border-border/40 bg-card/30 py-6 mt-auto">
          <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
            © 2026. Built with ❤️ using{' '}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-accent transition-colors font-medium"
            >
              caffeine.ai
            </a>
          </div>
        </footer>

        <Toaster />
      </div>
    </ThemeProvider>
  );
}

export default App;
