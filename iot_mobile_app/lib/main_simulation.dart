import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import 'main.dart' show MyApp;
import 'providers/sensor_provider.dart';

void main() => runApp(
  ChangeNotifierProvider(create: (_) => SensorProvider(), child: const MyApp()),
);
