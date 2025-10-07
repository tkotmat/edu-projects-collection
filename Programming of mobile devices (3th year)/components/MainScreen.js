import React, { useContext, useState, useEffect, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, Animated } from 'react-native';
import { ThemeContext } from './ThemeContext';
import { getDynamicStyles } from '../assets/Slytes/dynamicStyles';

const MainScreen = () => {
  const { colors, toggleTheme, isDark } = useContext(ThemeContext);
  const dynamicStyles = getDynamicStyles(colors);

  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [result, setResult] = useState('');
  const [lastResult, setLastResult] = useState('');
  const [lastTime, setLastTime] = useState(''); 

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


  function handleSum() {
  const numA = parseFloat(a) || 0;
  const numB = parseFloat(b) || 0;
  const sum = numA * numB;

  if (result !== '') {
    setLastResult(result);
    setLastTime(new Date().toLocaleString());
  }

  setResult(sum.toString());

  const currentTime = new Date().toLocaleString();
  setLastTime(currentTime);
}

  return (
    <View style={dynamicStyles.container}>
      <Animated.View style={[dynamicStyles.section, { opacity: fadeIn1 }]}>
        <View style={dynamicStyles.row}>
          <Text style={dynamicStyles.icon}>🔥</Text>
          <Text style={dynamicStyles.heading}>Топчік додаток</Text>
        </View>
      </Animated.View>

      <Animated.View style={[dynamicStyles.section, { opacity: fadeIn2 }]}>
        <View style={dynamicStyles.row}>
          <Text style={dynamicStyles.icon}>🛠️</Text>
          <Text style={dynamicStyles.subHeading}>інформації</Text>
        </View>
        <Text style={dynamicStyles.infoText}>
          найбожевільніше і найпотужніше множення двох чисел
        </Text>
      </Animated.View>

      <Animated.View style={[dynamicStyles.section,{ opacity: fadeIn3 }]}>
        <View style={dynamicStyles.row}>
          <Text style={dynamicStyles.icon}>🔣</Text>
          <Text style={dynamicStyles.subHeading}>Вхідні дані</Text>
        </View>
        <View style={dynamicStyles.row}>
          <TextInput
            style={dynamicStyles.input}
            placeholder="Число A"
            placeholderTextColor={colors.placeholder}
            keyboardType="numeric"
            value={a}
            onChangeText={setA}
          />
          <TextInput
            style={dynamicStyles.input}
            placeholder="Число B"
            placeholderTextColor={colors.placeholder}
            keyboardType="numeric"
            value={b}
            onChangeText={setB}
          />
        </View>
      </Animated.View>

      <Animated.View style={[dynamicStyles.section, { opacity: fadeIn4 }]}>
        <View style={dynamicStyles.row}>
          <Text style={dynamicStyles.icon}>⚙</Text>
          <Text style={dynamicStyles.subHeading}>Actions</Text>
        </View>
        <TouchableOpacity style={dynamicStyles.button} onPress = {handleSum}>
          <Text style={dynamicStyles.buttonText}>Процесс</Text>
        </TouchableOpacity>
      </Animated.View>

      <Animated.View style={[dynamicStyles.section, { opacity: fadeIn5 }]}>
        <View style={dynamicStyles.row}>
          <Text style={dynamicStyles.icon}>🔔</Text>
          <Text style={dynamicStyles.subHeading}>Вихідні дані</Text>
        </View>
        <Text style={dynamicStyles.infoText}>
          {result !== '' ? `Результат: ${result}` : 'Результату ще немає.'}
        </Text>
        <Text style={dynamicStyles.infoText}>
          {lastResult !== "" ? `Останній результат: ${lastResult} в ${lastTime}` : ""}
        </Text>
      </Animated.View>
      <Animated.View style={[dynamicStyles.themeIcon, { opacity: fadeIn5 }]}>
        <TouchableOpacity onPress={toggleTheme}>
          <Text style={dynamicStyles.themeIconText}>{isDark ? "☀️" : "🌙"}</Text>
        </TouchableOpacity>
      </Animated.View>;

    </View>
  );
};

export default MainScreen;
