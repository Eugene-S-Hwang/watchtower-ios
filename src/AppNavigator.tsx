import React, { useState } from 'react';
import { View } from 'react-native';
import { ThemeProvider } from './context/ThemeContext';
import { CameraDetailScreen } from './screens/CameraDetailScreen';
import { CameraGridScreen } from './screens/CameraGridScreen';
import { LoginScreen } from './screens/LoginScreen';

type Route = { name: 'login' } | { name: 'grid' } | { name: 'camera'; id: string };

export function AppNavigator() {
  const [route, setRoute] = useState<Route>({ name: 'login' });

  return (
    <ThemeProvider>
      <View style={{ flex: 1 }}>
        {route.name === 'login' && (
          <LoginScreen onSignIn={() => setRoute({ name: 'grid' })} />
        )}
        {route.name === 'grid' && (
          <CameraGridScreen
            onLogout={() => setRoute({ name: 'login' })}
            onOpenRoom={(id) => setRoute({ name: 'camera', id })}
          />
        )}
        {route.name === 'camera' && (
          <CameraDetailScreen cameraId={route.id} onBack={() => setRoute({ name: 'grid' })} />
        )}
      </View>
    </ThemeProvider>
  );
}
