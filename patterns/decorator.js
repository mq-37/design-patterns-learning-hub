// Decorator Pattern Implementation
window.DecoratorPattern = {
    name: 'Decorator',
    category: 'structural',
    difficulty: 'Intermediate',
    intent: 'Attach additional responsibilities to an object dynamically. Decorators provide a flexible alternative to subclassing for extending functionality.',
    problem: 'You need to add new functionality to objects, but you want to avoid creating a large number of subclasses or modifying existing code. You also want to be able to combine multiple behaviors.',
    solution: 'Create decorator classes that wrap the original object and add new behavior while maintaining the same interface. Decorators can be stacked to combine multiple behaviors.',
    useCases: [
        'Adding features to objects without modifying their class',
        'Combining multiple behaviors dynamically',
        'Extending functionality in a flexible way',
        'Implementing middleware or filters',
        'Adding logging, caching, or validation to methods'
    ],
    implementations: {
        javascript: `// Component interface
class Coffee {
    cost() {
        return 10;
    }
    
    description() {
        return 'Simple coffee';
    }
}

// Base decorator
class CoffeeDecorator {
    constructor(coffee) {
        this.coffee = coffee;
    }
    
    cost() {
        return this.coffee.cost();
    }
    
    description() {
        return this.coffee.description();
    }
}

// Concrete decorators
class MilkDecorator extends CoffeeDecorator {
    cost() {
        return this.coffee.cost() + 2;
    }
    
    description() {
        return this.coffee.description() + ', milk';
    }
}

class SugarDecorator extends CoffeeDecorator {
    cost() {
        return this.coffee.cost() + 1;
    }
    
    description() {
        return this.coffee.description() + ', sugar';
    }
}

class WhipDecorator extends CoffeeDecorator {
    cost() {
        return this.coffee.cost() + 3;
    }
    
    description() {
        return this.coffee.description() + ', whip';
    }
}

// Usage
let coffee = new Coffee();
console.log(coffee.description() + ': $' + coffee.cost());

coffee = new MilkDecorator(coffee);
console.log(coffee.description() + ': $' + coffee.cost());

coffee = new SugarDecorator(coffee);
console.log(coffee.description() + ': $' + coffee.cost());

coffee = new WhipDecorator(coffee);
console.log(coffee.description() + ': $' + coffee.cost());`,

        python: `from abc import ABC, abstractmethod

# Component interface
class Coffee(ABC):
    @abstractmethod
    def cost(self):
        pass
    
    @abstractmethod
    def description(self):
        pass

class SimpleCoffee(Coffee):
    def cost(self):
        return 10
    
    def description(self):
        return 'Simple coffee'

# Base decorator
class CoffeeDecorator(Coffee):
    def __init__(self, coffee):
        self.coffee = coffee
    
    def cost(self):
        return self.coffee.cost()
    
    def description(self):
        return self.coffee.description()

# Concrete decorators
class MilkDecorator(CoffeeDecorator):
    def cost(self):
        return self.coffee.cost() + 2
    
    def description(self):
        return self.coffee.description() + ', milk'

class SugarDecorator(CoffeeDecorator):
    def cost(self):
        return self.coffee.cost() + 1
    
    def description(self):
        return self.coffee.description() + ', sugar'

# Usage
coffee = SimpleCoffee()
print(f"{coffee.description()}: ${coffee.cost()}")

coffee = MilkDecorator(coffee)
print(f"{coffee.description()}: ${coffee.cost()}")

coffee = SugarDecorator(coffee)
print(f"{coffee.description()}: ${coffee.cost()}")`,

        java: `// Component interface
public interface Coffee {
    double cost();
    String description();
}

// Concrete component
public class SimpleCoffee implements Coffee {
    @Override
    public double cost() {
        return 10.0;
    }
    
    @Override
    public String description() {
        return "Simple coffee";
    }
}

// Base decorator
public abstract class CoffeeDecorator implements Coffee {
    protected Coffee coffee;
    
    public CoffeeDecorator(Coffee coffee) {
        this.coffee = coffee;
    }
    
    @Override
    public double cost() {
        return coffee.cost();
    }
    
    @Override
    public String description() {
        return coffee.description();
    }
}

// Concrete decorators
public class MilkDecorator extends CoffeeDecorator {
    public MilkDecorator(Coffee coffee) {
        super(coffee);
    }
    
    @Override
    public double cost() {
        return coffee.cost() + 2.0;
    }
    
    @Override
    public String description() {
        return coffee.description() + ", milk";
    }
}

public class SugarDecorator extends CoffeeDecorator {
    public SugarDecorator(Coffee coffee) {
        super(coffee);
    }
    
    @Override
    public double cost() {
        return coffee.cost() + 1.0;
    }
    
    @Override
    public String description() {
        return coffee.description() + ", sugar";
    }
}

// Usage
Coffee coffee = new SimpleCoffee();
coffee = new MilkDecorator(coffee);
coffee = new SugarDecorator(coffee);
System.out.println(coffee.description() + ": $" + coffee.cost());`,

        typescript: `// Component interface
interface Coffee {
    cost(): number;
    description(): string;
}

// Concrete component
class SimpleCoffee implements Coffee {
    cost(): number {
        return 10;
    }
    
    description(): string {
        return 'Simple coffee';
    }
}

// Base decorator
abstract class CoffeeDecorator implements Coffee {
    protected coffee: Coffee;
    
    constructor(coffee: Coffee) {
        this.coffee = coffee;
    }
    
    cost(): number {
        return this.coffee.cost();
    }
    
    description(): string {
        return this.coffee.description();
    }
}

// Concrete decorators
class MilkDecorator extends CoffeeDecorator {
    cost(): number {
        return this.coffee.cost() + 2;
    }
    
    description(): string {
        return this.coffee.description() + ', milk';
    }
}

class SugarDecorator extends CoffeeDecorator {
    cost(): number {
        return this.coffee.cost() + 1;
    }
    
    description(): string {
        return this.coffee.description() + ', sugar';
    }
}

// Usage
let coffee: Coffee = new SimpleCoffee();
coffee = new MilkDecorator(coffee);
coffee = new SugarDecorator(coffee);
console.log(\`\${coffee.description()}: $\${coffee.cost()}\`);`
    },
    realWorldExamples: [
        {
            title: 'HTTP Request Decorators',
            description: 'Adding middleware functionality to HTTP requests',
            code: `// Base HTTP client
class HttpClient {
    async request(url, options = {}) {
        console.log('Making request to:', url);
        return { status: 200, data: 'response data' };
    }
}

// Base decorator
class HttpDecorator {
    constructor(client) {
        this.client = client;
    }
    
    async request(url, options = {}) {
        return this.client.request(url, options);
    }
}

// Logging decorator
class LoggingDecorator extends HttpDecorator {
    async request(url, options = {}) {
        console.log('Request started:', new Date().toISOString());
        const result = await this.client.request(url, options);
        console.log('Request completed:', result.status);
        return result;
    }
}

// Retry decorator
class RetryDecorator extends HttpDecorator {
    constructor(client, maxRetries = 3) {
        super(client);
        this.maxRetries = maxRetries;
    }
    
    async request(url, options = {}) {
        for (let i = 0; i < this.maxRetries; i++) {
            try {
                return await this.client.request(url, options);
            } catch (error) {
                if (i === this.maxRetries - 1) throw error;
                console.log('Retry attempt:', i + 1);
            }
        }
    }
}

// Usage
let client = new HttpClient();
client = new LoggingDecorator(client);
client = new RetryDecorator(client, 3);
client.request('https://api.example.com/data');`
        },
        {
            title: 'File Processing Decorators',
            description: 'Adding processing steps to file operations',
            code: `// Base file processor
class FileProcessor {
    process(content) {
        return content;
    }
}

// Base decorator
class ProcessorDecorator {
    constructor(processor) {
        this.processor = processor;
    }
    
    process(content) {
        return this.processor.process(content);
    }
}

// Compression decorator
class CompressionDecorator extends ProcessorDecorator {
    process(content) {
        const processed = this.processor.process(content);
        console.log('Compressing content...');
        return processed.replace(/\\s+/g, ' ').trim();
    }
}

// Encryption decorator
class EncryptionDecorator extends ProcessorDecorator {
    process(content) {
        const processed = this.processor.process(content);
        console.log('Encrypting content...');
        return btoa(processed); // Simple base64 encoding
    }
}

// Validation decorator
class ValidationDecorator extends ProcessorDecorator {
    process(content) {
        if (!content || content.length === 0) {
            throw new Error('Content cannot be empty');
        }
        return this.processor.process(content);
    }
}

// Usage
let processor = new FileProcessor();
processor = new ValidationDecorator(processor);
processor = new CompressionDecorator(processor);
processor = new EncryptionDecorator(processor);

const result = processor.process('  Hello   World  ');
console.log('Processed:', result);`
        },
        {
            title: 'User Interface Decorators',
            description: 'Adding visual enhancements to UI components',
            code: `// Base UI component
class UIComponent {
    render() {
        return '<div>Basic component</div>';
    }
}

// Base decorator
class UIDecorator {
    constructor(component) {
        this.component = component;
    }
    
    render() {
        return this.component.render();
    }
}

// Border decorator
class BorderDecorator extends UIDecorator {
    render() {
        const content = this.component.render();
        return content.replace('<div>', '<div style="border: 2px solid black; padding: 10px;">');
    }
}

// Shadow decorator
class ShadowDecorator extends UIDecorator {
    render() {
        const content = this.component.render();
        return content.replace('<div', '<div style="box-shadow: 0 4px 8px rgba(0,0,0,0.1);"');
    }
}

// Rounded corners decorator
class RoundedDecorator extends UIDecorator {
    render() {
        const content = this.component.render();
        return content.replace('<div', '<div style="border-radius: 8px;"');
    }
}

// Usage
let component = new UIComponent();
component = new BorderDecorator(component);
component = new ShadowDecorator(component);
component = new RoundedDecorator(component);

console.log(component.render());`
        }
    ],
    exercise: {
        title: 'Create a Text Processing Decorator',
        description: 'Create a text processing system where you can add different processing steps using decorators. Each decorator should add a specific transformation to the text.',
        requirements: [
            'Create a TextProcessor interface with process(text) method',
            'Create a SimpleTextProcessor that returns text unchanged',
            'Create decorators for: Uppercase, Reverse, and RemoveSpaces',
            'Each decorator should wrap the previous processor',
            'Test with multiple decorators combined'
        ],
        starterCode: `// TODO: Create TextProcessor interface
class TextProcessor {
    process(text) {
        throw new Error('Must implement');
    }
}

// TODO: Create SimpleTextProcessor
class SimpleTextProcessor extends TextProcessor {
    process(text) {
        // TODO: Return text unchanged
    }
}

// TODO: Create base decorator
class TextDecorator extends TextProcessor {
    constructor(processor) {
        super();
        this.processor = processor;
    }
    
    process(text) {
        // TODO: Delegate to wrapped processor
    }
}

// TODO: Create UppercaseDecorator
class UppercaseDecorator extends TextDecorator {
    process(text) {
        // TODO: Convert text to uppercase
    }
}

// TODO: Create ReverseDecorator
class ReverseDecorator extends TextDecorator {
    process(text) {
        // TODO: Reverse the text
    }
}

// TODO: Create RemoveSpacesDecorator
class RemoveSpacesDecorator extends TextDecorator {
    process(text) {
        // TODO: Remove all spaces from text
    }
}

// TODO: Test your decorators
let processor = new SimpleTextProcessor();
processor = new UppercaseDecorator(processor);
processor = new RemoveSpacesDecorator(processor);

console.log(processor.process('Hello World')); // Should output: HELLOWORLD`,
        solution: `// TextProcessor interface
class TextProcessor {
    process(text) {
        throw new Error('Must implement');
    }
}

// SimpleTextProcessor
class SimpleTextProcessor extends TextProcessor {
    process(text) {
        return text;
    }
}

// Base decorator
class TextDecorator extends TextProcessor {
    constructor(processor) {
        super();
        this.processor = processor;
    }
    
    process(text) {
        return this.processor.process(text);
    }
}

// UppercaseDecorator
class UppercaseDecorator extends TextDecorator {
    process(text) {
        const processed = this.processor.process(text);
        return processed.toUpperCase();
    }
}

// ReverseDecorator
class ReverseDecorator extends TextDecorator {
    process(text) {
        const processed = this.processor.process(text);
        return processed.split('').reverse().join('');
    }
}

// RemoveSpacesDecorator
class RemoveSpacesDecorator extends TextDecorator {
    process(text) {
        const processed = this.processor.process(text);
        return processed.replace(/\\s+/g, '');
    }
}

// Test the decorators
let processor = new SimpleTextProcessor();
processor = new UppercaseDecorator(processor);
processor = new RemoveSpacesDecorator(processor);

console.log(processor.process('Hello World')); // Output: HELLOWORLD

// Test with reverse
processor = new SimpleTextProcessor();
processor = new ReverseDecorator(processor);
processor = new UppercaseDecorator(processor);

console.log(processor.process('Hello')); // Output: OLLEH`,
        explanation: 'The decorator pattern allows us to add functionality to objects dynamically. Each decorator wraps the previous processor and adds its own transformation. The order of decorators matters - they are applied in the order they are stacked. This provides great flexibility for combining different behaviors without creating complex inheritance hierarchies.'
    }
};
