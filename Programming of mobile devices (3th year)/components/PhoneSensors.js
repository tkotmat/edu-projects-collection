import React, { useEffect, useState, useContext, useRef } from 'react';
import { View, Text, Button, StyleSheet, Alert, TouchableOpacity, Animated } from 'react-native';
import { Camera } from 'expo-camera';
import { Accelerometer, Gyroscope, LightSensor } from 'expo-sensors';
import * as Location from 'expo-location';
import { ThemeContext } from './ThemeContext';
import { getDynamicStyles } from '../assets/Slytes/dynamicStyles';

const ProneSensors = () => {
  const { colors, toggleTheme, isDark } = useContext(ThemeContext);
  const dynamicStyles = getDynamicStyles(colors);

  const [hasCameraPermission, setHasCameraPermission] = useState(false);
  const [hasMicPermission, setHasMicPermission] = useState(false);
  const [location, setLocation] = useState(null);
  const [accelData, setAccelData] = useState(null);
  const [gyroData, setGyroData] = useState(null);
  const [lightData, setLightData] = useState(null);

  const fadeIn = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeIn, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  const checkPermissions = async () => {
    try {
      const cameraStatus = await Camera.requestCameraPermissionsAsync();
      setHasCameraPermission(cameraStatus.status === "granted");

      const micStatus = cameraStatus.status === "granted";
      setHasMicPermission(micStatus);

      const locationStatus = await Location.requestForegroundPermissionsAsync();
      if (locationStatus.status === "granted") {
        const { coords } = await Location.getCurrentPositionAsync({
          enableHighAccuracy: true,
        });
        setLocation(coords);
      } else {
        Alert.alert("Permission Error", "📍 Доступ до геолокації заборонено");
      }
    } catch (error) {
      console.error("Permission Error:", error);
    }
  };

  useEffect(() => {
    const accelSubscription = Accelerometer.addListener((data) => {
      setAccelData(data);
    });
    Accelerometer.setUpdateInterval(100);
    return () => {
      accelSubscription.remove();
    };
  }, []);

  useEffect(() => {
    const gyroSubscription = Gyroscope.addListener((data) => {
      setGyroData(data);
    });
    Gyroscope.setUpdateInterval(100);
    return () => {
      gyroSubscription.remove();
    };
  }, []);

  useEffect(() => {
    const lightSubscription = LightSensor.addListener((data) => {
      setLightData(data);
    });
    LightSensor.setUpdateInterval(1000);
    return () => {
      lightSubscription.remove();
    };
  }, []);

  useEffect(() => {
    checkPermissions();
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>📲 Доступ до пристроїв</Text>

      {hasCameraPermission ? (
        <View style={styles.camera}>
          <Text style={styles.infoText}>📷 Камера активна</Text>
        </View>
      ) : (
        <Text style={[styles.infoText, { color: colors.text }]}>❌ Доступ до камери заборонено</Text>
      )}

      {hasMicPermission ? (
        <Text style={[styles.infoText, { color: colors.text }]}>🎤 Мікрофон активний</Text>
      ) : (
        <Text style={[styles.infoText, { color: colors.text }]}>❌ Доступ до мікрофону заборонено</Text>
      )}

      {location ? (
        <Text style={[styles.infoText, { color: colors.text }]}>
          📍 GPS: {location.latitude}, {location.longitude}
        </Text>
      ) : (
        <Text style={[styles.infoText, { color: colors.text }]}>❌ Не вдалося отримати GPS</Text>
      )}

      {accelData ? (
        <Text style={[styles.infoText, { color: colors.text }]}>
          📈 Акселерометр: X={accelData.x.toFixed(2)} Y={accelData.y.toFixed(2)} Z={accelData.z.toFixed(2)}
        </Text>
      ) : (
        <Text style={[styles.infoText, { color: colors.text }]}>❌ Не вдалося отримати дані акселерометра</Text>
      )}

      {gyroData ? (
        <Text style={[styles.infoText, { color: colors.text }]}>
          🌀 Гіроскоп: X={gyroData.x.toFixed(2)} Y={gyroData.y.toFixed(2)} Z={gyroData.z.toFixed(2)}
        </Text>
      ) : (
        <Text style={[styles.infoText, { color: colors.text }]}>❌ Не вдалося отримати дані гіроскопа</Text>
      )}

      {lightData ? (
        <Text style={[styles.infoText, { color: colors.text }]}>
          💡 Освітленість: {lightData.illuminance.toFixed(2)} lx
        </Text>
      ) : (
        <Text style={[styles.infoText, { color: colors.text }]}>❌ Не вдалося отримати дані освітленості</Text>
      )}

      <Button title="🔄 Перевірити доступ" onPress={checkPermissions} />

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
    justifyContent: "center",
    alignItems: "center",
  },
  title: { 
    fontSize: 24, 
    fontWeight: "bold", 
    marginBottom: 30 
  },
  infoText: { 
    fontSize: 16, 
    marginVertical: 5 
  },
  camera: {
    width: "100%",
    height: 300,
    marginVertical: 20,
    backgroundColor: "#000",
  },
});

export default ProneSensors;