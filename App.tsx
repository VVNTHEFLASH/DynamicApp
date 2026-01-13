/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

// import { NewAppScreen } from '@react-native/new-app-screen';
import React, { useState } from 'react';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import Home from './src/views/home/home';
import Form from './src/views/form/form';

function App() {
  const isDarkMode = useColorScheme() !== 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

export const EnumViews = {
  HOME: "home",
  FORM: "form",
  TABLE: "table",
  MODAL: "modal",
} as const;

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  const [currentView, setCurrentView] = useState<typeof EnumViews[keyof typeof EnumViews]>(EnumViews.HOME);

  const renderView = () => {
    switch (currentView) {
      case EnumViews.HOME:
        return <Home setCurrentView={setCurrentView} />;
      case EnumViews.FORM:
        return <Form setCurrentView={setCurrentView} />;
        default: return null;
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* <NewAppScreen
        templateFileName="App.tsx"
        safeAreaInsets={safeAreaInsets}
      /> */}
      {renderView()}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
