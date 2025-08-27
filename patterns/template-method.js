// Template Method Pattern - Complete Implementation

window.TemplateMethodPattern = {
    name: 'Template Method',
    category: 'behavioral',
    difficulty: 'beginner',
    intent: 'Define the skeleton of an algorithm in the superclass but let subclasses override specific steps of the algorithm without changing its structure.',
    problem: 'When multiple classes need to execute similar algorithms with slight variations, code duplication occurs and the algorithm structure becomes scattered across classes.',
    solution: 'Define a template method in a base class that outlines the algorithm steps. Subclasses implement the specific steps while the overall algorithm structure remains unchanged.',
    useCases: [
        'Data processing pipelines with different sources',
        'Authentication workflows (OAuth, LDAP, local)',
        'Report generation with different formats',
        'Game character AI with different behaviors',
        'HTTP request processing with different responses',
        'Testing frameworks with setup/teardown'
    ],
    code: `// Template Method Pattern - Data Processing Pipeline

// Abstract Template Class
class DataProcessor {
    // Template method - defines the algorithm skeleton
    processData(inputData) {
        console.log('📊 Starting data processing pipeline...');
        console.log(\`Input: \${JSON.stringify(inputData).substring(0, 100)}...\`);
        
        try {
            // Step 1: Validate input
            const validData = this.validateData(inputData);
            if (!validData) {
                throw new Error('Data validation failed');
            }
            
            // Step 2: Transform/clean the data
            const transformedData = this.transformData(validData);
            
            // Step 3: Process the data
            const processedData = this.performProcessing(transformedData);
            
            // Step 4: Format output
            const formattedOutput = this.formatOutput(processedData);
            
            // Step 5: Save or export results
            const result = this.saveResults(formattedOutput);
            
            this.logSuccess(result);
            return result;
            
        } catch (error) {
            this.logError(error);
            throw error;
        }
    }
    
    // Concrete method - same for all subclasses
    logSuccess(result) {
        console.log('✅ Data processing completed successfully');
        console.log(\`Output records: \${result.recordCount}\`);
        console.log(\`Processing time: \${result.processingTime}ms\`);
    }
    
    // Concrete method - same for all subclasses
    logError(error) {
        console.log('❌ Data processing failed:', error.message);
        console.log(\`Timestamp: \${new Date().toISOString()}\`);
    }
    
    // Abstract methods - must be implemented by subclasses
    validateData(data) {
        throw new Error('validateData method must be implemented');
    }
    
    transformData(data) {
        throw new Error('transformData method must be implemented');
    }
    
    performProcessing(data) {
        throw new Error('performProcessing method must be implemented');
    }
    
    formatOutput(data) {
        throw new Error('formatOutput method must be implemented');
    }
    
    saveResults(data) {
        throw new Error('saveResults method must be implemented');
    }
}

// Concrete Implementation - CSV Data Processor
class CSVDataProcessor extends DataProcessor {
    validateData(data) {
        console.log('🔍 Validating CSV data format...');
        
        if (!Array.isArray(data)) {
            throw new Error('CSV data must be an array');
        }
        
        if (data.length === 0) {
            throw new Error('CSV data is empty');
        }
        
        // Check if all rows have the same number of columns
        const expectedColumns = data[0].length;
        const invalidRows = data.filter(row => row.length !== expectedColumns);
        
        if (invalidRows.length > 0) {
            throw new Error(\`CSV format error: \${invalidRows.length} rows have incorrect column count\`);
        }
        
        console.log(\`✅ CSV validation passed: \${data.length} rows, \${expectedColumns} columns\`);
        return data;
    }
    
    transformData(data) {
        console.log('🔄 Transforming CSV data...');
        
        // Convert to objects with headers from first row
        const headers = data[0];
        const records = data.slice(1).map(row => {
            const record = {};
            headers.forEach((header, index) => {
                record[header.toLowerCase().replace(/\\s+/g, '_')] = row[index];
            });
            return record;
        });
        
        console.log(\`📋 Converted to \${records.length} record objects\`);
        return records;
    }
    
    performProcessing(data) {
        console.log('⚙️ Processing CSV records...');
        
        const startTime = Date.now();
        
        // Example processing: calculate statistics and clean data
        const processed = data.map(record => {
            // Convert numeric fields
            Object.keys(record).forEach(key => {
                const value = record[key];
                if (!isNaN(value) && value !== '') {
                    record[key] = parseFloat(value);
                }
                // Clean string fields
                if (typeof record[key] === 'string') {
                    record[key] = record[key].trim();
                }
            });
            
            // Add processing metadata
            record._processed_at = new Date().toISOString();
            record._record_id = Math.random().toString(36).substr(2, 9);
            
            return record;
        });
        
        const processingTime = Date.now() - startTime;
        console.log(\`⚡ Processing completed in \${processingTime}ms\`);
        
        return { records: processed, processingTime };
    }
    
    formatOutput(data) {
        console.log('📄 Formatting CSV output...');
        
        return {
            format: 'CSV',
            recordCount: data.records.length,
            processingTime: data.processingTime,
            headers: Object.keys(data.records[0] || {}),
            sampleRecord: data.records[0] || null,
            statistics: this.calculateStatistics(data.records)
        };
    }
    
    saveResults(data) {
        console.log('💾 Saving CSV processing results...');
        
        // Simulate saving to CSV file
        const filename = \`processed_data_\${Date.now()}.csv\`;
        console.log(\`📁 Results saved to: \${filename}\`);
        
        return {
            ...data,
            savedTo: filename,
            savedAt: new Date().toISOString()
        };
    }
    
    calculateStatistics(records) {
        if (records.length === 0) return {};
        
        const numericFields = {};
        
        // Find numeric fields and calculate stats
        Object.keys(records[0]).forEach(field => {
            const values = records.map(r => r[field]).filter(v => typeof v === 'number');
            if (values.length > 0) {
                numericFields[field] = {
                    count: values.length,
                    min: Math.min(...values),
                    max: Math.max(...values),
                    avg: values.reduce((a, b) => a + b, 0) / values.length
                };
            }
        });
        
        return numericFields;
    }
}

// Concrete Implementation - JSON Data Processor
class JSONDataProcessor extends DataProcessor {
    validateData(data) {
        console.log('🔍 Validating JSON data structure...');
        
        if (!data || typeof data !== 'object') {
            throw new Error('JSON data must be an object or array');
        }
        
        if (Array.isArray(data) && data.length === 0) {
            throw new Error('JSON array is empty');
        }
        
        console.log(\`✅ JSON validation passed: \${Array.isArray(data) ? \`\${data.length} items\` : 'single object'}\`);
        return data;
    }
    
    transformData(data) {
        console.log('🔄 Transforming JSON data...');
        
        // Normalize to array format
        const records = Array.isArray(data) ? data : [data];
        
        // Flatten nested objects
        const flattened = records.map(record => {
            return this.flattenObject(record);
        });
        
        console.log(\`📋 Normalized to \${flattened.length} flattened records\`);
        return flattened;
    }
    
    flattenObject(obj, prefix = '') {
        const flattened = {};
        
        Object.keys(obj).forEach(key => {
            const value = obj[key];
            const newKey = prefix ? \`\${prefix}.\${key}\` : key;
            
            if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
                Object.assign(flattened, this.flattenObject(value, newKey));
            } else {
                flattened[newKey] = value;
            }
        });
        
        return flattened;
    }
    
    performProcessing(data) {
        console.log('⚙️ Processing JSON records...');
        
        const startTime = Date.now();
        
        // Example processing: type conversion and validation
        const processed = data.map(record => {
            const processedRecord = { ...record };
            
            // Convert date strings to Date objects
            Object.keys(processedRecord).forEach(key => {
                const value = processedRecord[key];
                if (typeof value === 'string' && /\\d{4}-\\d{2}-\\d{2}/.test(value)) {
                    processedRecord[key] = new Date(value);
                }
            });
            
            // Add metadata
            processedRecord._processed_at = new Date();
            processedRecord._record_hash = this.generateHash(record);
            
            return processedRecord;
        });
        
        const processingTime = Date.now() - startTime;
        console.log(\`⚡ Processing completed in \${processingTime}ms\`);
        
        return { records: processed, processingTime };
    }
    
    generateHash(obj) {
        const str = JSON.stringify(obj, Object.keys(obj).sort());
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convert to 32-bit integer
        }
        return hash.toString(36);
    }
    
    formatOutput(data) {
        console.log('📄 Formatting JSON output...');
        
        return {
            format: 'JSON',
            recordCount: data.records.length,
            processingTime: data.processingTime,
            schema: this.generateSchema(data.records),
            sampleRecord: data.records[0] || null
        };
    }
    
    generateSchema(records) {
        if (records.length === 0) return {};
        
        const schema = {};
        const sampleRecord = records[0];
        
        Object.keys(sampleRecord).forEach(key => {
            const value = sampleRecord[key];
            schema[key] = {
                type: typeof value,
                nullable: records.some(r => r[key] === null || r[key] === undefined),
                example: value
            };
        });
        
        return schema;
    }
    
    saveResults(data) {
        console.log('💾 Saving JSON processing results...');
        
        // Simulate saving to JSON file
        const filename = \`processed_data_\${Date.now()}.json\`;
        console.log(\`📁 Results saved to: \${filename}\`);
        
        return {
            ...data,
            savedTo: filename,
            savedAt: new Date().toISOString()
        };
    }
}

// Concrete Implementation - XML Data Processor
class XMLDataProcessor extends DataProcessor {
    validateData(data) {
        console.log('🔍 Validating XML data structure...');
        
        if (typeof data !== 'string') {
            throw new Error('XML data must be a string');
        }
        
        if (!data.trim().startsWith('<')) {
            throw new Error('Invalid XML format - must start with <');
        }
        
        // Basic XML validation
        const openTags = (data.match(/<[^/][^>]*>/g) || []).length;
        const closeTags = (data.match(/<\\/[^>]*>/g) || []).length;
        const selfClosing = (data.match(/<[^>]*\\/>/g) || []).length;
        
        if (openTags !== closeTags + selfClosing) {
            throw new Error('XML validation failed: mismatched tags');
        }
        
        console.log(\`✅ XML validation passed: \${openTags} open tags, \${closeTags} close tags\`);
        return data;
    }
    
    transformData(data) {
        console.log('🔄 Transforming XML data...');
        
        // Simple XML to object conversion (basic implementation)
        const records = this.parseXMLToObjects(data);
        
        console.log(\`📋 Converted to \${records.length} object records\`);
        return records;
    }
    
    parseXMLToObjects(xmlString) {
        // This is a simplified parser - in real implementation, use a proper XML parser
        const records = [];
        const itemRegex = /<item[^>]*>(.*?)<\\/item>/gs;
        let match;
        
        while ((match = itemRegex.exec(xmlString)) !== null) {
            const itemContent = match[1];
            const record = {};
            
            // Extract tag content
            const tagRegex = /<([^>]+)>([^<]*)<\\/\\1>/g;
            let tagMatch;
            
            while ((tagMatch = tagRegex.exec(itemContent)) !== null) {
                const tagName = tagMatch[1];
                const tagValue = tagMatch[2];
                record[tagName] = tagValue;
            }
            
            records.push(record);
        }
        
        return records;
    }
    
    performProcessing(data) {
        console.log('⚙️ Processing XML records...');
        
        const startTime = Date.now();
        
        const processed = data.map(record => {
            const processedRecord = { ...record };
            
            // XML-specific processing: decode entities, trim whitespace
            Object.keys(processedRecord).forEach(key => {
                if (typeof processedRecord[key] === 'string') {
                    processedRecord[key] = processedRecord[key]
                        .replace(/&lt;/g, '<')
                        .replace(/&gt;/g, '>')
                        .replace(/&amp;/g, '&')
                        .replace(/&quot;/g, '"')
                        .replace(/&apos;/g, "'")
                        .trim();
                }
            });
            
            processedRecord._xml_processed = true;
            processedRecord._processed_timestamp = Date.now();
            
            return processedRecord;
        });
        
        const processingTime = Date.now() - startTime;
        console.log(\`⚡ Processing completed in \${processingTime}ms\`);
        
        return { records: processed, processingTime };
    }
    
    formatOutput(data) {
        console.log('📄 Formatting XML output...');
        
        return {
            format: 'XML',
            recordCount: data.records.length,
            processingTime: data.processingTime,
            elements: this.getUniqueElements(data.records),
            sampleRecord: data.records[0] || null
        };
    }
    
    getUniqueElements(records) {
        const elements = new Set();
        records.forEach(record => {
            Object.keys(record).forEach(key => elements.add(key));
        });
        return Array.from(elements);
    }
    
    saveResults(data) {
        console.log('💾 Saving XML processing results...');
        
        // Simulate saving to XML file
        const filename = \`processed_data_\${Date.now()}.xml\`;
        console.log(\`📁 Results saved to: \${filename}\`);
        
        return {
            ...data,
            savedTo: filename,
            savedAt: new Date().toISOString()
        };
    }
}

// Usage Example
console.log('=== Template Method Pattern Demo ===');

// Sample data for different formats
const csvData = [
    ['Name', 'Age', 'City', 'Salary'],
    ['John Doe', '30', 'New York', '75000'],
    ['Jane Smith', '25', 'San Francisco', '80000'],
    ['Bob Johnson', '35', 'Chicago', '70000']
];

const jsonData = [
    { name: 'Alice Brown', age: 28, city: 'Boston', salary: 85000, hire_date: '2023-01-15' },
    { name: 'Charlie Davis', age: 32, city: 'Seattle', salary: 90000, hire_date: '2022-06-20' },
    { name: 'Diana Wilson', age: 29, city: 'Austin', salary: 82000, hire_date: '2023-03-10' }
];

const xmlData = \`<?xml version="1.0" encoding="UTF-8"?>
<employees>
    <item>
        <name>Mike Taylor</name>
        <age>31</age>
        <city>Denver</city>
        <salary>77000</salary>
    </item>
    <item>
        <name>Sarah Miller</name>
        <age>27</age>
        <city>Portland</city>
        <salary>79000</city>
    </item>
</employees>\`;

console.log('\\n📊 Processing CSV Data:');
const csvProcessor = new CSVDataProcessor();
const csvResult = csvProcessor.processData(csvData);

console.log('\\n📊 Processing JSON Data:');
const jsonProcessor = new JSONDataProcessor();
const jsonResult = jsonProcessor.processData(jsonData);

console.log('\\n📊 Processing XML Data:');
const xmlProcessor = new XMLDataProcessor();
const xmlResult = xmlProcessor.processData(xmlData);

console.log('\\n📈 Processing Results Summary:');
console.log(\`CSV: \${csvResult.recordCount} records processed\`);
console.log(\`JSON: \${jsonResult.recordCount} records processed\`);  
console.log(\`XML: \${xmlResult.recordCount} records processed\`);`,
    
    example: `// Real Example: Authentication Workflow Template
class AuthenticationHandler {
    // Template method defining the authentication workflow
    authenticate(credentials) {
        console.log('🔐 Starting authentication process...');
        
        try {
            // Step 1: Validate credentials format
            this.validateCredentials(credentials);
            
            // Step 2: Pre-authentication hook
            this.preAuthentication(credentials);
            
            // Step 3: Perform authentication
            const user = this.performAuthentication(credentials);
            
            // Step 4: Post-authentication processing
            const authResult = this.postAuthentication(user);
            
            // Step 5: Generate session/token
            const session = this.generateSession(authResult);
            
            this.logSuccess(authResult, session);
            return { success: true, user: authResult, session };
            
        } catch (error) {
            this.logFailure(error, credentials);
            return { success: false, error: error.message };
        }
    }
    
    // Common validation - same for all subclasses
    validateCredentials(credentials) {
        if (!credentials || typeof credentials !== 'object') {
            throw new Error('Invalid credentials format');
        }
        
        if (!credentials.identifier || !credentials.secret) {
            throw new Error('Missing identifier or secret');
        }
    }
    
    // Concrete methods
    logSuccess(user, session) {
        console.log(\`✅ Authentication successful for user: \${user.username}\`);
        console.log(\`Session ID: \${session.sessionId}\`);
    }
    
    logFailure(error, credentials) {
        console.log(\`❌ Authentication failed: \${error.message}\`);
        console.log(\`Identifier: \${credentials.identifier || 'unknown'}\`);
    }
    
    // Abstract methods - implemented by subclasses
    preAuthentication(credentials) {
        // Optional hook - default implementation does nothing
    }
    
    performAuthentication(credentials) {
        throw new Error('performAuthentication must be implemented');
    }
    
    postAuthentication(user) {
        throw new Error('postAuthentication must be implemented');
    }
    
    generateSession(user) {
        throw new Error('generateSession must be implemented');
    }
}

// Local Database Authentication
class LocalAuthHandler extends AuthenticationHandler {
    constructor() {
        super();
        // Mock user database
        this.users = [
            { id: 1, username: 'admin', passwordHash: 'hash123', role: 'admin', email: 'admin@example.com' },
            { id: 2, username: 'user1', passwordHash: 'hash456', role: 'user', email: 'user1@example.com' }
        ];
    }
    
    performAuthentication(credentials) {
        console.log('🔍 Performing local database authentication...');
        
        const user = this.users.find(u => u.username === credentials.identifier);
        if (!user) {
            throw new Error('User not found');
        }
        
        // Simple password verification (in real app, use proper hashing)
        const expectedHash = this.hashPassword(credentials.secret);
        if (user.passwordHash !== expectedHash) {
            throw new Error('Invalid password');
        }
        
        console.log(\`👤 Local user authenticated: \${user.username}\`);
        return user;
    }
    
    postAuthentication(user) {
        // Update last login
        const enhancedUser = {
            ...user,
            lastLogin: new Date(),
            authMethod: 'local'
        };
        
        console.log(\`📝 Updated last login for \${user.username}\`);
        return enhancedUser;
    }
    
    generateSession(user) {
        const sessionId = \`local_\${Date.now()}_\${Math.random().toString(36).substr(2, 9)}\`;
        
        return {
            sessionId,
            userId: user.id,
            role: user.role,
            expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
            authMethod: 'local'
        };
    }
    
    hashPassword(password) {
        // Simplified hash function - use proper hashing in production
        return \`hash\${password.split('').reverse().join('')}\`;
    }
}

// OAuth Authentication
class OAuthHandler extends AuthenticationHandler {
    constructor(provider = 'google') {
        super();
        this.provider = provider;
        this.clientId = \`client_\${provider}_123\`;
        this.clientSecret = \`secret_\${provider}_456\`;
    }
    
    preAuthentication(credentials) {
        console.log(\`🌐 Preparing OAuth authentication with \${this.provider}\`);
        
        // Validate OAuth-specific fields
        if (!credentials.authorizationCode) {
            throw new Error('Authorization code required for OAuth');
        }
    }
    
    performAuthentication(credentials) {
        console.log(\`🔐 Performing OAuth authentication with \${this.provider}...\`);
        
        // Simulate OAuth token exchange
        const accessToken = this.exchangeCodeForToken(credentials.authorizationCode);
        
        // Get user info from OAuth provider
        const userInfo = this.getUserInfo(accessToken);
        
        console.log(\`👤 OAuth user authenticated: \${userInfo.email}\`);
        return userInfo;
    }
    
    exchangeCodeForToken(authCode) {
        // Simulate API call to OAuth provider
        console.log(\`📡 Exchanging authorization code for access token...\`);
        return \`oauth_token_\${Date.now()}\`;
    }
    
    getUserInfo(accessToken) {
        // Simulate API call to get user info
        console.log(\`📡 Fetching user info from \${this.provider}...\`);
        
        return {
            id: \`oauth_\${Date.now()}\`,
            username: \`user_\${this.provider}\`,
            email: \`user@\${this.provider}.com\`,
            name: 'OAuth User',
            provider: this.provider,
            accessToken
        };
    }
    
    postAuthentication(user) {
        // Check if user exists locally, create if not
        const localUser = {
            ...user,
            role: 'user',
            createdAt: new Date(),
            authMethod: 'oauth',
            provider: this.provider
        };
        
        console.log(\`📝 Created/updated local profile for OAuth user\`);
        return localUser;
    }
    
    generateSession(user) {
        const sessionId = \`oauth_\${this.provider}_\${Date.now()}_\${Math.random().toString(36).substr(2, 9)}\`;
        
        return {
            sessionId,
            userId: user.id,
            provider: this.provider,
            role: user.role,
            expiresAt: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours
            authMethod: 'oauth',
            accessToken: user.accessToken
        };
    }
}

// LDAP Authentication
class LDAPHandler extends AuthenticationHandler {
    constructor(server = 'ldap.company.com') {
        super();
        this.server = server;
        this.baseDN = 'dc=company,dc=com';
    }
    
    preAuthentication(credentials) {
        console.log(\`🏢 Preparing LDAP authentication with \${this.server}\`);
        
        // Convert username to distinguished name
        credentials.dn = \`uid=\${credentials.identifier},ou=users,\${this.baseDN}\`;
    }
    
    performAuthentication(credentials) {
        console.log(\`🔐 Performing LDAP authentication...\`);
        
        // Simulate LDAP bind operation
        const bindResult = this.performLDAPBind(credentials.dn, credentials.secret);
        
        if (!bindResult.success) {
            throw new Error('LDAP authentication failed');
        }
        
        // Get user attributes
        const userAttributes = this.getLDAPUserAttributes(credentials.dn);
        
        console.log(\`👤 LDAP user authenticated: \${userAttributes.mail}\`);
        return userAttributes;
    }
    
    performLDAPBind(dn, password) {
        // Simulate LDAP bind
        console.log(\`📡 Binding to LDAP server with DN: \${dn}\`);
        
        // Simulate successful bind (in real implementation, connect to LDAP server)
        return { success: true, dn };
    }
    
    getLDAPUserAttributes(dn) {
        // Simulate LDAP search for user attributes
        console.log(\`📡 Retrieving user attributes from LDAP...\`);
        
        return {
            id: \`ldap_\${Date.now()}\`,
            username: dn.split(',')[0].replace('uid=', ''),
            dn,
            mail: 'user@company.com',
            cn: 'LDAP User',
            department: 'IT',
            employeeNumber: '12345'
        };
    }
    
    postAuthentication(user) {
        const enhancedUser = {
            ...user,
            role: this.mapLDAPRole(user.department),
            lastLogin: new Date(),
            authMethod: 'ldap'
        };
        
        console.log(\`📝 Mapped LDAP user to role: \${enhancedUser.role}\`);
        return enhancedUser;
    }
    
    mapLDAPRole(department) {
        const roleMapping = {
            'IT': 'admin',
            'HR': 'hr',
            'Finance': 'finance'
        };
        
        return roleMapping[department] || 'user';
    }
    
    generateSession(user) {
        const sessionId = \`ldap_\${Date.now()}_\${Math.random().toString(36).substr(2, 9)}\`;
        
        return {
            sessionId,
            userId: user.id,
            username: user.username,
            role: user.role,
            department: user.department,
            expiresAt: new Date(Date.now() + 8 * 60 * 60 * 1000), // 8 hours
            authMethod: 'ldap'
        };
    }
}

// Usage Examples
console.log('\\n=== Authentication Template Method Example ===');

// Test Local Authentication
console.log('\\n👤 Testing Local Authentication:');
const localAuth = new LocalAuthHandler();
const localResult = localAuth.authenticate({
    identifier: 'admin',
    secret: '321hsah' // Reversed to match hash function
});
console.log('Local auth result:', localResult.success ? 'Success' : 'Failed');

// Test OAuth Authentication
console.log('\\n🌐 Testing OAuth Authentication:');
const oauthAuth = new OAuthHandler('google');
const oauthResult = oauthAuth.authenticate({
    identifier: 'user@google.com',
    secret: 'oauth_secret',
    authorizationCode: 'auth_code_123'
});
console.log('OAuth auth result:', oauthResult.success ? 'Success' : 'Failed');

// Test LDAP Authentication
console.log('\\n🏢 Testing LDAP Authentication:');
const ldapAuth = new LDAPHandler();
const ldapResult = ldapAuth.authenticate({
    identifier: 'jdoe',
    secret: 'ldap_password'
});
console.log('LDAP auth result:', ldapResult.success ? 'Success' : 'Failed');`,
    
    exercise: {
        title: 'Build a Report Generation Template',
        description: 'Create a template method for generating different types of reports (PDF, HTML, Excel) with common processing steps.',
        hint: 'Think about the common steps in report generation: data gathering, processing, formatting, and output. Each format will implement these steps differently.',
        requirements: [
            'Create ReportGenerator base class with template method',
            'Implement common steps: gatherData, processData, formatOutput, saveReport',
            'Create PDFReportGenerator, HTMLReportGenerator, ExcelReportGenerator',
            'Each generator should handle its format-specific requirements',
            'Include report metadata and statistics',
            'Support different data sources and filters'
        ],
        starterCode: `// TODO: Implement Template Method pattern for report generation

class ReportGenerator {
    // Base class with template method
    generateReport(config) {
        // Template method defining the algorithm
    }
    
    // Abstract methods to be implemented by subclasses
    gatherData(config) {
        // Collect data from sources
    }
    
    processData(rawData) {
        // Process and analyze data
    }
    
    formatOutput(processedData) {
        // Format for specific output type
    }
    
    saveReport(formattedData) {
        // Save the report
    }
}

class PDFReportGenerator extends ReportGenerator {
    // PDF-specific implementation
}

class HTMLReportGenerator extends ReportGenerator {
    // HTML-specific implementation
}

class ExcelReportGenerator extends ReportGenerator {
    // Excel-specific implementation
}

// Test your implementation:
const pdfGenerator = new PDFReportGenerator();
const htmlGenerator = new HTMLReportGenerator();
const excelGenerator = new ExcelReportGenerator();

const config = {
    title: 'Sales Report',
    dateRange: { start: '2024-01-01', end: '2024-12-31' },
    dataSource: 'sales_database'
};

pdfGenerator.generateReport(config);
htmlGenerator.generateReport(config);
excelGenerator.generateReport(config);`,
        
        solution: `class ReportGenerator {
    // Template method defining the report generation algorithm
    generateReport(config) {
        console.log(\`📊 Generating \${config.title} report...\`);
        console.log(\`Report type: \${this.getReportType()}\`);
        
        const startTime = Date.now();
        
        try {
            // Step 1: Validate configuration
            this.validateConfig(config);
            
            // Step 2: Gather raw data
            const rawData = this.gatherData(config);
            
            // Step 3: Process and analyze data
            const processedData = this.processData(rawData, config);
            
            // Step 4: Format for output
            const formattedOutput = this.formatOutput(processedData, config);
            
            // Step 5: Save the report
            const savedReport = this.saveReport(formattedOutput, config);
            
            // Step 6: Generate summary
            const summary = this.generateSummary(savedReport, startTime);
            
            console.log(\`✅ \${config.title} report generated successfully\`);
            return summary;
            
        } catch (error) {
            console.log(\`❌ Report generation failed: \${error.message}\`);
            throw error;
        }
    }
    
    // Common validation method
    validateConfig(config) {
        if (!config.title) {
            throw new Error('Report title is required');
        }
        
        if (!config.dataSource) {
            throw new Error('Data source is required');
        }
        
        console.log(\`✓ Configuration validated for \${config.title}\`);
    }
    
    // Common summary generation
    generateSummary(report, startTime) {
        const duration = Date.now() - startTime;
        
        return {
            reportType: this.getReportType(),
            title: report.title,
            recordCount: report.recordCount,
            fileSize: report.fileSize,
            filePath: report.filePath,
            generationTime: duration,
            generatedAt: new Date().toISOString()
        };
    }
    
    // Abstract methods to be implemented by subclasses
    getReportType() {
        throw new Error('getReportType must be implemented');
    }
    
    gatherData(config) {
        throw new Error('gatherData must be implemented');
    }
    
    processData(rawData, config) {
        throw new Error('processData must be implemented');
    }
    
    formatOutput(processedData, config) {
        throw new Error('formatOutput must be implemented');
    }
    
    saveReport(formattedData, config) {
        throw new Error('saveReport must be implemented');
    }
}

class PDFReportGenerator extends ReportGenerator {
    getReportType() {
        return 'PDF';
    }
    
    gatherData(config) {
        console.log('📥 Gathering data for PDF report...');
        
        // Simulate database query
        const mockData = this.generateMockData(config);
        
        console.log(\`📊 Retrieved \${mockData.length} records from \${config.dataSource}\`);
        return mockData;
    }
    
    generateMockData(config) {
        const records = [];
        const recordCount = 50 + Math.floor(Math.random() * 100);
        
        for (let i = 0; i < recordCount; i++) {
            records.push({
                id: i + 1,
                date: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
                amount: Math.floor(Math.random() * 10000) + 100,
                category: ['Electronics', 'Clothing', 'Books', 'Home'][Math.floor(Math.random() * 4)],
                region: ['North', 'South', 'East', 'West'][Math.floor(Math.random() * 4)]
            });
        }
        
        return records;
    }
    
    processData(rawData, config) {
        console.log('⚙️ Processing data for PDF layout...');
        
        // PDF-specific processing: group by categories, calculate totals
        const processed = {
            totalRecords: rawData.length,
            totalAmount: rawData.reduce((sum, record) => sum + record.amount, 0),
            categoryTotals: {},
            regionTotals: {},
            monthlyTrends: {},
            topPerformers: []
        };
        
        // Calculate category totals
        rawData.forEach(record => {
            processed.categoryTotals[record.category] = 
                (processed.categoryTotals[record.category] || 0) + record.amount;
            
            processed.regionTotals[record.region] = 
                (processed.regionTotals[record.region] || 0) + record.amount;
                
            const monthKey = \`\${record.date.getFullYear()}-\${record.date.getMonth() + 1}\`;
            processed.monthlyTrends[monthKey] = 
                (processed.monthlyTrends[monthKey] || 0) + record.amount;
        });
        
        // Find top performers
        processed.topPerformers = rawData
            .sort((a, b) => b.amount - a.amount)
            .slice(0, 10);
        
        console.log(\`📈 Processed \${processed.totalRecords} records, total: $\${processed.totalAmount.toLocaleString()}\`);
        return processed;
    }
    
    formatOutput(processedData, config) {
        console.log('🎨 Formatting PDF output with charts and tables...');
        
        // PDF-specific formatting
        const pdfContent = {
            header: {
                title: config.title,
                subtitle: \`Generated on \${new Date().toLocaleDateString()}\`,
                logo: 'company-logo.png'
            },
            sections: [
                {
                    type: 'summary',
                    title: 'Executive Summary',
                    content: {
                        totalRecords: processedData.totalRecords,
                        totalAmount: processedData.totalAmount,
                        averageAmount: processedData.totalAmount / processedData.totalRecords
                    }
                },
                {
                    type: 'chart',
                    title: 'Sales by Category',
                    chartType: 'pie',
                    data: processedData.categoryTotals
                },
                {
                    type: 'chart',
                    title: 'Regional Performance',
                    chartType: 'bar',
                    data: processedData.regionTotals
                },
                {
                    type: 'table',
                    title: 'Top 10 Performers',
                    headers: ['ID', 'Date', 'Amount', 'Category', 'Region'],
                    rows: processedData.topPerformers.map(p => [
                        p.id, p.date.toLocaleDateString(), 
                        \`$\${p.amount.toLocaleString()}\`, p.category, p.region
                    ])
                }
            ],
            footer: {
                pageNumbers: true,
                timestamp: new Date().toISOString()
            }
        };
        
        console.log(\`📄 Formatted PDF with \${pdfContent.sections.length} sections\`);
        return pdfContent;
    }
    
    saveReport(formattedData, config) {
        console.log('💾 Saving PDF report...');
        
        // Simulate PDF generation and saving
        const fileName = \`\${config.title.replace(/\\s+/g, '_')}_\${Date.now()}.pdf\`;
        const filePath = \`/reports/pdf/\${fileName}\`;
        const fileSize = Math.floor(Math.random() * 5000) + 1000; // KB
        
        console.log(\`📁 PDF saved to: \${filePath} (\${fileSize}KB)\`);
        
        return {
            title: config.title,
            filePath,
            fileName,
            fileSize: \`\${fileSize}KB\`,
            recordCount: formattedData.sections.find(s => s.type === 'summary').content.totalRecords,
            format: 'PDF'
        };
    }
}

class HTMLReportGenerator extends ReportGenerator {
    getReportType() {
        return 'HTML';
    }
    
    gatherData(config) {
        console.log('📥 Gathering data for HTML report...');
        
        // Simulate API calls for web report
        const mockData = this.generateMockData(config);
        
        console.log(\`🌐 Retrieved \${mockData.length} records via API\`);
        return mockData;
    }
    
    generateMockData(config) {
        const records = [];
        const recordCount = 30 + Math.floor(Math.random() * 50);
        
        for (let i = 0; i < recordCount; i++) {
            records.push({
                id: i + 1,
                timestamp: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
                value: Math.floor(Math.random() * 1000) + 50,
                status: ['Active', 'Pending', 'Completed', 'Failed'][Math.floor(Math.random() * 4)],
                priority: ['High', 'Medium', 'Low'][Math.floor(Math.random() * 3)]
            });
        }
        
        return records;
    }
    
    processData(rawData, config) {
        console.log('⚙️ Processing data for web display...');
        
        // HTML-specific processing: prepare for interactive elements
        const processed = {
            totalRecords: rawData.length,
            statusCounts: {},
            priorityCounts: {},
            recentActivity: [],
            trends: {},
            interactiveData: []
        };
        
        rawData.forEach(record => {
            // Count statuses
            processed.statusCounts[record.status] = 
                (processed.statusCounts[record.status] || 0) + 1;
                
            // Count priorities  
            processed.priorityCounts[record.priority] = 
                (processed.priorityCounts[record.priority] || 0) + 1;
        });
        
        // Recent activity (last 7 days)
        const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
        processed.recentActivity = rawData
            .filter(record => record.timestamp.getTime() > weekAgo)
            .sort((a, b) => b.timestamp - a.timestamp);
        
        // Prepare interactive chart data
        processed.interactiveData = rawData.map(record => ({
            x: record.timestamp.getTime(),
            y: record.value,
            status: record.status,
            priority: record.priority
        }));
        
        console.log(\`🎯 Processed for web: \${processed.totalRecords} records, \${processed.recentActivity.length} recent\`);
        return processed;
    }
    
    formatOutput(processedData, config) {
        console.log('🎨 Formatting HTML with interactive elements...');
        
        const htmlContent = {
            html: \`<!DOCTYPE html>
<html>
<head>
    <title>\${config.title}</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .header { background: #f4f4f4; padding: 20px; border-radius: 5px; }
        .section { margin: 20px 0; padding: 15px; border: 1px solid #ddd; }
        .chart { height: 300px; margin: 10px 0; }
        .table { width: 100%; border-collapse: collapse; }
        .table th, .table td { padding: 8px; border: 1px solid #ddd; }
        .status-active { color: green; }
        .status-failed { color: red; }
        .priority-high { background: #ffebee; }
    </style>
</head>
<body>
    <div class="header">
        <h1>\${config.title}</h1>
        <p>Generated: \${new Date().toLocaleString()}</p>
        <p>Total Records: \${processedData.totalRecords}</p>
    </div>
    
    <div class="section">
        <h2>Status Distribution</h2>
        <div class="chart" id="statusChart">[Interactive Chart Placeholder]</div>
    </div>
    
    <div class="section">
        <h2>Recent Activity</h2>
        <table class="table">
            <thead>
                <tr><th>ID</th><th>Timestamp</th><th>Value</th><th>Status</th><th>Priority</th></tr>
            </thead>
            <tbody>
                \${processedData.recentActivity.slice(0, 10).map(item => 
                    \`<tr>
                        <td>\${item.id}</td>
                        <td>\${item.timestamp.toLocaleString()}</td>
                        <td>\${item.value}</td>
                        <td class="status-\${item.status.toLowerCase()}">\${item.status}</td>
                        <td class="priority-\${item.priority.toLowerCase()}">\${item.priority}</td>
                    </tr>\`
                ).join('')}
            </tbody>
        </table>
    </div>
</body>
</html>\`,
            interactiveElements: {
                charts: ['statusChart'],
                tables: ['recentActivity'],
                filters: ['status', 'priority']
            },
            data: processedData.interactiveData
        };
        
        console.log(\`🌐 Formatted HTML with \${htmlContent.interactiveElements.charts.length} interactive charts\`);
        return htmlContent;
    }
    
    saveReport(formattedData, config) {
        console.log('💾 Saving HTML report...');
        
        const fileName = \`\${config.title.replace(/\\s+/g, '_')}_\${Date.now()}.html\`;
        const filePath = \`/reports/html/\${fileName}\`;
        const fileSize = Math.floor(formattedData.html.length / 1024); // KB
        
        console.log(\`📁 HTML saved to: \${filePath} (\${fileSize}KB)\`);
        console.log('🔗 Report includes interactive charts and real-time updates');
        
        return {
            title: config.title,
            filePath,
            fileName,
            fileSize: \`\${fileSize}KB\`,
            recordCount: formattedData.data.length,
            format: 'HTML',
            interactive: true
        };
    }
}

class ExcelReportGenerator extends ReportGenerator {
    getReportType() {
        return 'Excel';
    }
    
    gatherData(config) {
        console.log('📥 Gathering data for Excel report...');
        
        const mockData = this.generateMockData(config);
        
        console.log(\`📊 Retrieved \${mockData.length} records for spreadsheet analysis\`);
        return mockData;
    }
    
    generateMockData(config) {
        const records = [];
        const recordCount = 100 + Math.floor(Math.random() * 200);
        
        for (let i = 0; i < recordCount; i++) {
            records.push({
                id: i + 1,
                date: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
                revenue: Math.floor(Math.random() * 50000) + 1000,
                expenses: Math.floor(Math.random() * 30000) + 500,
                department: ['Sales', 'Marketing', 'Operations', 'IT'][Math.floor(Math.random() * 4)],
                manager: ['Alice', 'Bob', 'Charlie', 'Diana'][Math.floor(Math.random() * 4)]
            });
        }
        
        return records;
    }
    
    processData(rawData, config) {
        console.log('⚙️ Processing data for Excel analysis...');
        
        // Excel-specific processing: prepare for formulas and pivot tables
        const processed = {
            rawRecords: rawData,
            summaryData: {},
            pivotData: {},
            formulas: {},
            charts: []
        };
        
        // Calculate summaries
        processed.summaryData = {
            totalRevenue: rawData.reduce((sum, r) => sum + r.revenue, 0),
            totalExpenses: rawData.reduce((sum, r) => sum + r.expenses, 0),
            netProfit: 0, // Will be calculated by formula
            recordCount: rawData.length
        };
        
        processed.summaryData.netProfit = processed.summaryData.totalRevenue - processed.summaryData.totalExpenses;
        
        // Department analysis for pivot table
        const deptAnalysis = {};
        rawData.forEach(record => {
            if (!deptAnalysis[record.department]) {
                deptAnalysis[record.department] = {
                    revenue: 0,
                    expenses: 0,
                    count: 0
                };
            }
            
            deptAnalysis[record.department].revenue += record.revenue;
            deptAnalysis[record.department].expenses += record.expenses;
            deptAnalysis[record.department].count += 1;
        });
        
        processed.pivotData = deptAnalysis;
        
        // Excel formulas
        processed.formulas = {
            totalRevenue: 'SUM(C2:C' + (rawData.length + 1) + ')',
            totalExpenses: 'SUM(D2:D' + (rawData.length + 1) + ')',
            netProfit: '=B2-B3',
            averageRevenue: 'AVERAGE(C2:C' + (rawData.length + 1) + ')'
        };
        
        console.log(\`📈 Processed \${processed.rawRecords.length} records for Excel analysis\`);
        return processed;
    }
    
    formatOutput(processedData, config) {
        console.log('🎨 Formatting Excel workbook with multiple sheets...');
        
        const excelWorkbook = {
            sheets: {
                'Data': {
                    headers: ['ID', 'Date', 'Revenue', 'Expenses', 'Department', 'Manager'],
                    rows: processedData.rawRecords.map(record => [
                        record.id,
                        record.date.toLocaleDateString(),
                        record.revenue,
                        record.expenses,
                        record.department,
                        record.manager
                    ]),
                    formatting: {
                        headerStyle: { bold: true, backgroundColor: '#4472C4', fontColor: 'white' },
                        currencyColumns: ['C', 'D'],
                        dateColumns: ['B']
                    }
                },
                'Summary': {
                    data: [
                        ['Metric', 'Value', 'Formula'],
                        ['Total Revenue', processedData.summaryData.totalRevenue, processedData.formulas.totalRevenue],
                        ['Total Expenses', processedData.summaryData.totalExpenses, processedData.formulas.totalExpenses],
                        ['Net Profit', processedData.summaryData.netProfit, processedData.formulas.netProfit],
                        ['Average Revenue', processedData.summaryData.totalRevenue / processedData.summaryData.recordCount, processedData.formulas.averageRevenue]
                    ],
                    charts: [
                        {
                            type: 'column',
                            title: 'Revenue vs Expenses',
                            dataRange: 'B2:B3',
                            position: 'E2'
                        }
                    ]
                },
                'Pivot Analysis': {
                    pivotTable: {
                        source: 'Data!A1:F' + (processedData.rawRecords.length + 1),
                        rows: ['Department'],
                        columns: [],
                        values: ['Revenue', 'Expenses'],
                        data: Object.entries(processedData.pivotData).map(([dept, data]) => [
                            dept,
                            data.revenue,
                            data.expenses,
                            data.revenue - data.expenses
                        ])
                    }
                }
            },
            metadata: {
                title: config.title,
                author: 'Report Generator',
                createdAt: new Date(),
                version: '1.0'
            }
        };
        
        console.log(\`📊 Formatted Excel workbook with \${Object.keys(excelWorkbook.sheets).length} sheets\`);
        return excelWorkbook;
    }
    
    saveReport(formattedData, config) {
        console.log('💾 Saving Excel workbook...');
        
        const fileName = \`\${config.title.replace(/\\s+/g, '_')}_\${Date.now()}.xlsx\`;
        const filePath = \`/reports/excel/\${fileName}\`;
        const fileSize = Math.floor(Math.random() * 10000) + 2000; // KB
        
        console.log(\`📁 Excel saved to: \${filePath} (\${fileSize}KB)\`);
        console.log(\`📊 Workbook includes \${Object.keys(formattedData.sheets).length} sheets with pivot tables and charts\`);
        
        return {
            title: config.title,
            filePath,
            fileName,
            fileSize: \`\${fileSize}KB\`,
            recordCount: formattedData.sheets.Data.rows.length,
            format: 'Excel',
            sheets: Object.keys(formattedData.sheets)
        };
    }
}`
    }
};
