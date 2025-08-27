// Strategy Pattern - Complete Implementation

window.StrategyPattern = {
    name: 'Strategy',
    category: 'behavioral',
    difficulty: 'Beginner',
    intent: 'Define a family of algorithms, encapsulate each one, and make them interchangeable. Strategy lets the algorithm vary independently from clients that use it.',
    problem: 'When you have multiple ways to perform a task, using conditional statements leads to complex, hard-to-maintain code. Adding new algorithms requires modifying existing code.',
    solution: 'Define a family of algorithms, put each of them into a separate class, and make their objects interchangeable through a common interface.',
    useCases: [
        'Payment processing (credit card, PayPal, crypto)',
        'Sorting algorithms (quicksort, mergesort, bubblesort)',
        'Compression algorithms (ZIP, RAR, 7Z)',
        'Route calculation (fastest, shortest, scenic)',
        'Authentication methods (OAuth, JWT, basic auth)',
        'Pricing strategies (regular, discount, premium)'
    ],
    implementations: {
        javascript: `// Strategy Pattern - Payment Processing Example

// Strategy Interface
class PaymentStrategy {
    pay(amount) {
        throw new Error('pay method must be implemented');
    }
    
    validate(paymentData) {
        throw new Error('validate method must be implemented');
    }
    
    getProcessingFee(amount) {
        throw new Error('getProcessingFee method must be implemented');
    }
}

// Concrete Strategies
class CreditCardStrategy extends PaymentStrategy {
    constructor(cardNumber, cardHolder, cvv, expiryDate) {
        super();
        this.cardNumber = cardNumber;
        this.cardHolder = cardHolder;
        this.cvv = cvv;
        this.expiryDate = expiryDate;
        this.processingFeeRate = 0.029; // 2.9%
    }
    
    validate(paymentData) {
        const issues = [];
        
        if (!this.cardNumber || this.cardNumber.length < 13) {
            issues.push('Invalid card number');
        }
        
        if (!this.cardHolder || this.cardHolder.length < 2) {
            issues.push('Invalid card holder name');
        }
        
        if (!this.cvv || this.cvv.length < 3) {
            issues.push('Invalid CVV');
        }
        
        if (!this.expiryDate || new Date(this.expiryDate) < new Date()) {
            issues.push('Card expired or invalid expiry date');
        }
        
        return {
            isValid: issues.length === 0,
            issues
        };
    }
    
    getProcessingFee(amount) {
        return Math.round(amount * this.processingFeeRate * 100) / 100;
    }
    
    pay(amount) {
        const validation = this.validate();
        if (!validation.isValid) {
            throw new Error(\`Credit card validation failed: \${validation.issues.join(', ')}\`);
        }
        
        const fee = this.getProcessingFee(amount);
        const total = amount + fee;
        
        // Simulate payment processing
        console.log('💳 Processing credit card payment...');
        console.log(\`Card: ****-****-****-\${this.cardNumber.slice(-4)}\`);
        console.log(\`Holder: \${this.cardHolder}\`);
        
        return {
            success: true,
            paymentMethod: 'Credit Card',
            transactionId: \`CC_\${Date.now()}\`,
            amount: amount,
            processingFee: fee,
            totalCharged: total,
            cardLast4: this.cardNumber.slice(-4),
            timestamp: new Date().toISOString()
        };
    }
}

class PayPalStrategy extends PaymentStrategy {
    constructor(email, password) {
        super();
        this.email = email;
        this.password = password;
        this.processingFeeRate = 0.035; // 3.5%
    }
    
    validate() {
        const issues = [];
        
        if (!this.email || !this.email.includes('@')) {
            issues.push('Invalid email address');
        }
        
        if (!this.password || this.password.length < 6) {
            issues.push('Invalid password');
        }
        
        return {
            isValid: issues.length === 0,
            issues
        };
    }
    
    getProcessingFee(amount) {
        return Math.round(amount * this.processingFeeRate * 100) / 100;
    }
    
    pay(amount) {
        const validation = this.validate();
        if (!validation.isValid) {
            throw new Error(\`PayPal validation failed: \${validation.issues.join(', ')}\`);
        }
        
        const fee = this.getProcessingFee(amount);
        const total = amount + fee;
        
        console.log('🔵 Processing PayPal payment...');
        console.log(\`Account: \${this.email}\`);
        
        return {
            success: true,
            paymentMethod: 'PayPal',
            transactionId: \`PP_\${Math.random().toString(36).substring(2, 15)}\`,
            amount: amount,
            processingFee: fee,
            totalCharged: total,
            paypalEmail: this.email,
            timestamp: new Date().toISOString()
        };
    }
}

class CryptocurrencyStrategy extends PaymentStrategy {
    constructor(walletAddress, privateKey, currency = 'BTC') {
        super();
        this.walletAddress = walletAddress;
        this.privateKey = privateKey;
        this.currency = currency;
        this.networkFee = 0.0005; // Fixed network fee in BTC
    }
    
    validate() {
        const issues = [];
        
        if (!this.walletAddress || this.walletAddress.length < 25) {
            issues.push('Invalid wallet address');
        }
        
        if (!this.privateKey || this.privateKey.length < 50) {
            issues.push('Invalid private key');
        }
        
        return {
            isValid: issues.length === 0,
            issues
        };
    }
    
    getProcessingFee(amount) {
        // Convert network fee to USD (assuming 1 BTC = $45000)
        return this.networkFee * 45000;
    }
    
    pay(amount) {
        const validation = this.validate();
        if (!validation.isValid) {
            throw new Error(\`Cryptocurrency validation failed: \${validation.issues.join(', ')}\`);
        }
        
        const fee = this.getProcessingFee(amount);
        const total = amount + fee;
        
        console.log(\`₿ Processing \${this.currency} payment...\`);
        console.log(\`Wallet: \${this.walletAddress.substring(0, 8)}...\${this.walletAddress.slice(-8)}\`);
        
        return {
            success: true,
            paymentMethod: \`Cryptocurrency (\${this.currency})\`,
            transactionId: \`\${this.currency}_\${Date.now()}\`,
            amount: amount,
            processingFee: fee,
            totalCharged: total,
            walletAddress: this.walletAddress,
            currency: this.currency,
            networkFee: this.networkFee,
            timestamp: new Date().toISOString()
        };
    }
}

// Context Class
class PaymentProcessor {
    constructor() {
        this.strategy = null;
        this.transactionHistory = [];
    }
    
    setPaymentStrategy(strategy) {
        this.strategy = strategy;
        return this;
    }
    
    processPayment(amount, description = '') {
        if (!this.strategy) {
            throw new Error('No payment strategy selected');
        }
        
        if (amount <= 0) {
            throw new Error('Payment amount must be greater than 0');
        }
        
        try {
            console.log(\`\\n💰 Processing payment of $\${amount.toFixed(2)}\`);
            console.log(\`Description: \${description || 'No description'}\`);
            
            const result = this.strategy.pay(amount);
            
            // Add to transaction history
            this.transactionHistory.push({
                ...result,
                description,
                processedAt: new Date()
            });
            
            console.log('✅ Payment processed successfully!');
            console.log(\`Transaction ID: \${result.transactionId}\`);
            console.log(\`Processing Fee: $\${result.processingFee.toFixed(2)}\`);
            console.log(\`Total Charged: $\${result.totalCharged.toFixed(2)}\`);
            
            return result;
            
        } catch (error) {
            console.log('❌ Payment processing failed:', error.message);
            throw error;
        }
    }
    
    getTransactionHistory() {
        return this.transactionHistory;
    }
    
    getTotalProcessed() {
        return this.transactionHistory.reduce((total, transaction) => 
            total + transaction.totalCharged, 0
        );
    }
    
    getProcessingFeeEstimate(amount) {
        if (!this.strategy) {
            throw new Error('No payment strategy selected');
        }
        
        return this.strategy.getProcessingFee(amount);
    }
}

// Usage Example
console.log('=== Strategy Pattern Demo ===');

const paymentProcessor = new PaymentProcessor();

// Create different payment strategies
const creditCard = new CreditCardStrategy(
    '4532123456789012',
    'John Doe',
    '123',
    '12/2027'
);

const paypal = new PayPalStrategy('john.doe@email.com', 'securepassword');

const crypto = new CryptocurrencyStrategy(
    'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
    'KwDiBf89QgGbjEhKnhXJuH7LrciVrZi3qYjgd9M7rFU73sVHnoWn',
    'BTC'
);

// Process payments with different strategies
console.log('\\n💳 === Credit Card Payment ===');
paymentProcessor
    .setPaymentStrategy(creditCard)
    .processPayment(250.00, 'Online course purchase');

console.log('\\n🔵 === PayPal Payment ===');  
paymentProcessor
    .setPaymentStrategy(paypal)
    .processPayment(89.99, 'Monthly subscription');

console.log('\\n₿ === Cryptocurrency Payment ===');
paymentProcessor
    .setPaymentStrategy(crypto)
    .processPayment(1500.00, 'Premium software license');

// Show transaction summary
console.log('\\n📊 === Transaction Summary ===');
console.log(\`Total transactions: \${paymentProcessor.getTransactionHistory().length}\`);
console.log(\`Total processed: $\${paymentProcessor.getTotalProcessed().toFixed(2)}\`);

console.log('\\nTransaction History:');
paymentProcessor.getTransactionHistory().forEach((transaction, index) => {
    console.log(\`\${index + 1}. \${transaction.paymentMethod} - $\${transaction.totalCharged.toFixed(2)} - \${transaction.description}\`);
});`,
    
    example: `// Real Example: Sorting Strategy System
class SortStrategy {
    sort(array) {
        throw new Error('sort method must be implemented');
    }
    
    getName() {
        throw new Error('getName method must be implemented');
    }
    
    getComplexity() {
        throw new Error('getComplexity method must be implemented');
    }
}

// Concrete Sorting Strategies
class BubbleSortStrategy extends SortStrategy {
    sort(array) {
        const arr = [...array]; // Create copy to avoid mutation
        const n = arr.length;
        let comparisons = 0;
        let swaps = 0;
        
        for (let i = 0; i < n - 1; i++) {
            for (let j = 0; j < n - i - 1; j++) {
                comparisons++;
                if (arr[j] > arr[j + 1]) {
                    [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                    swaps++;
                }
            }
        }
        
        return {
            sortedArray: arr,
            comparisons,
            swaps,
            algorithm: this.getName()
        };
    }
    
    getName() {
        return 'Bubble Sort';
    }
    
    getComplexity() {
        return {
            time: 'O(n²)',
            space: 'O(1)',
            stable: true,
            inPlace: true
        };
    }
}

class QuickSortStrategy extends SortStrategy {
    constructor() {
        super();
        this.comparisons = 0;
        this.swaps = 0;
    }
    
    sort(array) {
        const arr = [...array];
        this.comparisons = 0;
        this.swaps = 0;
        
        this.quickSortRecursive(arr, 0, arr.length - 1);
        
        return {
            sortedArray: arr,
            comparisons: this.comparisons,
            swaps: this.swaps,
            algorithm: this.getName()
        };
    }
    
    quickSortRecursive(arr, low, high) {
        if (low < high) {
            const pivotIndex = this.partition(arr, low, high);
            this.quickSortRecursive(arr, low, pivotIndex - 1);
            this.quickSortRecursive(arr, pivotIndex + 1, high);
        }
    }
    
    partition(arr, low, high) {
        const pivot = arr[high];
        let i = low - 1;
        
        for (let j = low; j < high; j++) {
            this.comparisons++;
            if (arr[j] < pivot) {
                i++;
                [arr[i], arr[j]] = [arr[j], arr[i]];
                this.swaps++;
            }
        }
        
        [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
        this.swaps++;
        
        return i + 1;
    }
    
    getName() {
        return 'Quick Sort';
    }
    
    getComplexity() {
        return {
            time: 'O(n log n) average, O(n²) worst',
            space: 'O(log n)',
            stable: false,
            inPlace: true
        };
    }
}

class MergeSortStrategy extends SortStrategy {
    constructor() {
        super();
        this.comparisons = 0;
        this.merges = 0;
    }
    
    sort(array) {
        const arr = [...array];
        this.comparisons = 0;
        this.merges = 0;
        
        const sorted = this.mergeSortRecursive(arr);
        
        return {
            sortedArray: sorted,
            comparisons: this.comparisons,
            merges: this.merges,
            algorithm: this.getName()
        };
    }
    
    mergeSortRecursive(arr) {
        if (arr.length <= 1) return arr;
        
        const mid = Math.floor(arr.length / 2);
        const left = this.mergeSortRecursive(arr.slice(0, mid));
        const right = this.mergeSortRecursive(arr.slice(mid));
        
        return this.merge(left, right);
    }
    
    merge(left, right) {
        const result = [];
        let i = 0, j = 0;
        
        while (i < left.length && j < right.length) {
            this.comparisons++;
            if (left[i] <= right[j]) {
                result.push(left[i]);
                i++;
            } else {
                result.push(right[j]);
                j++;
            }
        }
        
        while (i < left.length) {
            result.push(left[i]);
            i++;
        }
        
        while (j < right.length) {
            result.push(right[j]);
            j++;
        }
        
        this.merges++;
        return result;
    }
    
    getName() {
        return 'Merge Sort';
    }
    
    getComplexity() {
        return {
            time: 'O(n log n)',
            space: 'O(n)',
            stable: true,
            inPlace: false
        };
    }
}

// Sorting Context
class ArraySorter {
    constructor() {
        this.strategy = null;
    }
    
    setStrategy(strategy) {
        this.strategy = strategy;
        return this;
    }
    
    sort(array) {
        if (!this.strategy) {
            throw new Error('No sorting strategy selected');
        }
        
        if (!Array.isArray(array)) {
            throw new Error('Input must be an array');
        }
        
        console.log(\`🔄 Sorting with \${this.strategy.getName()}\`);
        console.log(\`Original array: [\${array.join(', ')}]\`);
        
        const startTime = performance.now();
        const result = this.strategy.sort(array);
        const endTime = performance.now();
        
        const executionTime = endTime - startTime;
        
        console.log(\`Sorted array: [\${result.sortedArray.join(', ')}]\`);
        console.log(\`Comparisons: \${result.comparisons || 0}\`);
        console.log(\`Swaps/Merges: \${result.swaps || result.merges || 0}\`);
        console.log(\`Execution time: \${executionTime.toFixed(3)} ms\`);
        
        const complexity = this.strategy.getComplexity();
        console.log(\`Complexity: \${complexity.time} time, \${complexity.space} space\`);
        
        return {
            ...result,
            executionTime: executionTime,
            complexity: complexity
        };
    }
    
    compareStrategies(array, strategies) {
        console.log(\`\\n📊 Comparing sorting strategies on array of \${array.length} elements\`);
        console.log(\`Original: [\${array.slice(0, 10).join(', ')}\${array.length > 10 ? '...' : ''}]\`);
        
        const results = [];
        
        strategies.forEach(strategy => {
            console.log(\`\\n--- \${strategy.getName()} ---\`);
            const originalStrategy = this.strategy;
            this.setStrategy(strategy);
            
            const result = this.sort(array);
            results.push({
                strategy: strategy.getName(),
                ...result
            });
            
            this.strategy = originalStrategy;
        });
        
        return results;
    }
}

// Usage Example
const sorter = new ArraySorter();
const testArray = [64, 34, 25, 12, 22, 11, 90, 88, 76, 50, 42];

console.log('\\n=== Sorting Strategy Comparison ===');

const strategies = [
    new BubbleSortStrategy(),
    new QuickSortStrategy(), 
    new MergeSortStrategy()
];

// Compare all strategies
const comparisonResults = sorter.compareStrategies(testArray, strategies);

console.log('\\n📈 Strategy Comparison Summary:');
comparisonResults.forEach(result => {
    console.log(\`\${result.strategy}: \${result.executionTime.toFixed(3)}ms, \${result.comparisons || 0} comparisons\`);
});

// Best strategy recommendation
const fastestStrategy = comparisonResults.reduce((fastest, current) => 
    current.executionTime < fastest.executionTime ? current : fastest
);

console.log(\`\\n🏆 Fastest strategy: \${fastestStrategy.strategy} (\${fastestStrategy.executionTime.toFixed(3)}ms)\`);`,
    
    exercise: {
        title: 'Build a Route Planning Strategy System',
        description: 'Create a strategy pattern for different route planning algorithms (fastest, shortest, scenic) with distance and time calculations.',
        hint: 'Think about how GPS navigation apps offer different route options. Each strategy should calculate routes differently based on different criteria.',
        requirements: [
            'Create a RouteStrategy interface for different routing algorithms',
            'Implement FastestRouteStrategy (optimizes for time)',
            'Implement ShortestRouteStrategy (optimizes for distance)', 
            'Implement ScenicRouteStrategy (optimizes for points of interest)',
            'Create a RouteNavigator context class',
            'Include distance, time, and cost calculations',
            'Support waypoints and route preferences'
        ],
        starterCode: `// TODO: Implement Route Planning Strategy Pattern

class RouteStrategy {
    // Base route strategy interface
}

class FastestRouteStrategy extends RouteStrategy {
    // Optimize for minimal travel time
}

class ShortestRouteStrategy extends RouteStrategy {
    // Optimize for minimal distance
}

class ScenicRouteStrategy extends RouteStrategy {
    // Optimize for scenic views and points of interest
}

class RouteNavigator {
    // Context class that uses routing strategies
}

// Test your implementation:
const navigator = new RouteNavigator();

const startPoint = { name: 'Home', lat: 40.7128, lng: -74.0060 };
const endPoint = { name: 'Office', lat: 40.7589, lng: -73.9851 };

// Try different strategies
navigator.setStrategy(new FastestRouteStrategy());
const fastestRoute = navigator.calculateRoute(startPoint, endPoint);

navigator.setStrategy(new ScenicRouteStrategy());
const scenicRoute = navigator.calculateRoute(startPoint, endPoint);

console.log('Fastest Route:', fastestRoute);
console.log('Scenic Route:', scenicRoute);`,
        
        solution: `class RouteStrategy {
    calculateRoute(startPoint, endPoint, preferences = {}) {
        throw new Error('calculateRoute method must be implemented');
    }
    
    getStrategyName() {
        throw new Error('getStrategyName method must be implemented');
    }
    
    getDescription() {
        throw new Error('getDescription method must be implemented');
    }
}

class FastestRouteStrategy extends RouteStrategy {
    calculateRoute(startPoint, endPoint, preferences = {}) {
        // Simulate fastest route calculation
        const baseDistance = this.calculateDistance(startPoint, endPoint);
        const highways = true; // Prefer highways for speed
        const traffic = preferences.avoidTraffic || false;
        
        const route = {
            waypoints: [
                startPoint,
                { name: 'Highway Junction', lat: startPoint.lat + 0.01, lng: startPoint.lng + 0.01 },
                { name: 'Main Road', lat: endPoint.lat - 0.01, lng: endPoint.lng - 0.01 },
                endPoint
            ],
            distance: baseDistance * 1.1, // Highways may be slightly longer
            estimatedTime: baseDistance * 0.8, // But much faster
            fuelCost: baseDistance * 0.15, // Highway driving efficiency
            tollFees: 5.50,
            roadTypes: ['city streets', 'highway', 'main road'],
            trafficLevel: traffic ? 'low' : 'moderate',
            advantages: ['Fastest arrival time', 'Mostly highway driving', 'Predictable route'],
            disadvantages: ['Toll fees', 'Less scenic', 'Heavy traffic possible']
        };
        
        return {
            ...route,
            strategy: this.getStrategyName(),
            description: this.getDescription(),
            totalCost: route.fuelCost + route.tollFees
        };
    }
    
    calculateDistance(point1, point2) {
        // Haversine formula for great-circle distance
        const R = 3959; // Earth's radius in miles
        const dLat = this.toRadians(point2.lat - point1.lat);
        const dLng = this.toRadians(point2.lng - point1.lng);
        
        const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                Math.cos(this.toRadians(point1.lat)) * Math.cos(this.toRadians(point2.lat)) *
                Math.sin(dLng/2) * Math.sin(dLng/2);
        
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        return R * c;
    }
    
    toRadians(degrees) {
        return degrees * (Math.PI / 180);
    }
    
    getStrategyName() {
        return 'Fastest Route';
    }
    
    getDescription() {
        return 'Optimized for minimal travel time using highways and major roads';
    }
}

class ShortestRouteStrategy extends RouteStrategy {
    calculateRoute(startPoint, endPoint, preferences = {}) {
        const baseDistance = this.calculateDistance(startPoint, endPoint);
        
        const route = {
            waypoints: [
                startPoint,
                { name: 'Direct Path', lat: (startPoint.lat + endPoint.lat) / 2, lng: (startPoint.lng + endPoint.lng) / 2 },
                endPoint
            ],
            distance: baseDistance * 0.95, // Most direct route
            estimatedTime: baseDistance * 1.2, // Slower due to city streets
            fuelCost: baseDistance * 0.12, // Better fuel efficiency at lower speeds
            tollFees: 0, // Avoid toll roads
            roadTypes: ['city streets', 'local roads', 'residential'],
            trafficLevel: 'variable',
            advantages: ['Shortest distance', 'No toll fees', 'Lower fuel cost'],
            disadvantages: ['More traffic lights', 'Slower speed', 'Variable traffic']
        };
        
        return {
            ...route,
            strategy: this.getStrategyName(),
            description: this.getDescription(),
            totalCost: route.fuelCost + route.tollFees
        };
    }
    
    calculateDistance(point1, point2) {
        const R = 3959;
        const dLat = this.toRadians(point2.lat - point1.lat);
        const dLng = this.toRadians(point2.lng - point1.lng);
        
        const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                Math.cos(this.toRadians(point1.lat)) * Math.cos(this.toRadians(point2.lat)) *
                Math.sin(dLng/2) * Math.sin(dLng/2);
        
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        return R * c;
    }
    
    toRadians(degrees) {
        return degrees * (Math.PI / 180);
    }
    
    getStrategyName() {
        return 'Shortest Route';
    }
    
    getDescription() {
        return 'Optimized for minimal distance using direct paths and local roads';
    }
}

class ScenicRouteStrategy extends RouteStrategy {
    calculateRoute(startPoint, endPoint, preferences = {}) {
        const baseDistance = this.calculateDistance(startPoint, endPoint);
        const detourFactor = preferences.maximizeScenery ? 1.5 : 1.3;
        
        const route = {
            waypoints: [
                startPoint,
                { name: 'Riverside Park', lat: startPoint.lat + 0.02, lng: startPoint.lng + 0.015 },
                { name: 'Historic District', lat: startPoint.lat + 0.04, lng: startPoint.lng + 0.03 },
                { name: 'Mountain View', lat: endPoint.lat - 0.02, lng: endPoint.lng - 0.015 },
                endPoint
            ],
            distance: baseDistance * detourFactor,
            estimatedTime: baseDistance * detourFactor * 1.1,
            fuelCost: baseDistance * detourFactor * 0.14,
            tollFees: 2.00, // Some scenic routes may have small fees
            roadTypes: ['scenic highway', 'country roads', 'lakeside drive', 'mountain pass'],
            trafficLevel: 'light',
            pointsOfInterest: [
                'Riverside Park - Beautiful water views',
                'Historic District - 19th century architecture',
                'Mountain View - Panoramic city views',
                'Local farmers market',
                'Art sculpture garden'
            ],
            advantages: ['Beautiful scenery', 'Light traffic', 'Interesting stops', 'Relaxing drive'],
            disadvantages: ['Longer distance', 'More time', 'Higher fuel cost', 'Weather dependent']
        };
        
        return {
            ...route,
            strategy: this.getStrategyName(),
            description: this.getDescription(),
            totalCost: route.fuelCost + route.tollFees
        };
    }
    
    calculateDistance(point1, point2) {
        const R = 3959;
        const dLat = this.toRadians(point2.lat - point1.lat);
        const dLng = this.toRadians(point2.lng - point1.lng);
        
        const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                Math.cos(this.toRadians(point1.lat)) * Math.cos(this.toRadians(point2.lat)) *
                Math.sin(dLng/2) * Math.sin(dLng/2);
        
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        return R * c;
    }
    
    toRadians(degrees) {
        return degrees * (Math.PI / 180);
    }
    
    getStrategyName() {
        return 'Scenic Route';
    }
    
    getDescription() {
        return 'Optimized for beautiful views and interesting points of interest';
    }
}

class RouteNavigator {
    constructor() {
        this.strategy = null;
        this.routeHistory = [];
    }
    
    setStrategy(strategy) {
        this.strategy = strategy;
        return this;
    }
    
    calculateRoute(startPoint, endPoint, preferences = {}) {
        if (!this.strategy) {
            throw new Error('No routing strategy selected');
        }
        
        if (!startPoint || !endPoint) {
            throw new Error('Start and end points are required');
        }
        
        console.log(\`🗺️ Calculating route using \${this.strategy.getStrategyName()}\`);
        console.log(\`From: \${startPoint.name} (\${startPoint.lat}, \${startPoint.lng})\`);
        console.log(\`To: \${endPoint.name} (\${endPoint.lat}, \${endPoint.lng})\`);
        
        const route = this.strategy.calculateRoute(startPoint, endPoint, preferences);
        
        // Add to history
        this.routeHistory.push({
            ...route,
            calculatedAt: new Date(),
            startPoint,
            endPoint
        });
        
        this.displayRoute(route);
        return route;
    }
    
    displayRoute(route) {
        console.log(\`\\n📍 \${route.strategy}\`);
        console.log(route.description);
        console.log(\`Distance: \${route.distance.toFixed(1)} miles\`);
        console.log(\`Estimated time: \${route.estimatedTime.toFixed(0)} minutes\`);
        console.log(\`Fuel cost: $\${route.fuelCost.toFixed(2)}\`);
        console.log(\`Toll fees: $\${route.tollFees.toFixed(2)}\`);
        console.log(\`Total cost: $\${route.totalCost.toFixed(2)}\`);
        console.log(\`Road types: \${route.roadTypes.join(', ')}\`);
        
        if (route.pointsOfInterest) {
            console.log(\`\\n🎯 Points of Interest:\`);
            route.pointsOfInterest.forEach(poi => console.log(\`  • \${poi}\`));
        }
        
        console.log(\`\\n✅ Advantages: \${route.advantages.join(', ')}\`);
        console.log(\`⚠️ Disadvantages: \${route.disadvantages.join(', ')}\`);
    }
    
    compareRoutes(startPoint, endPoint, strategies, preferences = {}) {
        console.log(\`\\n📊 Comparing route strategies\`);
        console.log(\`From \${startPoint.name} to \${endPoint.name}\`);
        
        const routes = strategies.map(strategy => {
            const originalStrategy = this.strategy;
            this.setStrategy(strategy);
            const route = this.strategy.calculateRoute(startPoint, endPoint, preferences);
            this.strategy = originalStrategy;
            return route;
        });
        
        console.log(\`\\n📈 Route Comparison Summary:\`);
        routes.forEach(route => {
            console.log(\`\${route.strategy}: \${route.distance.toFixed(1)}mi, \${route.estimatedTime.toFixed(0)}min, $\${route.totalCost.toFixed(2)}\`);
        });
        
        return routes;
    }
    
    getRouteHistory() {
        return this.routeHistory;
    }
}`
    }
};
