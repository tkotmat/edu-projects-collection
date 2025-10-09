import 'dart:async';
import 'package:flutter/material.dart';
import 'package:camera/camera.dart';
import 'package:geolocator/geolocator.dart';
import 'package:sensors_plus/sensors_plus.dart';
import 'package:noise_meter/noise_meter.dart';
import 'package:permission_handler/permission_handler.dart';
import 'package:light/light.dart';

class CameraScreen extends StatefulWidget {
  final CameraDescription camera;

  const CameraScreen({super.key, required this.camera});

  @override
  State<CameraScreen> createState() => _CameraScreenState();
}

class _CameraScreenState extends State<CameraScreen> {
  CameraController? _cameraController;
  late Future<void> _initializeCameraFuture;

  String _gpsData = "Очікування...";
  String _micData = "Слухаю...";
  String _accelerometerData = "Немає даних";
  String _gyroscopeData = "Немає даних";
  String _lightData = "Немає даних";

  NoiseMeter? _noiseMeter;
  StreamSubscription<NoiseReading>? _noiseStreamSubscription;
  StreamSubscription<AccelerometerEvent>? _accelerometerSubscription;
  StreamSubscription<GyroscopeEvent>? _gyroscopeSubscription;
  Light? _light;
  StreamSubscription<int>? _lightSubscription;

  bool _isSaving = false;

  @override
  void initState() {
    super.initState();
    _initializeCamera();
    _initSensorsAndGPS();
  }

  void _initializeCamera() {
    _cameraController = CameraController(widget.camera, ResolutionPreset.high);
    _initializeCameraFuture = _cameraController!.initialize();
  }

  Future<void> _initSensorsAndGPS() async {
    await Future.delayed(const Duration(milliseconds: 500));

    _initializeGPS();
    _initializeAccelerometerAndGyroscope();
    _initializeNoiseMeter();
    _initializeLightSensor();
  }

  Future<void> _initializeGPS() async {
    try {
      bool serviceEnabled = await Geolocator.isLocationServiceEnabled();
      if (!serviceEnabled) {
        if (mounted) setState(() => _gpsData = 'GPS вимкнено. Увімкніть у налаштуваннях');
        return;
      }

      LocationPermission permission = await Geolocator.checkPermission();
      if (permission == LocationPermission.denied) {
        permission = await Geolocator.requestPermission();
        if (permission == LocationPermission.denied) {
          if (mounted) setState(() => _gpsData = 'Дозвіл на GPS відхилено');
          return;
        }
      }

      if (permission == LocationPermission.deniedForever) {
        if (mounted) setState(() => _gpsData = 'GPS заборонено назавжди. Налаштування → Дозволи');
        return;
      }

      if (mounted) setState(() => _gpsData = 'Отримання координат...');

      Position position = await Geolocator.getCurrentPosition(
        desiredAccuracy: LocationAccuracy.high,
        timeLimit: const Duration(seconds: 10),
      );

      if (mounted) {
        setState(() {
          _gpsData = 'Lat: ${position.latitude.toStringAsFixed(4)}, Lon: ${position.longitude.toStringAsFixed(4)}';
        });
      }
    } catch (e) {
      if (mounted) {
        setState(() => _gpsData = 'Помилка GPS: ${e.toString()}');
      }
      print('GPS Error: $e');
    }
  }

  void _initializeAccelerometerAndGyroscope() {
    try {
      _accelerometerSubscription = accelerometerEventStream().listen(
            (AccelerometerEvent event) {
          if (mounted) {
            setState(() {
              _accelerometerData = 'X: ${event.x.toStringAsFixed(2)}, Y: ${event.y.toStringAsFixed(2)},'
                  ' Z: ${event.z.toStringAsFixed(2)}';
            });
          }
        },
        onError: (error) {
          if (mounted) {
            setState(() => _accelerometerData = 'Помилка: $error');
          }
          print('Accelerometer Error: $error');
        },
      );

      _gyroscopeSubscription = gyroscopeEventStream().listen(
            (GyroscopeEvent event) {
          if (mounted) {
            setState(() {
              _gyroscopeData = 'X: ${event.x.toStringAsFixed(2)}, Y: ${event.y.toStringAsFixed(2)},'
                  ' Z: ${event.z.toStringAsFixed(2)}';
            });
          }
        },
        onError: (error) {
          if (mounted) {
            setState(() => _gyroscopeData = 'Помилка: $error');
          }
          print('Gyroscope Error: $error');
        },
      );
    } catch (e) {
      print('Sensor initialization error: $e');
    }
  }

