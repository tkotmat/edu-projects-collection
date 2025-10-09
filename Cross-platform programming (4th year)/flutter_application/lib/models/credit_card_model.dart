class CreditCard {
  final String type;
  final String number;
  final String expiration;
  final String owner;

  CreditCard({
    required this.type,
    required this.number,
    required this.expiration,
    required this.owner,
  });

  factory CreditCard.fromJson(Map<String, dynamic> json) {
    return CreditCard(
      type: json['type'] ?? '',
      number: json['number'] ?? '',
      expiration: json['expiration'] ?? '',
      owner: json['owner'] ?? '',
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'type': type,
      'number': number,
      'expiration': expiration,
      'owner': owner,
    };
  }

  String get formattedNumber {
    if (number.length != 16) return number;
    return '${number.substring(0, 4)} ${number.substring(4, 8)} ${number.substring(8, 12)} ${number.substring(12, 16)}';
  }
}
