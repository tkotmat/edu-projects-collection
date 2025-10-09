import 'dart:math';

class QuadraticSolver {
  double? solveForRoots(double a, double b, double c) {
    if (a == 0) {
      return null;
    }
    return b * b - 4 * a * c;
  }

  Map<String, dynamic> calculate(double a, double b, double c) {
    if (a == 0) {
      return {
        'success': false,
        'message': 'Коефіцієнт a не може дорівнювати 0',
      };
    }

    double discriminant = solveForRoots(a, b, c)!;

    if (discriminant > 0) {
      double x1 = (-b + sqrt(discriminant)) / (2 * a);
      double x2 = (-b - sqrt(discriminant)) / (2 * a);
      return {
        'success': true,
        'message':
            'Рівняння має два корені:\nx₁ = ${x1.toStringAsFixed(3)}\nx₂ = ${x2.toStringAsFixed(3)}',
        'roots': [x1, x2],
      };
    } else if (discriminant == 0) {
      double x = -b / (2 * a);
      return {
        'success': true,
        'message': 'Рівняння має один корінь:\nx = ${x.toStringAsFixed(3)}',
        'roots': [x],
      };
    } else {
      return {
        'success': true,
        'message':
            'Рівняння не має дійсних коренів\n(D = ${discriminant.toStringAsFixed(3)} < 0)',
        'roots': [],
      };
    }
  }
}
