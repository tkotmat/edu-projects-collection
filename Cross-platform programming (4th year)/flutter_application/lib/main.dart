import 'package:flutter/material.dart';
import 'package:flutter/foundation.dart' show kIsWeb;
import 'dart:io' show Platform;
import 'package:camera/camera.dart';
import 'screens/home_screen.dart';
import 'package:logger/logger.dart';

var logger = Logger();

void main() async {
  WidgetsFlutterBinding.ensureInitialized();

  CameraDescription? firstCamera;

  if (!kIsWeb && _isMobilePlatform()) {
    try {
      final cameras = await availableCameras();
      firstCamera = cameras.isNotEmpty ? cameras.first : null;
      logger.i('Камера ініціалізована на мобільному пристрої');
    } catch (e) {
      logger.e('Помилка ініціалізації камери: $e');
    }
  } else {
    logger.i('Камера не ініціалізується (не мобільний пристрій)');
  }

  runApp(MyApp(camera: firstCamera));
}

bool _isMobilePlatform() {
  try {
    return Platform.isAndroid || Platform.isIOS;
  } catch (e) {
    return false;
  }
}

class MyApp extends StatelessWidget {
  final CameraDescription? camera;

  const MyApp({super.key, this.camera});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Flutter Sensors App',
      theme: ThemeData(primarySwatch: Colors.deepPurple, useMaterial3: true),
      home: HomeScreen(camera: camera),
      debugShowCheckedModeBanner: false,
    );
  }
}