  Future<void> _initializeNoiseMeter() async {
    try {
      PermissionStatus status = await Permission.microphone.request();

      if (status.isDenied) {
        if (mounted) setState(() => _micData = 'Дозвіл на мікрофон відхилено');
        return;
      }

      if (status.isPermanentlyDenied) {
        if (mounted) setState(() => _micData = 'Мікрофон заборонено. Налаштування → Дозволи');
        return;
      }

      if (status.isGranted) {
        _noiseMeter = NoiseMeter();
        _noiseStreamSubscription = _noiseMeter!.noise.listen(
              (NoiseReading noiseReading) {
            if (mounted) {
              setState(() {
                _micData = 'Рівень шуму: ${noiseReading.meanDecibel.toStringAsFixed(2)} dB';
              });
            }
          },
          onError: (error) {
            if (mounted) {
              setState(() => _micData = 'Помилка мікрофона: $error');
            }
            print('Microphone Error: $error');
          },
        );
      }
    } catch (e) {
      if (mounted) {
        setState(() => _micData = 'Помилка ініціалізації: $e');
      }
      print('Noise Meter Error: $e');
    }
  }

  void _initializeLightSensor() {
    try {
      _light = Light();
      _lightSubscription = _light!.lightSensorStream.listen(
            (int luxValue) {
          if (mounted) {
            setState(() => _lightData = 'Освітлення: $luxValue lux');
          }
        },
        onError: (error) {
          if (mounted) {
            setState(() => _lightData = 'Датчик світла недоступний');
          }
          print('Light Sensor Error: $error');
        },
      );
    } catch (e) {
      if (mounted) {
        setState(() => _lightData = 'Датчик світла не підтримується');
      }
      print('Light Sensor Init Error: $e');
    }
  }

  Future<void> _takePicture() async {
    if (_cameraController == null || !_cameraController!.value.isInitialized)
      return;
    if (_isSaving) return;

    setState(() => _isSaving = true);

    try {
      await _initializeCameraFuture;
      final XFile image = await _cameraController!.takePicture();

      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text('Фото зроблено: ${image.name}'),
            duration: const Duration(seconds: 2),
            backgroundColor: Colors.green,
          ),
        );
      }
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text('Помилка: $e'),
            backgroundColor: Colors.red,
          ),
        );
      }
    } finally {
      if (mounted) setState(() => _isSaving = false);
    }
  }

  @override
  void dispose() {
    _cameraController?.dispose();
    _noiseStreamSubscription?.cancel();
    _accelerometerSubscription?.cancel();
    _gyroscopeSubscription?.cancel();
    _lightSubscription?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Камера та Датчики'),
        backgroundColor: Colors.deepPurple,
      ),
      body: Column(
        children: [
          Expanded(
            flex: 3,
            child: FutureBuilder<void>(
              future: _initializeCameraFuture,
              builder: (context, snapshot) {
                if (snapshot.connectionState == ConnectionState.done) {
                  return Stack(
                    fit: StackFit.expand,
                    children: [
                      CameraPreview(_cameraController!),
                      Positioned(
                        bottom: 20,
                        left: 0,
                        right: 0,
                        child: Center(
                          child: FloatingActionButton(
                            onPressed: _isSaving ? null : _takePicture,
                            backgroundColor: _isSaving ? Colors.grey : Colors.deepPurple,
                            child: _isSaving
                                ? const CircularProgressIndicator(color: Colors.white)
                                : const Icon(Icons.camera_alt, size: 32),
                          ),
                        ),
                      ),
                    ],
                  );
                } else {
                  return const Center(child: CircularProgressIndicator());
                }
              },
            ),
          ),
          Expanded(
            flex: 2,
            child: Container(
              color: Colors.grey[100],
              child: ListView(
                padding: const EdgeInsets.all(16),
                children: [
                  _buildSensorCard(Icons.mic, 'Мікрофон', _micData),
                  _buildSensorCard(Icons.location_on, 'GPS', _gpsData),
                  _buildSensorCard(Icons.mobile_screen_share, 'Акселерометр', _accelerometerData),
                  _buildSensorCard(Icons.rotate_right, 'Гіроскоп', _gyroscopeData),
                  _buildSensorCard(Icons.light_mode, 'Датчик світла', _lightData),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildSensorCard(IconData icon, String title, String data) {
    return Card(
      margin: const EdgeInsets.only(bottom: 8),
      child: ListTile(
        leading: Icon(icon, color: Colors.deepPurple),
        title: Text(title, style: const TextStyle(fontWeight: FontWeight.bold)),
        subtitle: Text(data),
      ),
    );
  }
}