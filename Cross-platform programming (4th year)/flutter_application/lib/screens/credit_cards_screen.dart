import 'package:flutter/material.dart';
import '../models/credit_card_model.dart';
import '../services/credit_card_service.dart';

class CreditCardsScreen extends StatefulWidget {
  const CreditCardsScreen({super.key});

  @override
  State<CreditCardsScreen> createState() => _CreditCardsScreenState();
}

class _CreditCardsScreenState extends State<CreditCardsScreen> {
  late final PageController _pageController;
  late Offset _dragStartPosition;
  final _service = CreditCardService();

  List<CreditCard> _cards = [];
  bool _isLoading = false;
  String? _errorMessage;
  int _currentIndex = 0;
  bool _isCacheValid = false;

  @override
  void initState() {
    super.initState();
    _pageController = PageController(initialPage: 0, viewportFraction: 0.75);
    _loadCards();
  }

  @override
  void dispose() {
    _pageController.dispose();
    super.dispose();
  }

  Future<void> _loadCards({bool forceRefresh = false}) async {
    setState(() {
      _isLoading = true;
      _errorMessage = null;
      _currentIndex = 0;
    });

    try {
      final cards = await _service.fetchCreditCards(
        quantity: 5,
        forceRefresh: forceRefresh,
      );
      final cacheValid = await _service.isCacheValid();

      setState(() {
        _cards = cards;
        _isLoading = false;
        _isCacheValid = cacheValid;
      });

      if (_pageController.hasClients) _pageController.jumpToPage(0);
    } catch (e) {
      setState(() {
        _errorMessage = e.toString();
        _isLoading = false;
      });
    }
  }

  Future<void> _clearCache() async {
    await _service.clearCache();

    if (!mounted) return;

    setState(() {
      _isCacheValid = false;
    });

    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(
        content: Text('Кеш очищено'),
        duration: Duration(seconds: 2),
      ),
    );
  }

  void _showCacheMenu() {
    showModalBottomSheet(
      context: context,
      builder: (context) => Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            ListTile(
              leading: const Icon(Icons.refresh),
              title: const Text('Оновити дані'),
              subtitle: const Text('Завантажити картки з сервера'),
              onTap: () {
                Navigator.pop(context);
                _loadCards(forceRefresh: true);
              },
            ),
            ListTile(
              leading: const Icon(Icons.delete),
              title: const Text('Очистити кеш'),
              subtitle: const Text('Видалити збережені дані'),
              onTap: () {
                Navigator.pop(context);
                _clearCache();
              },
            ),
            if (_isCacheValid)
              Padding(
                padding: const EdgeInsets.symmetric(
                  horizontal: 16,
                  vertical: 8,
                ),
                child: Container(
                  padding: const EdgeInsets.all(8),
                  decoration: BoxDecoration(
                    color: Colors.green.shade100,
                    borderRadius: BorderRadius.circular(8),
                  ),
                  child: Row(
                    children: [
                      Icon(Icons.check_circle, color: Colors.green.shade700),
                      const SizedBox(width: 8),
                      Text(
                        'Дані завантажені з кешу',
                        style: TextStyle(color: Colors.green.shade700),
                      ),
                    ],
                  ),
                ),
              ),
          ],
        ),
      ),
    );
  }

  void _handleDrag(DragEndDetails details) {
    final dragDistance = details.globalPosition.dx - _dragStartPosition.dx;
    final nextPage = dragDistance > 50.0
        ? _currentIndex - 1
        : _currentIndex + 1;

    if ((dragDistance > 50.0 && _currentIndex > 0) ||
        (dragDistance < -50.0 && _currentIndex < _cards.length - 1)) {
      _pageController.animateToPage(
        nextPage,
        duration: const Duration(milliseconds: 300),
        curve: Curves.easeInOut,
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Банківські картки'),
        actions: [
          IconButton(
            icon: _isLoading
                ? const SizedBox(
                    width: 24,
                    height: 24,
                    child: CircularProgressIndicator(
                      strokeWidth: 2,
                      valueColor: AlwaysStoppedAnimation<Color>(Colors.white),
                    ),
                  )
                : const Icon(Icons.refresh),
            tooltip: 'Оновити картки',
            onPressed: _isLoading ? null : () => _loadCards(forceRefresh: true),
          ),
          IconButton(
            icon: const Icon(Icons.more_vert),
            tooltip: 'Менеджер кешу',
            onPressed: _showCacheMenu,
          ),
        ],
      ),
      body: _buildBody(),
    );
  }

  Widget _buildBody() {
    if (_isLoading && _cards.isEmpty) {
      return const Center(child: CircularProgressIndicator());
    }

    if (_errorMessage != null) {
      return Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              const Icon(Icons.error_outline, size: 64, color: Colors.red),
              const SizedBox(height: 16),
              Text(
                'Помилка завантаження',
                style: Theme.of(context).textTheme.headlineSmall?.copyWith(
                  color: Colors.grey.shade700,
                ),
              ),
              const SizedBox(height: 8),
              Text(
                _errorMessage!,
                textAlign: TextAlign.center,
                style: TextStyle(color: Colors.grey.shade600),
              ),
              const SizedBox(height: 24),
              ElevatedButton.icon(
                onPressed: () => _loadCards(forceRefresh: true),
                icon: const Icon(Icons.refresh),
                label: const Text('Спробувати знову'),
              ),
            ],
          ),
        ),
      );
    }

    if (_cards.isEmpty) return const Center(child: Text('Немає карток'));

    return Column(
      children: [
        if (_isCacheValid)
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
            color: Colors.green.shade50,
            child: Row(
              children: [
                Icon(Icons.info, color: Colors.green.shade700, size: 18),
                const SizedBox(width: 8),
                Expanded(
                  child: Text(
                    'Дані завантажені з кешу',
                    style: TextStyle(
                      color: Colors.green.shade700,
                      fontSize: 12,
                    ),
                  ),
                ),
              ],
            ),
          ),
        Expanded(
          child: PageView.builder(
            controller: _pageController,
            onPageChanged: (index) => setState(() => _currentIndex = index),
            itemCount: _cards.length,
            itemBuilder: (_, index) => AnimatedScale(
              scale: _currentIndex == index ? 1.0 : 0.9,
              duration: const Duration(milliseconds: 300),
              child: GestureDetector(
                onHorizontalDragStart: (d) =>
                    _dragStartPosition = d.globalPosition,
                onHorizontalDragEnd: _handleDrag,
                child: _CreditCardWidget(
                  card: _cards[index],
                  cardNumber: index + 1,
                  totalCards: _cards.length,
                ),
              ),
            ),
          ),
        ),
        Padding(
          padding: const EdgeInsets.symmetric(vertical: 16),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: List.generate(
              _cards.length,
              (i) => Container(
                margin: const EdgeInsets.symmetric(horizontal: 4),
                width: _currentIndex == i ? 24 : 8,
                height: 8,
                decoration: BoxDecoration(
                  color: _currentIndex == i
                      ? Colors.deepPurple
                      : Colors.grey.shade300,
                  borderRadius: BorderRadius.circular(4),
                ),
              ),
            ),
          ),
        ),
      ],
    );
  }
}

