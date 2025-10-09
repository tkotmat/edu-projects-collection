import React, { useContext,useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { ThemeContext } from './ThemeContext';
import { getDynamicStyles } from '../assets/Slytes/dynamicStyles';

const AboutScreen = () => {
  const { colors, toggleTheme, isDark } = useContext(ThemeContext);
  const dynamicStyles = getDynamicStyles(colors);

  const fadeIn1 = useRef(new Animated.Value(0)).current;
  const fadeIn2 = useRef(new Animated.Value(0)).current;
  const fadeIn3 = useRef(new Animated.Value(0)).current;
  const fadeIn4 = useRef(new Animated.Value(0)).current;
  const fadeIn5 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
  Animated.timing(fadeIn1, {
    toValue: 1,
    duration: 1000,
    useNativeDriver: true,
  }).start();
  Animated.timing(fadeIn2, {
    toValue: 1,
    duration: 1000,
    delay: 500,
    useNativeDriver: true,
  }).start();
  Animated.timing(fadeIn3, {
    toValue: 1,
    duration: 1000,
    delay: 1000,
    useNativeDriver: true,
  }).start();
  Animated.timing(fadeIn4, {
    toValue: 1,
    duration: 1000,
    delay: 1500,
    useNativeDriver: true,
  }).start();
    Animated.timing(fadeIn5, {
    toValue: 1,
    duration: 1000,
    delay: 2000,
    useNativeDriver: true,
  }).start();
}, []);

  return (
    <View style={dynamicStyles.container}>
      <Animated.View style={[dynamicStyles.section, { opacity: fadeIn1 }]}>
        <View style={dynamicStyles.row}>
          <Text style={dynamicStyles.icon}>💡</Text>
          <Text style={dynamicStyles.subHeading}>Наша історія</Text>
        </View>
        <Text style={dynamicStyles.infoText}>
          Ми — команда захоплених розробників, яка створює прості та зручні мобільні застосунки.
        </Text>
      </Animated.View>

      <Animated.View style={[dynamicStyles.section, { opacity: fadeIn2 }]}>
        <View style={dynamicStyles.row}>
          <Text style={dynamicStyles.icon}>🚀</Text>
          <Text style={dynamicStyles.subHeading}>Наша місія</Text>
        </View>
        <Text style={dynamicStyles.infoText}>
          Наша мета — створювати застосунки, що вирішують реальні проблеми та полегшують життя.
        </Text>
      </Animated.View>

      <Animated.View style={[dynamicStyles.section, { opacity: fadeIn3 }]}>
        <View style={dynamicStyles.row}>
          <Text style={dynamicStyles.icon}>🎯</Text>
          <Text style={dynamicStyles.subHeading}>Наш підхід</Text>
        </View>
        <Text style={dynamicStyles.infoText}>
          Ми зосереджуємося на якості, продуктивності та відгуках користувачів при розробці кожного проєкту.
        </Text>
      </Animated.View>

      <Animated.View style={[dynamicStyles.section, { opacity: fadeIn4 }]}>
        <View style={dynamicStyles.row}>
          <Text style={dynamicStyles.icon}>🤝</Text>
          <Text style={dynamicStyles.subHeading}>Зв'язок з нами</Text>
        </View>
        <Text style={dynamicStyles.infoText}>
          Ми відкриті до співпраці та пропозицій. Зв’яжіться з нами, щоб обговорити ідеї чи залишити відгук.
        </Text>
      </Animated.View>

      <Animated.View style={[dynamicStyles.themeIcon, { opacity: fadeIn5 }]}>
        <TouchableOpacity onPress={toggleTheme}>
          <Text style={dynamicStyles.themeIconText}>{isDark ? "☀️" : "🌙"}</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

export default AboutScreen;
