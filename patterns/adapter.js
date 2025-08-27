// Adapter Pattern Implementation
window.AdapterPattern = {
    name: 'Adapter',
    category: 'structural',
    difficulty: 'Intermediate',
    intent: 'Convert the interface of a class into another interface clients expect. Adapter lets classes work together that couldn\'t otherwise because of incompatible interfaces.',
    problem: 'You have a class with a specific interface, but you need to use it with code that expects a different interface. This often happens when integrating third-party libraries or legacy code.',
    solution: 'Create an adapter class that implements the expected interface and delegates calls to the existing class, translating between the two interfaces.',
    useCases: [
        'Integrating third-party libraries with different APIs',
        'Making legacy code work with new systems',
        'Creating a unified interface for multiple similar classes',
        'Adapting external services to your application\'s interface'
    ],
    implementations: {
        javascript: `// Target interface that the client expects
class PaymentProcessor {
    processPayment(amount) {
        throw new Error('processPayment method must be implemented');
    }
}

// Existing class with incompatible interface
class LegacyPaymentSystem {
    charge(amount, currency = 'USD') {
        console.log(\`Charging \${amount} \${currency} using legacy system\`);
        return { success: true, transactionId: 'legacy_' + Date.now() };
    }
}

// Adapter class
class LegacyPaymentAdapter extends PaymentProcessor {
    constructor(legacySystem) {
        super();
        this.legacySystem = legacySystem;
    }
    
    processPayment(amount) {
        // Adapt the legacy interface to the expected interface
        const result = this.legacySystem.charge(amount);
        return {
            success: result.success,
            message: 'Payment processed successfully',
            transactionId: result.transactionId
        };
    }
}

// Client code
const legacySystem = new LegacyPaymentSystem();
const adapter = new LegacyPaymentAdapter(legacySystem);

// Client can now use the adapter as if it were a PaymentProcessor
const result = adapter.processPayment(100);
console.log(result);`,

        python: `from abc import ABC, abstractmethod

# Target interface
class PaymentProcessor(ABC):
    @abstractmethod
    def process_payment(self, amount):
        pass

# Existing class with incompatible interface
class LegacyPaymentSystem:
    def charge(self, amount, currency='USD'):
        print(f"Charging {amount} {currency} using legacy system")
        return {'success': True, 'transaction_id': f'legacy_{int(time.time())}'}

# Adapter class
class LegacyPaymentAdapter(PaymentProcessor):
    def __init__(self, legacy_system):
        self.legacy_system = legacy_system
    
    def process_payment(self, amount):
        # Adapt the legacy interface to the expected interface
        result = self.legacy_system.charge(amount)
        return {
            'success': result['success'],
            'message': 'Payment processed successfully',
            'transaction_id': result['transaction_id']
        }

# Client code
legacy_system = LegacyPaymentSystem()
adapter = LegacyPaymentAdapter(legacy_system)
result = adapter.process_payment(100)
print(result)`,

        java: `// Target interface
public interface PaymentProcessor {
    PaymentResult processPayment(double amount);
}

// Existing class with incompatible interface
public class LegacyPaymentSystem {
    public ChargeResult charge(double amount, String currency) {
        System.out.println("Charging " + amount + " " + currency + " using legacy system");
        return new ChargeResult(true, "legacy_" + System.currentTimeMillis());
    }
}

// Adapter class
public class LegacyPaymentAdapter implements PaymentProcessor {
    private LegacyPaymentSystem legacySystem;
    
    public LegacyPaymentAdapter(LegacyPaymentSystem legacySystem) {
        this.legacySystem = legacySystem;
    }
    
    @Override
    public PaymentResult processPayment(double amount) {
        // Adapt the legacy interface to the expected interface
        ChargeResult result = legacySystem.charge(amount, "USD");
        return new PaymentResult(
            result.isSuccess(),
            "Payment processed successfully",
            result.getTransactionId()
        );
    }
}

// Client code
LegacyPaymentSystem legacySystem = new LegacyPaymentSystem();
PaymentProcessor adapter = new LegacyPaymentAdapter(legacySystem);
PaymentResult result = adapter.processPayment(100.0);`,

        typescript: `// Target interface
interface PaymentProcessor {
    processPayment(amount: number): PaymentResult;
}

interface PaymentResult {
    success: boolean;
    message: string;
    transactionId: string;
}

// Existing class with incompatible interface
class LegacyPaymentSystem {
    charge(amount: number, currency: string = 'USD'): ChargeResult {
        console.log(\`Charging \${amount} \${currency} using legacy system\`);
        return { 
            success: true, 
            transactionId: 'legacy_' + Date.now() 
        };
    }
}

interface ChargeResult {
    success: boolean;
    transactionId: string;
}

// Adapter class
class LegacyPaymentAdapter implements PaymentProcessor {
    private legacySystem: LegacyPaymentSystem;
    
    constructor(legacySystem: LegacyPaymentSystem) {
        this.legacySystem = legacySystem;
    }
    
    processPayment(amount: number): PaymentResult {
        // Adapt the legacy interface to the expected interface
        const result = this.legacySystem.charge(amount);
        return {
            success: result.success,
            message: 'Payment processed successfully',
            transactionId: result.transactionId
        };
    }
}

// Client code
const legacySystem = new LegacyPaymentSystem();
const adapter: PaymentProcessor = new LegacyPaymentAdapter(legacySystem);
const result = adapter.processPayment(100);`
    },
    realWorldExamples: [
        {
            title: 'Database Adapter',
            description: 'Adapting different database drivers to a common interface',
            code: `// Database interface
class Database {
    query(sql) { throw new Error('Must implement'); }
}

// MySQL driver with different interface
class MySQLDriver {
    execute(sql, params = []) {
        console.log('MySQL executing:', sql);
        return { rows: [], affected: 0 };
    }
}

// MySQL Adapter
class MySQLAdapter extends Database {
    constructor(driver) {
        super();
        this.driver = driver;
    }
    
    query(sql) {
        return this.driver.execute(sql);
    }
}`
        },
        {
            title: 'API Adapter',
            description: 'Adapting external API responses to your application format',
            code: `// Expected weather data format
class WeatherService {
    getWeather(city) { throw new Error('Must implement'); }
}

// External API with different format
class ExternalWeatherAPI {
    fetchWeatherData(location) {
        return {
            location: location,
            temperature: { celsius: 25, fahrenheit: 77 },
            conditions: 'sunny'
        };
    }
}

// API Adapter
class WeatherAPIAdapter extends WeatherService {
    constructor(api) {
        super();
        this.api = api;
    }
    
    getWeather(city) {
        const data = this.api.fetchWeatherData(city);
        return {
            city: data.location,
            temp: data.temperature.celsius,
            description: data.conditions
        };
    }
}`
        },
        {
            title: 'File Format Adapter',
            description: 'Converting between different file formats',
            code: `// Expected document interface
class DocumentProcessor {
    process(content) { throw new Error('Must implement'); }
}

// Legacy XML processor
class XMLProcessor {
    parseXML(xmlString) {
        console.log('Parsing XML:', xmlString);
        return { data: 'parsed xml data' };
    }
}

// XML to JSON Adapter
class XMLToJSONAdapter extends DocumentProcessor {
    constructor(xmlProcessor) {
        super();
        this.xmlProcessor = xmlProcessor;
    }
    
    process(content) {
        const xmlData = this.xmlProcessor.parseXML(content);
        return JSON.stringify(xmlData);
    }
}`
        }
    ],
    exercise: {
        title: 'Create a Logging Adapter',
        description: 'You have a legacy logging system that uses a different interface than your new application expects. Create an adapter to bridge this gap.',
        requirements: [
            'Create a Logger interface with log(level, message) method',
            'Create a LegacyLogger class with logMessage(severity, text) method',
            'Implement an adapter that converts between the interfaces',
            'The adapter should map log levels appropriately',
            'Test the adapter with different log levels'
        ],
        starterCode: `// TODO: Create Logger interface
class Logger {
    log(level, message) {
        throw new Error('Must implement');
    }
}

// TODO: Create LegacyLogger class
class LegacyLogger {
    logMessage(severity, text) {
        console.log(\`[\${severity.toUpperCase()}] \${text}\`);
    }
}

// TODO: Create LegacyLoggerAdapter
class LegacyLoggerAdapter extends Logger {
    constructor(legacyLogger) {
        super();
        this.legacyLogger = legacyLogger;
    }
    
    log(level, message) {
        // TODO: Implement the adapter logic
        // Map 'info' -> 'info', 'error' -> 'error', 'debug' -> 'debug'
    }
}

// TODO: Test your adapter
const legacyLogger = new LegacyLogger();
const adapter = new LegacyLoggerAdapter(legacyLogger);

// Test different log levels
adapter.log('info', 'Application started');
adapter.log('error', 'Something went wrong');
adapter.log('debug', 'Debug information');`,
        solution: `// Logger interface
class Logger {
    log(level, message) {
        throw new Error('Must implement');
    }
}

// LegacyLogger class
class LegacyLogger {
    logMessage(severity, text) {
        console.log(\`[\${severity.toUpperCase()}] \${text}\`);
    }
}

// LegacyLoggerAdapter
class LegacyLoggerAdapter extends Logger {
    constructor(legacyLogger) {
        super();
        this.legacyLogger = legacyLogger;
    }
    
    log(level, message) {
        // Map the new interface to the legacy interface
        this.legacyLogger.logMessage(level, message);
    }
}

// Test the adapter
const legacyLogger = new LegacyLogger();
const adapter = new LegacyLoggerAdapter(legacyLogger);

adapter.log('info', 'Application started');
adapter.log('error', 'Something went wrong');
adapter.log('debug', 'Debug information');`,
        explanation: 'The adapter pattern allows us to use the legacy logging system with the new interface. The adapter simply maps the log(level, message) calls to the legacy logMessage(severity, text) method, maintaining the same functionality while providing a compatible interface.'
    }
};
