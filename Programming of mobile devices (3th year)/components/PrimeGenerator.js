import React, { useState, useContext, useRef, useEffect } from 'react';
import { View, Text, Button, FlatList, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { ThemeContext } from './ThemeContext';
import { getDynamicStyles } from '../assets/Slytes/dynamicStyles';

// Функция для проверки, является ли число простым
const isPrime = (num) => {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
};

const PrimeGenerator = () => {
  const { colors, toggleTheme, isDark } = useContext(ThemeContext);
  const dynamicStyles = getDynamicStyles(colors);

  const [primes, setPrimes] = useState([]);
  const [currentNumber, setCurrentNumber] = useState(2);

  const fadeIn = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeIn, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  const generateNextPrime = () => {
    let num = currentNumber;
    while (!isPrime(num)) {
      num++;
    }
    setPrimes([...primes, num]);
    setCurrentNumber(num + 1);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Button title="Згенерувати наступне просте число" onPress={generateNextPrime} />
      <FlatList
        data={primes}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <Text style={[styles.primeItem, { color: colors.text }]}>{item}</Text>
        )}
      />
      
      <Animated.View style={[dynamicStyles.themeIcon, { opacity: fadeIn }]}>
        <TouchableOpacity onPress={toggleTheme}>
          <Text style={dynamicStyles.themeIconText}>{isDark ? "☀️" : "🌙"}</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  primeItem: {
    fontSize: 24,
    marginVertical: 4,
  },
});

export default PrimeGenerator;