import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';
import '../models/credit_card_model.dart';
import 'package:logger/logger.dart';

var logger = Logger();

class CreditCardService {
  static const String _baseUrl = 'https://fakerapi.it/api/v2/creditCards';
  static const String _cacheKey = 'cached_credit_cards';
  static const String _cacheTimeKey = 'credit_cards_cache_time';
  static const int _cacheValidityMinutes = 60;

  Future<List<CreditCard>> fetchCreditCards({
    int quantity = 5,
    bool forceRefresh = false,
  }) async {
    if (!forceRefresh) {
      final cachedCards = await _getCachedCards();
      if (cachedCards != null) {
        return cachedCards;
      }
    }

    try {
      final response = await http.get(
        Uri.parse('$_baseUrl?_quantity=$quantity'),
      );

      if (response.statusCode == 200) {
        final Map<String, dynamic> jsonData = json.decode(response.body);
        final List<dynamic> cardsData = jsonData['data'];

        final cards = cardsData
            .map((cardJson) => CreditCard.fromJson(cardJson))
            .toList();

        await _cacheCards(cards);

        return cards;
      } else {
        throw Exception('Помилка завантаження даних: ${response.statusCode}');
      }
    } catch (e) {
      throw Exception('Помилка підключення: $e');
    }
  }

  Future<void> _cacheCards(List<CreditCard> cards) async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final cardsJson = cards.map((card) => card.toJson()).toList();

      await prefs.setString(_cacheKey, json.encode(cardsJson));
      await prefs.setInt(_cacheTimeKey, DateTime.now().millisecondsSinceEpoch);
    } catch (e) {
      logger.e('Помилка кешування: $e');
    }
  }

  Future<List<CreditCard>?> _getCachedCards() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final cachedData = prefs.getString(_cacheKey);
      final cacheTime = prefs.getInt(_cacheTimeKey);

      if (cachedData == null || cacheTime == null) {
        return null;
      }

      final cacheAge = DateTime.now().millisecondsSinceEpoch - cacheTime;
      final cacheValidityMs = _cacheValidityMinutes * 60 * 1000;

      if (cacheAge > cacheValidityMs) {
        return null;
      }

      final List<dynamic> cardsData = json.decode(cachedData);
      return cardsData
          .map((cardJson) => CreditCard.fromJson(cardJson))
          .toList();
    } catch (e) {
      logger.e('Помилка отримання кешу: $e');
      return null;
    }
  }

  Future<void> clearCache() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.remove(_cacheKey);
      await prefs.remove(_cacheTimeKey);
    } catch (e) {
      logger.e('Помилка очищення кешу: $e');
    }
  }

  Future<bool> isCacheValid() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final cacheTime = prefs.getInt(_cacheTimeKey);

      if (cacheTime == null) {
        return false;
      }

      final cacheAge = DateTime.now().millisecondsSinceEpoch - cacheTime;
      final cacheValidityMs = _cacheValidityMinutes * 60 * 1000;

      return cacheAge <= cacheValidityMs;
    } catch (e) {
      return false;
    }
  }
}
