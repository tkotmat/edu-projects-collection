import 'package:flutter/material.dart';
import 'package:flutter/foundation.dart' show kIsWeb;
import 'dart:io' show Platform;
import 'package:camera/camera.dart';
import 'quadratic_calculator_screen.dart';
import 'about_screen.dart';
import 'credit_cards_screen.dart';
import 'camera_screen.dart';

class HomeScreen extends StatefulWidget {
  final CameraDescription? camera;

  const HomeScreen({super.key, this.camera});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  int _currentIndex = 0;

  late final List<Widget> _screens;
  late final List<BottomNavigationBarItem> _navItems;

  @override
  void initState() {
    super.initState();

    if (_isMobilePlatform() && widget.camera != null) {
      _screens = [
        const QuadraticCalculator(),
        const CreditCardsScreen(),
        CameraScreen(camera: widget.camera!),
        const AboutScreen(),
      ];

      _navItems = const [
        BottomNavigationBarItem(
          icon: Icon(Icons.calculate),
          label: 'Калькулятор',
        ),
        BottomNavigationBarItem(icon: Icon(Icons.credit_card), label: 'Картки'),
        BottomNavigationBarItem(icon: Icon(Icons.camera_alt), label: 'Камера'),
        BottomNavigationBarItem(icon: Icon(Icons.person), label: 'Про автора'),
      ];
    } else {
      _screens = [
        const QuadraticCalculator(),
        const CreditCardsScreen(),
        const AboutScreen(),
      ];

      _navItems = const [
        BottomNavigationBarItem(
          icon: Icon(Icons.calculate),
          label: 'Калькулятор',
        ),
        BottomNavigationBarItem(icon: Icon(Icons.credit_card), label: 'Картки'),
        BottomNavigationBarItem(icon: Icon(Icons.person), label: 'Про автора'),
      ];
    }
  }

  bool _isMobilePlatform() {
    if (kIsWeb) return false;

    try {
      return Platform.isAndroid || Platform.isIOS;
    } catch (e) {
      return false;
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: _screens[_currentIndex],
      bottomNavigationBar: BottomNavigationBar(
        currentIndex: _currentIndex,
        onTap: (index) {
          setState(() {
            _currentIndex = index;
          });
        },
        items: _navItems,
        selectedItemColor: Colors.deepPurple,
        unselectedItemColor: Colors.grey,
        type: BottomNavigationBarType.fixed,
      ),
    );
  }
}