class _CreditCardWidget extends StatelessWidget {
  final CreditCard card;
  final int cardNumber;
  final int totalCards;

  const _CreditCardWidget({
    required this.card,
    required this.cardNumber,
    required this.totalCards,
  });

  static const _cardColors = {
    'visa': Color(0xFF1A1F71),
    'mastercard': Color(0xFFEB001B),
    'american express': Color(0xFF006FCF),
  };

  Color _getCardColor(String type) =>
      _cardColors[type.toLowerCase()] ?? Colors.deepPurple;

  @override
  Widget build(BuildContext context) {
    final bgColor = _getCardColor(card.type);

    return Padding(
      padding: const EdgeInsets.all(16),
      child: Container(
        decoration: BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
            colors: [bgColor, bgColor.withAlpha((0.7 * 255).round())],
          ),
          borderRadius: BorderRadius.circular(20),
          boxShadow: [
            BoxShadow(
              color: Colors.black.withAlpha((0.3 * 255).round()),
              blurRadius: 20,
              offset: const Offset(0, 10),
            ),
          ],
        ),
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text(
                    card.type,
                    style: const TextStyle(
                      color: Colors.white,
                      fontSize: 24,
                      fontWeight: FontWeight.bold,
                      letterSpacing: 1.2,
                    ),
                  ),
                  _buildBadge('$cardNumber/$totalCards'),
                ],
              ),
              const SizedBox(height: 8),
              Container(
                width: 60,
                height: 40,
                decoration: BoxDecoration(
                  color: Colors.amber.shade600,
                  borderRadius: BorderRadius.circular(8),
                ),
                child: const Icon(Icons.credit_card, color: Colors.white),
              ),
              const Spacer(),
              Text(
                card.formattedNumber,
                style: const TextStyle(
                  color: Colors.white,
                  fontSize: 22,
                  fontWeight: FontWeight.w600,
                  letterSpacing: 2,
                  fontFamily: 'Courier',
                ),
              ),
              const SizedBox(height: 24),
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  _buildCardInfo('ВЛАСНИК', card.owner.toUpperCase()),
                  _buildCardInfo('ДО', card.expiration),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildBadge(String text) => Container(
    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
    decoration: BoxDecoration(
      color: Colors.white.withAlpha((0.2 * 255).round()),
      borderRadius: BorderRadius.circular(12),
    ),
    child: Text(
      text,
      style: const TextStyle(
        color: Colors.white,
        fontSize: 14,
        fontWeight: FontWeight.w600,
      ),
    ),
  );

  Widget _buildCardInfo(String label, String value) => Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      Text(
        label,
        style: TextStyle(
          color: Colors.white.withAlpha((0.7 * 255).round()),
          fontSize: 10,
          fontWeight: FontWeight.w600,
          letterSpacing: 1,
        ),
      ),
      const SizedBox(height: 4),
      Text(
        value,
        style: const TextStyle(
          color: Colors.white,
          fontSize: 16,
          fontWeight: FontWeight.w600,
          letterSpacing: 1,
        ),
      ),
    ],
  );
}
