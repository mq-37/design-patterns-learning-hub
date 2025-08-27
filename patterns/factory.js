// Factory Method Pattern - Complete Implementation

window.FactoryPattern = {
    name: 'Factory Method',
    category: 'creational',
    difficulty: 'Beginner',
    intent: 'Create objects without specifying their exact classes. Define an interface for creating objects, but let subclasses decide which classes to instantiate.',
    problem: 'Creating objects directly creates tight coupling and makes it difficult to introduce new types without modifying existing code.',
    solution: 'Create objects through a common interface, delegating instantiation to specialized factory functions or classes.',
    useCases: [
        'Creating UI components based on type',
        'Database connections for different databases',
        'Payment processor selection',
        'File format parsers',
        'Plugin and extension systems'
    ],
    implementations: {
        javascript: `// Factory Method Pattern - Payment Processor Example
class PaymentProcessor {
    processPayment(amount) {
        throw new Error('processPayment must be implemented');
    }
    
    validatePayment(amount) {
        return amount > 0 && typeof amount === 'number';
    }
    
    formatCurrency(amount) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(amount);
    }
}

// Concrete Products
class PayPalProcessor extends PaymentProcessor {
    processPayment(amount) {
        if (!this.validatePayment(amount)) {
            throw new Error('Invalid payment amount');
        }
        
        const fee = amount * 0.029 + 0.30; // PayPal fee structure
        const total = amount + fee;
        
        return {
            success: true,
            processor: 'PayPal',
            transactionId: \`PP\${Date.now()}\`,
            amount: this.formatCurrency(amount),
            fee: this.formatCurrency(fee),
            total: this.formatCurrency(total),
            estimatedArrival: '1-2 business days'
        };
    }
}

class StripeProcessor extends PaymentProcessor {
    processPayment(amount) {
        if (!this.validatePayment(amount)) {
            throw new Error('Invalid payment amount');
        }
        
        const fee = amount * 0.029 + 0.30; // Stripe fee structure
        const total = amount + fee;
        
        return {
            success: true,
            processor: 'Stripe',
            transactionId: \`ST_\${Math.random().toString(36).substring(2, 15)}\`,
            amount: this.formatCurrency(amount),
            fee: this.formatCurrency(fee),
            total: this.formatCurrency(total),
            estimatedArrival: 'Instant'
        };
    }
}

class CryptoProcessor extends PaymentProcessor {
    processPayment(amount) {
        if (!this.validatePayment(amount)) {
            throw new Error('Invalid payment amount');
        }
        
        const networkFee = 5; // Fixed network fee
        const total = amount + networkFee;
        
        return {
            success: true,
            processor: 'Cryptocurrency',
            transactionId: \`BTC\${Date.now()}\`,
            amount: this.formatCurrency(amount),
            fee: this.formatCurrency(networkFee),
            total: this.formatCurrency(total),
            estimatedArrival: '10-60 minutes'
        };
    }
}

// Factory
class PaymentFactory {
    static createProcessor(type) {
        const processors = {
            paypal: PayPalProcessor,
            stripe: StripeProcessor,
            crypto: CryptoProcessor
        };
        
        const ProcessorClass = processors[type.toLowerCase()];
        if (!ProcessorClass) {
            throw new Error(\`Unknown payment processor: \${type}\`);
        }
        
        return new ProcessorClass();
    }
    
    static getAvailableProcessors() {
        return ['paypal', 'stripe', 'crypto'];
    }
    
    static getProcessorInfo(type) {
        const info = {
            paypal: { 
                description: 'Digital wallet and payment system',
                fees: '2.9% + $0.30',
                processingTime: '1-2 business days'
            },
            stripe: { 
                description: 'Online payment processing platform',
                fees: '2.9% + $0.30',
                processingTime: 'Instant'
            },
            crypto: { 
                description: 'Cryptocurrency payment processing',
                fees: 'Fixed $5 network fee',
                processingTime: '10-60 minutes'
            }
        };
        
        return info[type.toLowerCase()] || null;
    }
}

// Usage
const paypal = PaymentFactory.createProcessor('paypal');
const stripe = PaymentFactory.createProcessor('stripe');
const crypto = PaymentFactory.createProcessor('crypto');

console.log(paypal.processPayment(100));
console.log(stripe.processPayment(100));
console.log(crypto.processPayment(100));`,

        python: `from abc import ABC, abstractmethod

class PaymentProcessor(ABC):
    @abstractmethod
    def process_payment(self, amount):
        pass
    
    def validate_payment(self, amount):
        return amount > 0 and isinstance(amount, (int, float))
    
    def format_currency(self, amount):
        return f"${amount:.2f}"

class PayPalProcessor(PaymentProcessor):
    def process_payment(self, amount):
        if not self.validate_payment(amount):
            raise ValueError("Invalid payment amount")
        
        fee = amount * 0.029 + 0.30
        total = amount + fee
        
        return {
            'success': True,
            'processor': 'PayPal',
            'transaction_id': f"PP{int(time.time())}",
            'amount': self.format_currency(amount),
            'fee': self.format_currency(fee),
            'total': self.format_currency(total),
            'estimated_arrival': '1-2 business days'
        }

class StripeProcessor(PaymentProcessor):
    def process_payment(self, amount):
        if not self.validate_payment(amount):
            raise ValueError("Invalid payment amount")
        
        fee = amount * 0.029 + 0.30
        total = amount + fee
        
        return {
            'success': True,
            'processor': 'Stripe',
            'transaction_id': f"ST_{random.randint(100000, 999999)}",
            'amount': self.format_currency(amount),
            'fee': self.format_currency(fee),
            'total': self.format_currency(total),
            'estimated_arrival': 'Instant'
        }

class CryptoProcessor(PaymentProcessor):
    def process_payment(self, amount):
        if not self.validate_payment(amount):
            raise ValueError("Invalid payment amount")
        
        network_fee = 5
        total = amount + network_fee
        
        return {
            'success': True,
            'processor': 'Cryptocurrency',
            'transaction_id': f"BTC{int(time.time())}",
            'amount': self.format_currency(amount),
            'fee': self.format_currency(network_fee),
            'total': self.format_currency(total),
            'estimated_arrival': '10-60 minutes'
        }

class PaymentFactory:
    @staticmethod
    def create_processor(processor_type):
        processors = {
            'paypal': PayPalProcessor,
            'stripe': StripeProcessor,
            'crypto': CryptoProcessor
        }
        
        processor_class = processors.get(processor_type.lower())
        if not processor_class:
            raise ValueError(f"Unknown payment processor: {processor_type}")
        
        return processor_class()
    
    @staticmethod
    def get_available_processors():
        return ['paypal', 'stripe', 'crypto']

# Usage
paypal = PaymentFactory.create_processor('paypal')
stripe = PaymentFactory.create_processor('stripe')
crypto = PaymentFactory.create_processor('crypto')

print(paypal.process_payment(100))
print(stripe.process_payment(100))
print(crypto.process_payment(100))`,

        java: `public abstract class PaymentProcessor {
    public abstract PaymentResult processPayment(double amount);
    
    protected boolean validatePayment(double amount) {
        return amount > 0;
    }
    
    protected String formatCurrency(double amount) {
        return String.format("$%.2f", amount);
    }
}

public class PayPalProcessor extends PaymentProcessor {
    @Override
    public PaymentResult processPayment(double amount) {
        if (!validatePayment(amount)) {
            throw new IllegalArgumentException("Invalid payment amount");
        }
        
        double fee = amount * 0.029 + 0.30;
        double total = amount + fee;
        
        return new PaymentResult(
            true,
            "PayPal",
            "PP" + System.currentTimeMillis(),
            formatCurrency(amount),
            formatCurrency(fee),
            formatCurrency(total),
            "1-2 business days"
        );
    }
}

public class StripeProcessor extends PaymentProcessor {
    @Override
    public PaymentResult processPayment(double amount) {
        if (!validatePayment(amount)) {
            throw new IllegalArgumentException("Invalid payment amount");
        }
        
        double fee = amount * 0.029 + 0.30;
        double total = amount + fee;
        
        return new PaymentResult(
            true,
            "Stripe",
            "ST_" + Math.random(),
            formatCurrency(amount),
            formatCurrency(fee),
            formatCurrency(total),
            "Instant"
        );
    }
}

public class CryptoProcessor extends PaymentProcessor {
    @Override
    public PaymentResult processPayment(double amount) {
        if (!validatePayment(amount)) {
            throw new IllegalArgumentException("Invalid payment amount");
        }
        
        double networkFee = 5.0;
        double total = amount + networkFee;
        
        return new PaymentResult(
            true,
            "Cryptocurrency",
            "BTC" + System.currentTimeMillis(),
            formatCurrency(amount),
            formatCurrency(networkFee),
            formatCurrency(total),
            "10-60 minutes"
        );
    }
}

public class PaymentFactory {
    public static PaymentProcessor createProcessor(String type) {
        switch (type.toLowerCase()) {
            case "paypal":
                return new PayPalProcessor();
            case "stripe":
                return new StripeProcessor();
            case "crypto":
                return new CryptoProcessor();
            default:
                throw new IllegalArgumentException("Unknown payment processor: " + type);
        }
    }
    
    public static String[] getAvailableProcessors() {
        return new String[]{"paypal", "stripe", "crypto"};
    }
}

// Usage
PaymentProcessor paypal = PaymentFactory.createProcessor("paypal");
PaymentProcessor stripe = PaymentFactory.createProcessor("stripe");
PaymentProcessor crypto = PaymentFactory.createProcessor("crypto");

System.out.println(paypal.processPayment(100.0));
System.out.println(stripe.processPayment(100.0));
System.out.println(crypto.processPayment(100.0));`,

        typescript: `abstract class PaymentProcessor {
    abstract processPayment(amount: number): PaymentResult;
    
    protected validatePayment(amount: number): boolean {
        return amount > 0 && typeof amount === 'number';
    }
    
    protected formatCurrency(amount: number): string {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(amount);
    }
}

interface PaymentResult {
    success: boolean;
    processor: string;
    transactionId: string;
    amount: string;
    fee: string;
    total: string;
    estimatedArrival: string;
}

class PayPalProcessor extends PaymentProcessor {
    processPayment(amount: number): PaymentResult {
        if (!this.validatePayment(amount)) {
            throw new Error('Invalid payment amount');
        }
        
        const fee = amount * 0.029 + 0.30;
        const total = amount + fee;
        
        return {
            success: true,
            processor: 'PayPal',
            transactionId: \`PP\${Date.now()}\`,
            amount: this.formatCurrency(amount),
            fee: this.formatCurrency(fee),
            total: this.formatCurrency(total),
            estimatedArrival: '1-2 business days'
        };
    }
}

class StripeProcessor extends PaymentProcessor {
    processPayment(amount: number): PaymentResult {
        if (!this.validatePayment(amount)) {
            throw new Error('Invalid payment amount');
        }
        
        const fee = amount * 0.029 + 0.30;
        const total = amount + fee;
        
        return {
            success: true,
            processor: 'Stripe',
            transactionId: \`ST_\${Math.random().toString(36).substring(2, 15)}\`,
            amount: this.formatCurrency(amount),
            fee: this.formatCurrency(fee),
            total: this.formatCurrency(total),
            estimatedArrival: 'Instant'
        };
    }
}

class CryptoProcessor extends PaymentProcessor {
    processPayment(amount: number): PaymentResult {
        if (!this.validatePayment(amount)) {
            throw new Error('Invalid payment amount');
        }
        
        const networkFee = 5;
        const total = amount + networkFee;
        
        return {
            success: true,
            processor: 'Cryptocurrency',
            transactionId: \`BTC\${Date.now()}\`,
            amount: this.formatCurrency(amount),
            fee: this.formatCurrency(networkFee),
            total: this.formatCurrency(total),
            estimatedArrival: '10-60 minutes'
        };
    }
}

class PaymentFactory {
    static createProcessor(type: string): PaymentProcessor {
        const processors: { [key: string]: new () => PaymentProcessor } = {
            paypal: PayPalProcessor,
            stripe: StripeProcessor,
            crypto: CryptoProcessor
        };
        
        const ProcessorClass = processors[type.toLowerCase()];
        if (!ProcessorClass) {
            throw new Error(\`Unknown payment processor: \${type}\`);
        }
        
        return new ProcessorClass();
    }
    
    static getAvailableProcessors(): string[] {
        return ['paypal', 'stripe', 'crypto'];
    }
}

// Usage
const paypal: PaymentProcessor = PaymentFactory.createProcessor('paypal');
const stripe: PaymentProcessor = PaymentFactory.createProcessor('stripe');
const crypto: PaymentProcessor = PaymentFactory.createProcessor('crypto');

console.log(paypal.processPayment(100));
console.log(stripe.processPayment(100));
console.log(crypto.processPayment(100));`
    },
    realWorldExamples: [
        {
            title: 'Document Parser Factory',
            description: 'Factory for creating different document parsers based on file type',
            code: `// Document Parser Factory
class DocumentParser {
    parse(content) {
        throw new Error('parse method must be implemented');
    }
    
    getSupportedFormats() {
        throw new Error('getSupportedFormats must be implemented');
    }
}

class PDFParser extends DocumentParser {
    parse(content) {
        console.log('Parsing PDF document...');
        return {
            type: 'PDF',
            pages: Math.ceil(content.length / 1000),
            text: content.substring(0, 500) + '...',
            metadata: { format: 'PDF', version: '1.7' }
        };
    }
    
    getSupportedFormats() {
        return ['pdf', 'PDF'];
    }
}

class WordParser extends DocumentParser {
    parse(content) {
        console.log('Parsing Word document...');
        return {
            type: 'Word',
            sections: content.split('\\n\\n').length,
            text: content.substring(0, 500) + '...',
            metadata: { format: 'DOCX', version: '2019' }
        };
    }
    
    getSupportedFormats() {
        return ['doc', 'docx', 'DOC', 'DOCX'];
    }
}

class ExcelParser extends DocumentParser {
    parse(content) {
        console.log('Parsing Excel document...');
        const rows = content.split('\\n').length;
        const columns = content.split('\\n')[0].split(',').length;
        
        return {
            type: 'Excel',
            rows,
            columns,
            data: content.split('\\n').slice(0, 3),
            metadata: { format: 'XLSX', version: '2019' }
        };
    }
    
    getSupportedFormats() {
        return ['xls', 'xlsx', 'XLS', 'XLSX'];
    }
}

class DocumentParserFactory {
    static createParser(fileType) {
        const parsers = {
            pdf: PDFParser,
            doc: WordParser,
            docx: WordParser,
            xls: ExcelParser,
            xlsx: ExcelParser
        };
        
        const ParserClass = parsers[fileType.toLowerCase()];
        if (!ParserClass) {
            throw new Error(\`Unsupported file type: \${fileType}\`);
        }
        
        return new ParserClass();
    }
    
    static getSupportedTypes() {
        return ['pdf', 'doc', 'docx', 'xls', 'xlsx'];
    }
}

// Usage
const pdfParser = DocumentParserFactory.createParser('pdf');
const wordParser = DocumentParserFactory.createParser('docx');
const excelParser = DocumentParserFactory.createParser('xlsx');

console.log(pdfParser.parse('PDF content here...'));
console.log(wordParser.parse('Word document content...'));
console.log(excelParser.parse('col1,col2,col3\\nrow1,row1,row1\\nrow2,row2,row2'));`
        },
        {
            title: 'Vehicle Factory',
            description: 'Factory for creating different types of vehicles',
            code: `// Vehicle Factory
class Vehicle {
    constructor(options = {}) {
        this.brand = options.brand || 'Unknown';
        this.model = options.model || 'Unknown';
        this.year = options.year || new Date().getFullYear();
        this.color = options.color || 'White';
    }
    
    getInfo() {
        return {
            brand: this.brand,
            model: this.model,
            year: this.year,
            color: this.color,
            type: this.constructor.name
        };
    }
    
    getSpecificInfo() {
        throw new Error('getSpecificInfo must be implemented');
    }
}

class Car extends Vehicle {
    constructor(options = {}) {
        super(options);
        this.doors = options.doors || 4;
        this.seats = options.seats || 5;
        this.mpg = options.mpg || 25;
        this.price = options.price || 25000;
    }
    
    getSpecificInfo() {
        return {
            doors: this.doors,
            seats: this.seats,
            mpg: this.mpg,
            fuelCapacity: '15 gallons'
        };
    }
}

class Motorcycle extends Vehicle {
    constructor(options = {}) {
        super(options);
        this.engineSize = options.engineSize || 500; // CC
        this.type = options.type || 'cruiser';
        this.mpg = options.mpg || 45;
        this.price = options.price || 15000;
    }
    
    getSpecificInfo() {
        return {
            engineSize: \`\${this.engineSize}cc\`,
            type: this.type,
            mpg: this.mpg,
            seats: 2
        };
    }
}

class Truck extends Vehicle {
    constructor(options = {}) {
        super(options);
        this.bedLength = options.bedLength || 6; // feet
        this.towingCapacity = options.towingCapacity || 5000; // lbs
        this.mpg = options.mpg || 18;
        this.price = options.price || 35000;
    }
    
    getSpecificInfo() {
        return {
            bedLength: \`\${this.bedLength}ft\`,
            towingCapacity: \`\${this.towingCapacity.toLocaleString()} lbs\`,
            mpg: this.mpg,
            seats: '2-6'
        };
    }
}

class VehicleFactory {
    static createVehicle(type, options = {}) {
        const vehicles = {
            car: Car,
            motorcycle: Motorcycle,
            truck: Truck
        };
        
        const VehicleClass = vehicles[type.toLowerCase()];
        if (!VehicleClass) {
            throw new Error(\`Unknown vehicle type: \${type}\`);
        }
        
        return new VehicleClass(options);
    }
    
    static getAvailableTypes() {
        return ['car', 'motorcycle', 'truck'];
    }
    
    static getTypeInfo(type) {
        const info = {
            car: { description: 'Standard passenger vehicle', capacity: '4-8 passengers' },
            motorcycle: { description: 'Two-wheeled motor vehicle', capacity: '1-2 passengers' },
            truck: { description: 'Heavy-duty hauling vehicle', capacity: '2-6 passengers + cargo' }
        };
        
        return info[type.toLowerCase()] || null;
    }
}

// Usage
const car = VehicleFactory.createVehicle('car', { brand: 'Toyota', model: 'Camry' });
const motorcycle = VehicleFactory.createVehicle('motorcycle', { brand: 'Harley', engineSize: 883 });
const truck = VehicleFactory.createVehicle('truck', { brand: 'Ford', towingCapacity: 10000 });

console.log(car.getInfo(), car.getSpecificInfo());
console.log(motorcycle.getInfo(), motorcycle.getSpecificInfo());
console.log(truck.getInfo(), truck.getSpecificInfo());`
        }
    ],
    exercise: {
        title: 'Build a Vehicle Factory',
        description: 'Create a factory for different types of vehicles with specific configurations.',
        hint: 'Think about what properties different vehicle types share and what makes them unique.',
        requirements: [
            'Create a base Vehicle class with common properties',
            'Implement Car, Motorcycle, and Truck subclasses',
            'Create a VehicleFactory with a createVehicle method',
            'Support different configuration options for each vehicle type',
            'Add methods to get vehicle information and specifications'
        ],
        starterCode: `// TODO: Implement Vehicle base class
class Vehicle {
    // TODO: Add common properties and methods
}

// TODO: Implement Car subclass
class Car extends Vehicle {
    // TODO: Add car-specific properties and methods
}

// TODO: Implement Motorcycle subclass
class Motorcycle extends Vehicle {
    // TODO: Add motorcycle-specific properties and methods
}

// TODO: Implement Truck subclass
class Truck extends Vehicle {
    // TODO: Add truck-specific properties and methods
}

// TODO: Implement VehicleFactory
class VehicleFactory {
    static createVehicle(type, options = {}) {
        // TODO: Implement factory method
    }
}

// Test your implementation
const car = VehicleFactory.createVehicle('car', { brand: 'Toyota', model: 'Camry' });
const motorcycle = VehicleFactory.createVehicle('motorcycle', { brand: 'Harley' });
const truck = VehicleFactory.createVehicle('truck', { brand: 'Ford' });

console.log('Car:', car.getInfo());
console.log('Motorcycle:', motorcycle.getInfo());
console.log('Truck:', truck.getInfo());`,
        
        solution: `class Vehicle {
    constructor(options = {}) {
        this.brand = options.brand || 'Unknown';
        this.model = options.model || 'Unknown';
        this.year = options.year || new Date().getFullYear();
        this.color = options.color || 'White';
    }
    
    getInfo() {
        return {
            brand: this.brand,
            model: this.model,
            year: this.year,
            color: this.color,
            type: this.constructor.name
        };
    }
    
    getSpecificInfo() {
        throw new Error('getSpecificInfo must be implemented');
    }
}

class Car extends Vehicle {
    constructor(options = {}) {
        super(options);
        this.doors = options.doors || 4;
        this.seats = options.seats || 5;
        this.mpg = options.mpg || 25;
        this.price = options.price || 25000;
    }
    
    getSpecificInfo() {
        return {
            doors: this.doors,
            seats: this.seats,
            mpg: this.mpg,
            fuelCapacity: '15 gallons'
        };
    }
}

class Motorcycle extends Vehicle {
    constructor(options = {}) {
        super(options);
        this.engineSize = options.engineSize || 500; // CC
        this.type = options.type || 'cruiser';
        this.mpg = options.mpg || 45;
        this.price = options.price || 15000;
    }
    
    getSpecificInfo() {
        return {
            engineSize: \`\${this.engineSize}cc\`,
            type: this.type,
            mpg: this.mpg,
            seats: 2
        };
    }
}

class Truck extends Vehicle {
    constructor(options = {}) {
        super(options);
        this.bedLength = options.bedLength || 6; // feet
        this.towingCapacity = options.towingCapacity || 5000; // lbs
        this.mpg = options.mpg || 18;
        this.price = options.price || 35000;
    }
    
    getSpecificInfo() {
        return {
            bedLength: \`\${this.bedLength}ft\`,
            towingCapacity: \`\${this.towingCapacity.toLocaleString()} lbs\`,
            mpg: this.mpg,
            seats: '2-6'
        };
    }
}

class VehicleFactory {
    static createVehicle(type, options = {}) {
        const vehicles = {
            car: Car,
            motorcycle: Motorcycle,
            truck: Truck
        };
        
        const VehicleClass = vehicles[type.toLowerCase()];
        if (!VehicleClass) {
            throw new Error(\`Unknown vehicle type: \${type}\`);
        }
        
        return new VehicleClass(options);
    }
    
    static getAvailableTypes() {
        return ['car', 'motorcycle', 'truck'];
    }
    
    static getTypeInfo(type) {
        const info = {
            car: { description: 'Standard passenger vehicle', capacity: '4-8 passengers' },
            motorcycle: { description: 'Two-wheeled motor vehicle', capacity: '1-2 passengers' },
            truck: { description: 'Heavy-duty hauling vehicle', capacity: '2-6 passengers + cargo' }
        };
        
        return info[type.toLowerCase()] || null;
    }
}

// Test the implementation
const car = VehicleFactory.createVehicle('car', { brand: 'Toyota', model: 'Camry' });
const motorcycle = VehicleFactory.createVehicle('motorcycle', { brand: 'Harley', engineSize: 883 });
const truck = VehicleFactory.createVehicle('truck', { brand: 'Ford', towingCapacity: 10000 });

console.log('Car:', car.getInfo(), car.getSpecificInfo());
console.log('Motorcycle:', motorcycle.getInfo(), motorcycle.getSpecificInfo());
console.log('Truck:', truck.getInfo(), truck.getSpecificInfo());`
    }
};
