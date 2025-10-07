import React, { useState, useContext, useRef, useEffect } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { ThemeContext } from './ThemeContext';
import { getDynamicStyles } from '../assets/Slytes/dynamicStyles';

const DiceGame = () => {
  const { colors, toggleTheme, isDark } = useContext(ThemeContext);
  const dynamicStyles = getDynamicStyles(colors);

  // Состояния для хранения результатов двух костей
  const [dice1, setDice1] = useState(1);
  const [dice2, setDice2] = useState(1);

  const fadeIn = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeIn, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  // Функция для броска костей
  const rollDice = () => {
    setDice1(Math.floor(Math.random() * 6) + 1);
    setDice2(Math.floor(Math.random() * 6) + 1);
  };

  // Путь к изображению для каждой из сторон кости
  const getDiceImage = (diceNumber) => {
    switch (diceNumber) {
      case 1:
        return require('../assets/dice/dice1.png');
      case 2:
        return require('../assets/dice/dice2.png');
      case 3:
        return require('../assets/dice/dice3.png');
      case 4:
        return require('../assets/dice/dice4.png');
      case 5:
        return require('../assets/dice/dice5.png');
      case 6:
        return require('../assets/dice/dice6.png');
      default:
        return require('../assets/dice/dice1.png');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>Игра в кости</Text>
      
      <View style={styles.diceContainer}>
        <Image style={styles.dice} source={getDiceImage(dice1)} />
        <Image style={styles.dice} source={getDiceImage(dice2)} />
      </View>

      <Text style={[styles.rollResult, { color: colors.text }]}>Результат броска:</Text>
      <Text style={[styles.diceResult, { color: colors.text }]}>Кость 1: {dice1}</Text>
      <Text style={[styles.diceResult, { color: colors.text }]}>Кость 2: {dice2}</Text>

      <TouchableOpacity style={styles.button} onPress={rollDice}>
        <Text style={styles.buttonText}>Бросить кости</Text>
      </TouchableOpacity>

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
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  diceContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  dice: {
    width: 100,
    height: 100,
    margin: 10,
  },
  rollResult: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 10,
  },
  diceResult: {
    fontSize: 22,
    margin: 5,
    fontWeight: '500',
  },
  button: {
    backgroundColor: '#1a73e8',
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
    width: 200,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default DiceGame;