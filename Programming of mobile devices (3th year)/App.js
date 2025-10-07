import React from 'react';
import { Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import MainScreen from './components/MainScreen';
import AboutScreen from './components/AboutScreen';
import { ThemeProvider, ThemeContext } from './components/ThemeContext';
import InfoScreen from './components/GetInfoFromApi';
import PhoneSensors from './components/PhoneSensors';
import DiceGame from './components/DiceGame';

// Импортируем компонент генерации простых чисел
import PrimeGenerator from './components/PrimeGenerator';

const Tab = createBottomTabNavigator();

const App = () => {
  return (
    <ThemeProvider>
      <NavigationContainer>
        <ThemeContext.Consumer>
          {({ colors }) => (
            <Tab.Navigator
              initialRouteName="Main"
              screenOptions={({ route }) => ({
                tabBarIcon: ({ color, size }) => {
                  let iconName;

                  if (route.name === "Main") {
                    iconName = "home";
                  } else if (route.name === "About") {
                    iconName = "information-circle";
                  } else if (route.name === "Info") {
                    iconName = "cloud-outline";
                  } else if (route.name === "Sensors") {
                    iconName = "speedometer-outline";
                  } else if (route.name === "DiceGame") {
                    iconName = "dice-outline";
                  } else if (route.name === "Primes") {
                    iconName = "calculator-outline";
                  }

                  return <Ionicons name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: "#007AFF",
                tabBarInactiveTintColor: "gray",
                tabBarStyle: {
                  backgroundColor: colors.background,
                },
                headerStyle: {
                  backgroundColor: colors.background,
                },
                headerTintColor: colors.text,
              })}
            >
              <Tab.Screen
                name="Main"
                component={MainScreen}
                options={{ title: "Головна" }}
              />
              <Tab.Screen
                name="About"
                component={AboutScreen}
                options={{ title: "Про додаток" }}
              />
              <Tab.Screen
                name="Info"
                component={InfoScreen}
                options={{ title: "Інформація" }}
              />
              {Platform.OS !== 'web' && (
                <Tab.Screen
                  name="Sensors"
                  component={PhoneSensors}
                  options={({ route }) => ({
                    title: "Датчики телефону",
                    tabBarStyle: { backgroundColor: colors.background },
                    headerStyle: { backgroundColor: colors.background },
                    headerTintColor: colors.text,                        
                  })}
                />
              )}
              <Tab.Screen
                name="DiceGame"
                component={DiceGame}
                options={{ title: "Гра в кості" }}
              />
              <Tab.Screen
                name="Primes"
                component={PrimeGenerator}
                options={{ title: "Прості числа" }}
              />
            </Tab.Navigator>
          )}
        </ThemeContext.Consumer>
      </NavigationContainer>
    </ThemeProvider>
  );
};

export default App;
