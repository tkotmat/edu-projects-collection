import React, { useState, useContext, useEffect } from 'react';
import { View, Text, Button, StyleSheet, ActivityIndicator, Image, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThemeContext } from './ThemeContext';
import { stylesInfoWindown } from '../assets/Slytes/danamicStylesInfoWindown';

const imageUrls = [
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScKH2K_BDLFQC-T6SSP_2fGPBw0P0GM44cYckXqAr-_VcdKEUT9-1kKDLQXGhP0PD-Kk4&usqp=CAU',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSs3ZP94UCAf_ddHfgtfQaP1HpO99ej8HQs3xBZCsJ01nB9eONqgtTK8T_cA8NSsmTGsCo&usqp=CAU',
  'https://cdn.pixabay.com/photo/2017/08/14/14/38/bitcoin-2640692_1280.png',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMnCSSNj6-k-rwDhoFP3VnBV06LIzvHy4CZA&s',
];

const STORAGE_KEY = 'BTC_DATA';

const GetInfoFromApi = () => {
  const { colors, toggleTheme, isDark } = useContext(ThemeContext);
  const dynamicStyles = stylesInfoWindown(colors);

  const [price, setPrice] = useState(null);
  const [change, setChange] = useState(null);
  const [percent, setPercent] = useState(null);
  const [volume, setVolume] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);

  useEffect(() => {
    console.log('🔄 useEffect: спроба завантаження кешу...');
    loadCachedData();
  }, []);

  const loadCachedData = async () => {
    try {
      const cached = await AsyncStorage.getItem(STORAGE_KEY);
      console.log('📦 Кешовані дані:', cached);
      if (cached) {
        const data = JSON.parse(cached);
        console.log('✅ Розпарсені кешовані дані:', data);
        setPrice(data.price);
        setChange(data.change);
        setPercent(data.percent);
        setVolume(data.volume);
        setLastUpdate(data.lastUpdate);
        setImage(data.image);
      }
    } catch (e) {
      console.log('❌ Помилка при завантаженні кешу:', e);
    }
  };

  async function getCryptoData() {
    console.log('🌐 Отримання даних з API...');
    setLoading(true);
    try {
      const response = await fetch(
        'https://min-api.cryptocompare.com/data/pricemultifull?fsyms=BTC&tsyms=USD'
      );
      const json = await response.json();
      console.log('📡 Отримано JSON з API:', json);

      const data = json.DISPLAY.BTC.USD;
      console.log('💰 Дані про BTC:', data);

      const randomIndex = Math.floor(Math.random() * imageUrls.length);
      const imageUrl = imageUrls[randomIndex];
      console.log('🖼️ Випадкове зображення:', imageUrl);

      setPrice(data.PRICE);
      setChange(data.CHANGE24HOUR);
      setPercent(data.CHANGEPCT24HOUR);
      setVolume(data.VOLUME24HOUR);
      setLastUpdate(data.LASTUPDATE);
      setImage(imageUrl);

      const toCache = {
        price: data.PRICE,
        change: data.CHANGE24HOUR,
        percent: data.CHANGEPCT24HOUR,
        volume: data.VOLUME24HOUR,
        lastUpdate: data.LASTUPDATE,
        image: imageUrl,
      };
      console.log('📥 Дані для кешування:', toCache);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(toCache));

    } catch (error) {
      console.log('❌ Помилка при завантаженні API:', error);
      setPrice('Помилка');
      setChange(null);
      setPercent(null);
      setVolume(null);
      setLastUpdate(null);
      setImage(null);
    } finally {
      setLoading(false);
      console.log('✅ Завершено завантаження даних');
    }
  }

  async function clearCachedData() {
    try {
      console.log('🧹 Очищення кешу...');
      await AsyncStorage.removeItem(STORAGE_KEY);
      setPrice(null);
      setChange(null);
      setPercent(null);
      setVolume(null);
      setLastUpdate(null);
      setImage(null);
      console.log('✅ Кеш очищено');
    } catch (e) {
      console.log('❌ Помилка при очищенні кешу:', e);
    }
  }

  return (
    <View style={dynamicStyles.container}>
      <Text style={dynamicStyles.title}>💰 BTC → USD</Text>
      {loading ? (
        <ActivityIndicator size="large" color="#555" />
      ) : (
        <>
          {price && <Text style={dynamicStyles.price}>Ціна: {price}</Text>}
          {change && <Text style={dynamicStyles.colorText}>Зміна (24ч): {change} ({percent}%)</Text>}
          {volume && <Text style={dynamicStyles.colorText}>Обʼєм: {volume} BTC</Text>}
          {lastUpdate && <Text style={dynamicStyles.colorText}>Оновлено: {lastUpdate}</Text>}
          {image && <Image source={{ uri: image }} style={dynamicStyles.image} />}
        </>
      )}
      <View style={dynamicStyles.button}>
        <Button title="Оновити курс" onPress={() => {
          console.log('🔘 Кнопка "Оновити курс" натиснута');
          getCryptoData();
        }} />
      </View>
      <View style={dynamicStyles.button}>
        <Button title="Скинути дані" onPress={() => {
          console.log('🔘 Кнопка "Скинути дані" натиснута');
          clearCachedData();
        }} color="red" />
      </View>
      <View style={dynamicStyles.themeIcon}>
        <TouchableOpacity onPress={() => {
          console.log('🎨 Перемикання теми');
          toggleTheme();
        }}>
          <Text style={dynamicStyles.themeIconText}>{isDark ? "☀️" : "🌙"}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default GetInfoFromApi;
