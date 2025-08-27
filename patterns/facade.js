// Facade Pattern Implementation
window.FacadePattern = {
    name: 'Facade',
    category: 'structural',
    difficulty: 'Beginner',
    intent: 'Provide a unified interface to a set of interfaces in a subsystem. Facade defines a higher-level interface that makes the subsystem easier to use.',
    problem: 'You have a complex subsystem with many classes and dependencies. Clients need to interact with multiple objects and understand the subsystem\'s internal structure, making the code difficult to use and maintain.',
    solution: 'Create a facade class that provides a simple, unified interface to the complex subsystem. The facade handles the complexity and coordinates the subsystem objects.',
    useCases: [
        'Simplifying complex system interactions',
        'Providing a simple interface to a complex library',
        'Reducing dependencies between clients and subsystems',
        'Making legacy systems easier to use',
        'Creating a unified API for multiple services'
    ],
    implementations: {
        javascript: `// Complex subsystem classes
class AudioMixer {
    fix(result) {
        console.log('Fixing audio...');
        return result + ' [fixed audio]';
    }
}

class VideoCompressor {
    compress(file) {
        console.log('Compressing video...');
        return file + ' [compressed]';
    }
}

class CodecFactory {
    extract(file) {
        console.log('Extracting codec from:', file);
        return file + ' [extracted]';
    }
}

class BitrateReader {
    read(filename, sourceCodec) {
        console.log('Reading bitrate from:', filename);
        return filename + ' [read]';
    }
    
    convert(buffer, destinationCodec) {
        console.log('Converting to:', destinationCodec);
        return buffer + ' [converted to ' + destinationCodec + ']';
    }
}

// Facade class
class VideoConversionFacade {
    constructor() {
        this.audioMixer = new AudioMixer();
        this.videoCompressor = new VideoCompressor();
        this.codecFactory = new CodecFactory();
        this.bitrateReader = new BitrateReader();
    }
    
    convertVideo(filename, format) {
        console.log('VideoConversionFacade: conversion started.');
        
        // Step 1: Extract codec
        const sourceCodec = this.codecFactory.extract(filename);
        
        // Step 2: Read file
        const buffer = this.bitrateReader.read(filename, sourceCodec);
        
        // Step 3: Convert to new format
        const convertedBuffer = this.bitrateReader.convert(buffer, format);
        
        // Step 4: Compress video
        const compressedVideo = this.videoCompressor.compress(convertedBuffer);
        
        // Step 5: Fix audio
        const result = this.audioMixer.fix(compressedVideo);
        
        console.log('VideoConversionFacade: conversion completed.');
        return result;
    }
}

// Client code
const converter = new VideoConversionFacade();
const result = converter.convertVideo('youtubevideo.ogg', 'mp4');
console.log('Result:', result);`,

        python: `# Complex subsystem classes
class AudioMixer:
    def fix(self, result):
        print('Fixing audio...')
        return result + ' [fixed audio]'

class VideoCompressor:
    def compress(self, file):
        print('Compressing video...')
        return file + ' [compressed]'

class CodecFactory:
    def extract(self, file):
        print('Extracting codec from:', file)
        return file + ' [extracted]'

class BitrateReader:
    def read(self, filename, source_codec):
        print('Reading bitrate from:', filename)
        return filename + ' [read]'
    
    def convert(self, buffer, destination_codec):
        print('Converting to:', destination_codec)
        return buffer + ' [converted to ' + destination_codec + ']'

# Facade class
class VideoConversionFacade:
    def __init__(self):
        self.audio_mixer = AudioMixer()
        self.video_compressor = VideoCompressor()
        self.codec_factory = CodecFactory()
        self.bitrate_reader = BitrateReader()
    
    def convert_video(self, filename, format):
        print('VideoConversionFacade: conversion started.')
        
        # Step 1: Extract codec
        source_codec = self.codec_factory.extract(filename)
        
        # Step 2: Read file
        buffer = self.bitrate_reader.read(filename, source_codec)
        
        # Step 3: Convert to new format
        converted_buffer = self.bitrate_reader.convert(buffer, format)
        
        # Step 4: Compress video
        compressed_video = self.video_compressor.compress(converted_buffer)
        
        # Step 5: Fix audio
        result = self.audio_mixer.fix(compressed_video)
        
        print('VideoConversionFacade: conversion completed.')
        return result

# Client code
converter = VideoConversionFacade()
result = converter.convert_video('youtubevideo.ogg', 'mp4')
print('Result:', result)`,

        java: `// Complex subsystem classes
public class AudioMixer {
    public String fix(String result) {
        System.out.println("Fixing audio...");
        return result + " [fixed audio]";
    }
}

public class VideoCompressor {
    public String compress(String file) {
        System.out.println("Compressing video...");
        return file + " [compressed]";
    }
}

public class CodecFactory {
    public String extract(String file) {
        System.out.println("Extracting codec from: " + file);
        return file + " [extracted]";
    }
}

public class BitrateReader {
    public String read(String filename, String sourceCodec) {
        System.out.println("Reading bitrate from: " + filename);
        return filename + " [read]";
    }
    
    public String convert(String buffer, String destinationCodec) {
        System.out.println("Converting to: " + destinationCodec);
        return buffer + " [converted to " + destinationCodec + "]";
    }
}

// Facade class
public class VideoConversionFacade {
    private AudioMixer audioMixer;
    private VideoCompressor videoCompressor;
    private CodecFactory codecFactory;
    private BitrateReader bitrateReader;
    
    public VideoConversionFacade() {
        this.audioMixer = new AudioMixer();
        this.videoCompressor = new VideoCompressor();
        this.codecFactory = new CodecFactory();
        this.bitrateReader = new BitrateReader();
    }
    
    public String convertVideo(String filename, String format) {
        System.out.println("VideoConversionFacade: conversion started.");
        
        // Step 1: Extract codec
        String sourceCodec = codecFactory.extract(filename);
        
        // Step 2: Read file
        String buffer = bitrateReader.read(filename, sourceCodec);
        
        // Step 3: Convert to new format
        String convertedBuffer = bitrateReader.convert(buffer, format);
        
        // Step 4: Compress video
        String compressedVideo = videoCompressor.compress(convertedBuffer);
        
        // Step 5: Fix audio
        String result = audioMixer.fix(compressedVideo);
        
        System.out.println("VideoConversionFacade: conversion completed.");
        return result;
    }
}

// Client code
VideoConversionFacade converter = new VideoConversionFacade();
String result = converter.convertVideo("youtubevideo.ogg", "mp4");
System.out.println("Result: " + result);`,

        typescript: `// Complex subsystem classes
class AudioMixer {
    fix(result: string): string {
        console.log('Fixing audio...');
        return result + ' [fixed audio]';
    }
}

class VideoCompressor {
    compress(file: string): string {
        console.log('Compressing video...');
        return file + ' [compressed]';
    }
}

class CodecFactory {
    extract(file: string): string {
        console.log('Extracting codec from:', file);
        return file + ' [extracted]';
    }
}

class BitrateReader {
    read(filename: string, sourceCodec: string): string {
        console.log('Reading bitrate from:', filename);
        return filename + ' [read]';
    }
    
    convert(buffer: string, destinationCodec: string): string {
        console.log('Converting to:', destinationCodec);
        return buffer + ' [converted to ' + destinationCodec + ']';
    }
}

// Facade class
class VideoConversionFacade {
    private audioMixer: AudioMixer;
    private videoCompressor: VideoCompressor;
    private codecFactory: CodecFactory;
    private bitrateReader: BitrateReader;
    
    constructor() {
        this.audioMixer = new AudioMixer();
        this.videoCompressor = new VideoCompressor();
        this.codecFactory = new CodecFactory();
        this.bitrateReader = new BitrateReader();
    }
    
    convertVideo(filename: string, format: string): string {
        console.log('VideoConversionFacade: conversion started.');
        
        // Step 1: Extract codec
        const sourceCodec = this.codecFactory.extract(filename);
        
        // Step 2: Read file
        const buffer = this.bitrateReader.read(filename, sourceCodec);
        
        // Step 3: Convert to new format
        const convertedBuffer = this.bitrateReader.convert(buffer, format);
        
        // Step 4: Compress video
        const compressedVideo = this.videoCompressor.compress(convertedBuffer);
        
        // Step 5: Fix audio
        const result = this.audioMixer.fix(compressedVideo);
        
        console.log('VideoConversionFacade: conversion completed.');
        return result;
    }
}

// Client code
const converter = new VideoConversionFacade();
const result = converter.convertVideo('youtubevideo.ogg', 'mp4');
console.log('Result:', result);`
    },
    realWorldExamples: [
        {
            title: 'Home Theater Facade',
            description: 'Simplifying home theater system control',
            code: `// Complex subsystem
class Amplifier {
    on() { console.log('Amplifier on'); }
    setVolume(level) { console.log('Volume set to', level); }
    off() { console.log('Amplifier off'); }
}

class Tuner {
    on() { console.log('Tuner on'); }
    setFrequency(freq) { console.log('Frequency set to', freq); }
    off() { console.log('Tuner off'); }
}

class DvdPlayer {
    on() { console.log('DVD player on'); }
    play(movie) { console.log('Playing', movie); }
    stop() { console.log('DVD player stopped'); }
    off() { console.log('DVD player off'); }
}

class Projector {
    on() { console.log('Projector on'); }
    setInput(input) { console.log('Input set to', input); }
    off() { console.log('Projector off'); }
}

// Facade
class HomeTheaterFacade {
    constructor() {
        this.amp = new Amplifier();
        this.tuner = new Tuner();
        this.dvd = new DvdPlayer();
        this.projector = new Projector();
    }
    
    watchMovie(movie) {
        console.log('Get ready to watch a movie...');
        this.projector.on();
        this.projector.setInput('DVD');
        this.amp.on();
        this.amp.setVolume(5);
        this.dvd.on();
        this.dvd.play(movie);
    }
    
    endMovie() {
        console.log('Shutting movie theater down...');
        this.dvd.stop();
        this.dvd.off();
        this.amp.off();
        this.projector.off();
    }
}

// Client
const homeTheater = new HomeTheaterFacade();
homeTheater.watchMovie('Raiders of the Lost Ark');
homeTheater.endMovie();`
        },
        {
            title: 'Database Facade',
            description: 'Simplifying database operations',
            code: `// Complex database subsystem
class ConnectionManager {
    connect() {
        console.log('Establishing database connection...');
        return { id: 'conn_' + Date.now() };
    }
    
    disconnect(connection) {
        console.log('Closing connection:', connection.id);
    }
}

class QueryBuilder {
    buildSelect(table, columns = ['*']) {
        return \`SELECT \${columns.join(', ')} FROM \${table}\`;
    }
    
    buildInsert(table, data) {
        const columns = Object.keys(data).join(', ');
        const values = Object.values(data).map(v => \`'\${v}'\`).join(', ');
        return \`INSERT INTO \${table} (\${columns}) VALUES (\${values})\`;
    }
}

class ResultProcessor {
    process(results) {
        console.log('Processing query results...');
        return results.map(row => ({ ...row, processed: true }));
    }
}

// Facade
class DatabaseFacade {
    constructor() {
        this.connectionManager = new ConnectionManager();
        this.queryBuilder = new QueryBuilder();
        this.resultProcessor = new ResultProcessor();
    }
    
    async query(table, columns = ['*'], where = null) {
        const connection = this.connectionManager.connect();
        
        try {
            const sql = this.queryBuilder.buildSelect(table, columns);
            console.log('Executing:', sql);
            
            // Simulate database query
            const results = [{ id: 1, name: 'John' }, { id: 2, name: 'Jane' }];
            
            return this.resultProcessor.process(results);
        } finally {
            this.connectionManager.disconnect(connection);
        }
    }
    
    async insert(table, data) {
        const connection = this.connectionManager.connect();
        
        try {
            const sql = this.queryBuilder.buildInsert(table, data);
            console.log('Executing:', sql);
            
            return { success: true, id: Date.now() };
        } finally {
            this.connectionManager.disconnect(connection);
        }
    }
}

// Client
const db = new DatabaseFacade();
db.query('users', ['id', 'name']);
db.insert('users', { name: 'Alice', email: 'alice@example.com' });`
        },
        {
            title: 'E-commerce Facade',
            description: 'Simplifying online shopping process',
            code: `// Complex e-commerce subsystem
class InventoryService {
    checkStock(productId) {
        console.log('Checking stock for product:', productId);
        return Math.random() > 0.3; // 70% chance of having stock
    }
    
    reserveItem(productId) {
        console.log('Reserving item:', productId);
        return { reservationId: 'res_' + Date.now() };
    }
}

class PaymentProcessor {
    processPayment(amount, cardInfo) {
        console.log('Processing payment of $' + amount);
        return { success: true, transactionId: 'txn_' + Date.now() };
    }
}

class ShippingService {
    calculateShipping(address) {
        console.log('Calculating shipping to:', address);
        return { cost: 10.99, estimatedDays: 3 };
    }
    
    scheduleDelivery(orderId, address) {
        console.log('Scheduling delivery for order:', orderId);
        return { trackingNumber: 'track_' + Date.now() };
    }
}

class EmailService {
    sendOrderConfirmation(email, orderDetails) {
        console.log('Sending confirmation to:', email);
        return { sent: true, messageId: 'msg_' + Date.now() };
    }
}

// Facade
class EcommerceFacade {
    constructor() {
        this.inventory = new InventoryService();
        this.payment = new PaymentProcessor();
        this.shipping = new ShippingService();
        this.email = new EmailService();
    }
    
    async placeOrder(productId, quantity, cardInfo, shippingAddress, customerEmail) {
        console.log('Starting order process...');
        
        // Check inventory
        if (!this.inventory.checkStock(productId)) {
            throw new Error('Product out of stock');
        }
        
        // Reserve items
        const reservation = this.inventory.reserveItem(productId);
        
        // Calculate total
        const itemPrice = 29.99;
        const total = itemPrice * quantity;
        
        // Process payment
        const payment = this.payment.processPayment(total, cardInfo);
        if (!payment.success) {
            throw new Error('Payment failed');
        }
        
        // Calculate shipping
        const shipping = this.shipping.calculateShipping(shippingAddress);
        
        // Schedule delivery
        const delivery = this.shipping.scheduleDelivery(payment.transactionId, shippingAddress);
        
        // Send confirmation
        const orderDetails = {
            productId,
            quantity,
            total: total + shipping.cost,
            trackingNumber: delivery.trackingNumber
        };
        
        this.email.sendOrderConfirmation(customerEmail, orderDetails);
        
        console.log('Order completed successfully!');
        return {
            orderId: payment.transactionId,
            trackingNumber: delivery.trackingNumber,
            total: orderDetails.total
        };
    }
}

// Client
const shop = new EcommerceFacade();
shop.placeOrder(
    'PROD_123',
    2,
    { number: '4111111111111111', expiry: '12/25' },
    '123 Main St, City, State 12345',
    'customer@example.com'
);`
        }
    ],
    exercise: {
        title: 'Create a File System Facade',
        description: 'Create a facade that simplifies common file operations by hiding the complexity of file system operations.',
        requirements: [
            'Create subsystem classes: FileReader, FileWriter, FileValidator, and FileCompressor',
            'Create a FileSystemFacade that coordinates these operations',
            'Implement methods: readFile(), writeFile(), compressFile(), and validateFile()',
            'The facade should handle error checking and coordinate multiple operations',
            'Test the facade with different file operations'
        ],
        starterCode: `// TODO: Create subsystem classes
class FileReader {
    read(filename) {
        // TODO: Simulate reading a file
        console.log('Reading file:', filename);
        return 'file content';
    }
}

class FileWriter {
    write(filename, content) {
        // TODO: Simulate writing a file
        console.log('Writing to file:', filename);
        return true;
    }
}

class FileValidator {
    validate(filename) {
        // TODO: Simulate file validation
        console.log('Validating file:', filename);
        return true;
    }
}

class FileCompressor {
    compress(filename) {
        // TODO: Simulate file compression
        console.log('Compressing file:', filename);
        return filename + '.zip';
    }
}

// TODO: Create FileSystemFacade
class FileSystemFacade {
    constructor() {
        // TODO: Initialize subsystem objects
    }
    
    readFile(filename) {
        // TODO: Implement file reading with validation
    }
    
    writeFile(filename, content) {
        // TODO: Implement file writing with validation
    }
    
    compressFile(filename) {
        // TODO: Implement file compression with validation
    }
    
    validateFile(filename) {
        // TODO: Implement file validation
    }
}

// TODO: Test your facade
const fileSystem = new FileSystemFacade();

// Test reading a file
const content = fileSystem.readFile('document.txt');
console.log('Read content:', content);

// Test writing a file
fileSystem.writeFile('output.txt', 'Hello World');

// Test compressing a file
const compressedFile = fileSystem.compressFile('document.txt');
console.log('Compressed file:', compressedFile);`,
        solution: `// Subsystem classes
class FileReader {
    read(filename) {
        console.log('Reading file:', filename);
        if (!filename) {
            throw new Error('Filename is required');
        }
        return 'file content from ' + filename;
    }
}

class FileWriter {
    write(filename, content) {
        console.log('Writing to file:', filename);
        if (!filename || !content) {
            throw new Error('Filename and content are required');
        }
        return true;
    }
}

class FileValidator {
    validate(filename) {
        console.log('Validating file:', filename);
        if (!filename) {
            throw new Error('Filename is required');
        }
        if (!filename.includes('.')) {
            throw new Error('Invalid file format');
        }
        return true;
    }
}

class FileCompressor {
    compress(filename) {
        console.log('Compressing file:', filename);
        if (!filename) {
            throw new Error('Filename is required');
        }
        return filename + '.zip';
    }
}

// FileSystemFacade
class FileSystemFacade {
    constructor() {
        this.reader = new FileReader();
        this.writer = new FileWriter();
        this.validator = new FileValidator();
        this.compressor = new FileCompressor();
    }
    
    readFile(filename) {
        try {
            this.validator.validate(filename);
            return this.reader.read(filename);
        } catch (error) {
            console.error('Error reading file:', error.message);
            throw error;
        }
    }
    
    writeFile(filename, content) {
        try {
            this.validator.validate(filename);
            return this.writer.write(filename, content);
        } catch (error) {
            console.error('Error writing file:', error.message);
            throw error;
        }
    }
    
    compressFile(filename) {
        try {
            this.validator.validate(filename);
            return this.compressor.compress(filename);
        } catch (error) {
            console.error('Error compressing file:', error.message);
            throw error;
        }
    }
    
    validateFile(filename) {
        return this.validator.validate(filename);
    }
}

// Test the facade
const fileSystem = new FileSystemFacade();

try {
    // Test reading a file
    const content = fileSystem.readFile('document.txt');
    console.log('Read content:', content);
    
    // Test writing a file
    fileSystem.writeFile('output.txt', 'Hello World');
    
    // Test compressing a file
    const compressedFile = fileSystem.compressFile('document.txt');
    console.log('Compressed file:', compressedFile);
    
    // Test validation
    fileSystem.validateFile('test.txt');
    
} catch (error) {
    console.error('Operation failed:', error.message);
}`,
        explanation: 'The facade pattern simplifies the complex file system operations by providing a unified interface. The facade coordinates multiple subsystem objects (FileReader, FileWriter, FileValidator, FileCompressor) and handles error checking, making it much easier for clients to perform file operations without understanding the internal complexity.'
    }
};
