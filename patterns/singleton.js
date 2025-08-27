// Singleton Pattern - Complete Implementation

window.SingletonPattern = {
    name: 'Singleton',
    category: 'creational',
    difficulty: 'Beginner',
    intent: 'Ensure a class has only one instance and provide a global point of access to it.',
    problem: 'Sometimes you need exactly one instance of a class - like a database connection or logger. Multiple instances could lead to inconsistent behavior or resource conflicts.',
    solution: 'Make the class responsible for keeping track of its sole instance. The class ensures no other instance can be created by intercepting requests to create new objects.',
    useCases: [
        'Database connection pools',
        'Application configuration settings',
        'Logging services',
        'Cache managers',
        'Thread pools'
    ],
    implementations: {
        javascript: `// Modern Singleton Implementation
class DatabaseConnection {
    constructor() {
        if (DatabaseConnection.instance) {
            return DatabaseConnection.instance;
        }
        
        this.connectionString = 'mongodb://localhost:27017';
        this.isConnected = false;
        this.queries = [];
        this.createdAt = new Date();
        
        DatabaseConnection.instance = this;
        return this;
    }
    
    static getInstance() {
        if (!DatabaseConnection.instance) {
            DatabaseConnection.instance = new DatabaseConnection();
        }
        return DatabaseConnection.instance;
    }
    
    connect() {
        if (!this.isConnected) {
            this.isConnected = true;
            console.log('✅ Connected to database');
        }
        return this;
    }
    
    query(sql) {
        if (!this.isConnected) {
            throw new Error('Database not connected');
        }
        this.queries.push(sql);
        console.log(\`🔍 Executing: \${sql}\`);
        return { results: [], count: 0 };
    }
    
    getStats() {
        return {
            connected: this.isConnected,
            queries: this.queries.length,
            uptime: Date.now() - this.createdAt.getTime()
        };
    }
}

// Usage
const db1 = new DatabaseConnection();
const db2 = new DatabaseConnection();
console.log('Same instance?', db1 === db2); // true

db1.connect().query('SELECT * FROM users');
console.log('Stats:', db2.getStats());`,

        python: `class DatabaseConnection:
    _instance = None
    
    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
            cls._instance.connection_string = 'mongodb://localhost:27017'
            cls._instance.is_connected = False
            cls._instance.queries = []
            cls._instance.created_at = datetime.now()
        return cls._instance
    
    @classmethod
    def get_instance(cls):
        if cls._instance is None:
            cls._instance = DatabaseConnection()
        return cls._instance
    
    def connect(self):
        if not self.is_connected:
            self.is_connected = True
            print('✅ Connected to database')
        return self
    
    def query(self, sql):
        if not self.is_connected:
            raise Exception('Database not connected')
        self.queries.append(sql)
        print(f'🔍 Executing: {sql}')
        return {'results': [], 'count': 0}
    
    def get_stats(self):
        return {
            'connected': self.is_connected,
            'queries': len(self.queries),
            'uptime': (datetime.now() - self.created_at).total_seconds()
        }

# Usage
db1 = DatabaseConnection()
db2 = DatabaseConnection()
print('Same instance?', db1 is db2)  # True

db1.connect().query('SELECT * FROM users')
print('Stats:', db2.get_stats())`,

        java: `public class DatabaseConnection {
    private static DatabaseConnection instance;
    private String connectionString;
    private boolean isConnected;
    private List<String> queries;
    private Date createdAt;
    
    private DatabaseConnection() {
        this.connectionString = "mongodb://localhost:27017";
        this.isConnected = false;
        this.queries = new ArrayList<>();
        this.createdAt = new Date();
    }
    
    public static DatabaseConnection getInstance() {
        if (instance == null) {
            instance = new DatabaseConnection();
        }
        return instance;
    }
    
    public DatabaseConnection connect() {
        if (!isConnected) {
            isConnected = true;
            System.out.println("✅ Connected to database");
        }
        return this;
    }
    
    public QueryResult query(String sql) {
        if (!isConnected) {
            throw new RuntimeException("Database not connected");
        }
        queries.add(sql);
        System.out.println("🔍 Executing: " + sql);
        return new QueryResult();
    }
    
    public Map<String, Object> getStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("connected", isConnected);
        stats.put("queries", queries.size());
        stats.put("uptime", System.currentTimeMillis() - createdAt.getTime());
        return stats;
    }
}

// Usage
DatabaseConnection db1 = DatabaseConnection.getInstance();
DatabaseConnection db2 = DatabaseConnection.getInstance();
System.out.println("Same instance? " + (db1 == db2)); // true

db1.connect().query("SELECT * FROM users");
System.out.println("Stats: " + db2.getStats());`,

        typescript: `class DatabaseConnection {
    private static instance: DatabaseConnection;
    private connectionString: string;
    private isConnected: boolean;
    private queries: string[];
    private createdAt: Date;
    
    private constructor() {
        this.connectionString = 'mongodb://localhost:27017';
        this.isConnected = false;
        this.queries = [];
        this.createdAt = new Date();
    }
    
    public static getInstance(): DatabaseConnection {
        if (!DatabaseConnection.instance) {
            DatabaseConnection.instance = new DatabaseConnection();
        }
        return DatabaseConnection.instance;
    }
    
    public connect(): DatabaseConnection {
        if (!this.isConnected) {
            this.isConnected = true;
            console.log('✅ Connected to database');
        }
        return this;
    }
    
    public query(sql: string): QueryResult {
        if (!this.isConnected) {
            throw new Error('Database not connected');
        }
        this.queries.push(sql);
        console.log(\`🔍 Executing: \${sql}\`);
        return { results: [], count: 0 };
    }
    
    public getStats(): Stats {
        return {
            connected: this.isConnected,
            queries: this.queries.length,
            uptime: Date.now() - this.createdAt.getTime()
        };
    }
}

interface QueryResult {
    results: any[];
    count: number;
}

interface Stats {
    connected: boolean;
    queries: number;
    uptime: number;
}

// Usage
const db1 = DatabaseConnection.getInstance();
const db2 = DatabaseConnection.getInstance();
console.log('Same instance?', db1 === db2); // true

db1.connect().query('SELECT * FROM users');
console.log('Stats:', db2.getStats());`
    },
    realWorldExamples: [
        {
            title: 'App Configuration Manager',
            description: 'Singleton for managing application settings across the entire application',
            code: `// Real Example: App Configuration Manager
class AppConfig {
    constructor() {
        if (AppConfig.instance) {
            return AppConfig.instance;
        }
        
        this.settings = {
            theme: 'light',
            language: 'en',
            apiUrl: 'https://api.example.com',
            debugMode: false
        };
        
        this.loadFromStorage();
        AppConfig.instance = this;
    }
    
    static getInstance() {
        return AppConfig.instance || new AppConfig();
    }
    
    get(key) {
        return this.settings[key];
    }
    
    set(key, value) {
        this.settings[key] = value;
        this.saveToStorage();
        console.log(\`⚙️ Setting \${key} = \${value}\`);
        return this;
    }
    
    loadFromStorage() {
        try {
            const saved = localStorage.getItem('appConfig');
            if (saved) {
                this.settings = { ...this.settings, ...JSON.parse(saved) };
            }
        } catch (e) {
            console.warn('Could not load config');
        }
    }
    
    saveToStorage() {
        try {
            localStorage.setItem('appConfig', JSON.stringify(this.settings));
        } catch (e) {
            console.warn('Could not save config');
        }
    }
}

const config1 = new AppConfig();
const config2 = new AppConfig();

config1.set('theme', 'dark');
console.log('Theme from config2:', config2.get('theme')); // 'dark'`
        },
        {
            title: 'Logger Service',
            description: 'Singleton logger for centralized application logging',
            code: `class Logger {
    constructor() {
        if (Logger.instance) {
            return Logger.instance;
        }
        
        this.logs = [];
        this.levels = ['info', 'warn', 'error'];
        Logger.instance = this;
    }
    
    static getInstance() {
        return Logger.instance || new Logger();
    }
    
    log(level, message) {
        const entry = {
            timestamp: new Date().toISOString(),
            level,
            message,
            id: this.logs.length + 1
        };
        
        this.logs.push(entry);
        console.log(\`[\${entry.timestamp}] \${level.toUpperCase()}: \${message}\`);
        return this;
    }
    
    info(message) { return this.log('info', message); }
    warn(message) { return this.log('warn', message); }
    error(message) { return this.log('error', message); }
    
    getAllLogs() { return [...this.logs]; }
    getLogsByLevel(level) { return this.logs.filter(log => log.level === level); }
}

const logger1 = Logger.getInstance();
const logger2 = Logger.getInstance();
console.log('Same logger?', logger1 === logger2); // true`
        }
    ],
    exercise: {
        title: 'Build a Logger Singleton',
        description: 'Create a singleton logger that manages application logs with different levels.',
        hint: 'Store logs in an array, add timestamps, and ensure only one logger instance exists.',
        requirements: [
            'Ensure only one Logger instance exists',
            'Support log levels: info, warn, error',
            'Add timestamps to log entries',
            'Store logs for retrieval',
            'Provide methods to get logs by level'
        ],
        starterCode: `class Logger {
    // TODO: Implement singleton logger
}

// Test your implementation
const logger1 = new Logger();
const logger2 = new Logger();

logger1.info('App started');
logger1.warn('Memory warning');
logger1.error('Something broke');

console.log('Same instance?', logger1 === logger2);
console.log('All logs:', logger2.getAllLogs());
console.log('Error logs:', logger2.getLogsByLevel('error'));`,
        
        solution: `class Logger {
    constructor() {
        if (Logger.instance) {
            return Logger.instance;
        }
        
        this.logs = [];
        this.levels = ['info', 'warn', 'error'];
        Logger.instance = this;
    }
    
    static getInstance() {
        return Logger.instance || new Logger();
    }
    
    log(level, message) {
        if (!this.levels.includes(level)) {
            throw new Error(\`Invalid log level: \${level}\`);
        }
        
        const entry = {
            timestamp: new Date().toISOString(),
            level,
            message,
            id: this.logs.length + 1
        };
        
        this.logs.push(entry);
        
        const color = level === 'error' ? '❌' : level === 'warn' ? '⚠️' : 'ℹ️';
        console.log(\`\${color} [\${entry.timestamp}] \${level.toUpperCase()}: \${message}\`);
        
        return this;
    }
    
    info(message) {
        return this.log('info', message);
    }
    
    warn(message) {
        return this.log('warn', message);
    }
    
    error(message) {
        return this.log('error', message);
    }
    
    getAllLogs() {
        return [...this.logs];
    }
    
    getLogsByLevel(level) {
        return this.logs.filter(log => log.level === level);
    }
    
    clearLogs() {
        this.logs = [];
        console.log('🧹 All logs cleared');
        return this;
    }
}`
    }
};
