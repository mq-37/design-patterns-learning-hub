// Prototype Pattern - Complete Implementation

window.PrototypePattern = {
    name: 'Prototype',
    category: 'creational',
    difficulty: 'Intermediate',
    intent: 'Specify the kinds of objects to create using a prototypical instance, and create new objects by copying this prototype.',
    problem: 'Creating objects from scratch is expensive or complex, especially when objects share similar configurations or when the exact class is determined at runtime.',
    solution: 'Create new objects by cloning existing instances (prototypes) rather than instantiating from classes. This allows for dynamic object creation and configuration reuse.',
    useCases: [
        'Object caching and cloning expensive-to-create objects',
        'Configuration templates and defaults',
        'Game object spawning (enemies, items, etc.)',
        'Document templates and forms',
        'Database record templates',
        'Avoiding complex initialization logic'
    ],
    implementations: {
        javascript: `// Prototype Pattern - Game Character System

// Prototype interface
class Cloneable {
    clone() {
        throw new Error('clone method must be implemented');
    }
}

// Base prototype class
class GameCharacter extends Cloneable {
    constructor() {
        super();
        this.name = '';
        this.level = 1;
        this.health = 100;
        this.mana = 50;
        this.skills = [];
        this.equipment = {};
        this.stats = {
            strength: 10,
            agility: 10,
            intelligence: 10
        };
        this.position = { x: 0, y: 0 };
    }
    
    // Deep clone implementation
    clone() {
        const cloned = Object.create(Object.getPrototypeOf(this));
        
        // Copy primitive values
        cloned.name = this.name;
        cloned.level = this.level;
        cloned.health = this.health;
        cloned.mana = this.mana;
        
        // Deep copy arrays and objects
        cloned.skills = [...this.skills];
        cloned.equipment = { ...this.equipment };
        cloned.stats = { ...this.stats };
        cloned.position = { ...this.position };
        
        return cloned;
    }
    
    // Character customization methods
    setName(name) {
        this.name = name;
        return this;
    }
    
    setLevel(level) {
        this.level = level;
        this.health = 100 + (level - 1) * 20;
        this.mana = 50 + (level - 1) * 10;
        return this;
    }
    
    addSkill(skill) {
        if (!this.skills.includes(skill)) {
            this.skills.push(skill);
        }
        return this;
    }
    
    equip(slot, item) {
        this.equipment[slot] = item;
        return this;
    }
    
    setPosition(x, y) {
        this.position = { x, y };
        return this;
    }
    
    adjustStats(statName, value) {
        if (this.stats.hasOwnProperty(statName)) {
            this.stats[statName] += value;
        }
        return this;
    }
    
    getInfo() {
        return {
            name: this.name,
            level: this.level,
            health: this.health,
            mana: this.mana,
            skills: this.skills,
            equipment: this.equipment,
            stats: this.stats,
            position: this.position,
            type: this.constructor.name
        };
    }
    
    display() {
        const info = this.getInfo();
        console.log(\`⚔️ \${info.type}: \${info.name}
📊 Level \${info.level} | HP: \${info.health} | MP: \${info.mana}
💪 STR: \${info.stats.strength} | AGI: \${info.stats.agility} | INT: \${info.stats.intelligence}
🎯 Skills: \${info.skills.join(', ') || 'None'}
⚡ Equipment: \${Object.entries(info.equipment).map(([k,v]) => \`\${k}: \${v}\`).join(', ') || 'None'}
📍 Position: (\${info.position.x}, \${info.position.y})\`);
        return this;
    }
}

// Concrete prototype classes
class Warrior extends GameCharacter {
    constructor() {
        super();
        this.stats.strength = 18;
        this.stats.agility = 12;
        this.stats.intelligence = 8;
        this.health = 120;
        this.mana = 30;
        this.skills = ['Sword Mastery', 'Shield Block'];
        this.equipment = {
            weapon: 'Iron Sword',
            armor: 'Leather Armor',
            shield: 'Wooden Shield'
        };
    }
}

class Mage extends GameCharacter {
    constructor() {
        super();
        this.stats.strength = 8;
        this.stats.agility = 10;
        this.stats.intelligence = 18;
        this.health = 80;
        this.mana = 100;
        this.skills = ['Fireball', 'Ice Shard', 'Teleport'];
        this.equipment = {
            weapon: 'Magic Staff',
            armor: 'Mage Robes',
            accessory: 'Mana Crystal'
        };
    }
}

class Rogue extends GameCharacter {
    constructor() {
        super();
        this.stats.strength = 12;
        this.stats.agility = 18;
        this.stats.intelligence = 12;
        this.health = 90;
        this.mana = 60;
        this.skills = ['Stealth', 'Backstab', 'Lockpicking'];
        this.equipment = {
            weapon: 'Steel Dagger',
            armor: 'Leather Vest',
            accessory: 'Lockpicks'
        };
    }
}

// Prototype registry for managing templates
class CharacterRegistry {
    constructor() {
        this.prototypes = new Map();
    }
    
    registerPrototype(name, prototype) {
        this.prototypes.set(name, prototype);
        return this;
    }
    
    createCharacter(prototypeName) {
        const prototype = this.prototypes.get(prototypeName);
        if (!prototype) {
            throw new Error(\`Prototype '\${prototypeName}' not found. Available: \${Array.from(this.prototypes.keys()).join(', ')}\`);
        }
        return prototype.clone();
    }
    
    getAvailablePrototypes() {
        return Array.from(this.prototypes.keys());
    }
    
    // Create custom configured prototypes
    createTemplate(name, basePrototype, customizations) {
        const template = basePrototype.clone();
        
        // Apply customizations
        if (customizations.name) template.setName(customizations.name);
        if (customizations.level) template.setLevel(customizations.level);
        if (customizations.skills) {
            customizations.skills.forEach(skill => template.addSkill(skill));
        }
        if (customizations.equipment) {
            Object.entries(customizations.equipment).forEach(([slot, item]) => {
                template.equip(slot, item);
            });
        }
        if (customizations.statAdjustments) {
            Object.entries(customizations.statAdjustments).forEach(([stat, value]) => {
                template.adjustStats(stat, value);
            });
        }
        
        this.registerPrototype(name, template);
        return template;
    }
}

// Usage Example
console.log('=== Prototype Pattern Demo ===');

// Create prototype registry
const registry = new CharacterRegistry();

// Register base prototypes
registry
    .registerPrototype('warrior', new Warrior())
    .registerPrototype('mage', new Mage())
    .registerPrototype('rogue', new Rogue());

console.log('\\n📋 Available prototypes:', registry.getAvailablePrototypes());

// Create characters from prototypes
console.log('\\n👤 Creating characters from prototypes:');

const player1 = registry.createCharacter('warrior')
    .setName('Conan')
    .setLevel(5)
    .setPosition(10, 20);

const player2 = registry.createCharacter('mage')
    .setName('Gandalf')
    .setLevel(8)
    .addSkill('Lightning Bolt')
    .setPosition(15, 25);

const player3 = registry.createCharacter('rogue')
    .setName('Artemis')
    .setLevel(3)
    .equip('weapon', 'Poisoned Dagger')
    .setPosition(5, 30);

// Display created characters
player1.display();
console.log('');
player2.display();
console.log('');
player3.display();

// Create custom template
console.log('\\n🎨 Creating custom elite warrior template:');
const eliteWarrior = registry.createTemplate('elite-warrior', new Warrior(), {
    name: 'Elite Template',
    level: 10,
    skills: ['Berserker Rage', 'Combat Mastery'],
    equipment: {
        weapon: 'Legendary Sword',
        armor: 'Dragon Scale Armor',
        shield: 'Mythril Shield'
    },
    statAdjustments: {
        strength: 5,
        agility: 3
    }
});

// Create instances from the custom template
const elite1 = registry.createCharacter('elite-warrior')
    .setName('Maximus')
    .setPosition(100, 200);

const elite2 = registry.createCharacter('elite-warrior')
    .setName('Spartacus')
    .setPosition(150, 250);

console.log('\\n🏆 Elite warriors created:');
elite1.display();
console.log('');
elite2.display();`,
    
    example: `// Real Example: Document Template System
class Document extends Cloneable {
    constructor() {
        super();
        this.title = '';
        this.content = '';
        this.metadata = {
            author: '',
            createdAt: new Date(),
            lastModified: new Date(),
            version: '1.0',
            tags: []
        };
        this.formatting = {
            font: 'Arial',
            fontSize: 12,
            margins: { top: 1, right: 1, bottom: 1, left: 1 },
            pageSize: 'A4'
        };
        this.sections = [];
    }
    
    clone() {
        const cloned = Object.create(Object.getPrototypeOf(this));
        
        cloned.title = this.title;
        cloned.content = this.content;
        
        // Deep copy complex objects
        cloned.metadata = {
            ...this.metadata,
            tags: [...this.metadata.tags],
            createdAt: new Date(this.metadata.createdAt),
            lastModified: new Date()
        };
        
        cloned.formatting = {
            ...this.formatting,
            margins: { ...this.formatting.margins }
        };
        
        cloned.sections = this.sections.map(section => ({ ...section }));
        
        return cloned;
    }
    
    setTitle(title) {
        this.title = title;
        this.metadata.lastModified = new Date();
        return this;
    }
    
    setContent(content) {
        this.content = content;
        this.metadata.lastModified = new Date();
        return this;
    }
    
    setAuthor(author) {
        this.metadata.author = author;
        return this;
    }
    
    addTag(tag) {
        if (!this.metadata.tags.includes(tag)) {
            this.metadata.tags.push(tag);
        }
        return this;
    }
    
    addSection(title, content) {
        this.sections.push({
            id: this.sections.length + 1,
            title,
            content,
            createdAt: new Date()
        });
        return this;
    }
    
    setFormatting(options) {
        Object.assign(this.formatting, options);
        return this;
    }
    
    getWordCount() {
        const totalWords = (this.content.match(/\\w+/g) || []).length +
                          this.sections.reduce((count, section) => 
                              count + (section.content.match(/\\w+/g) || []).length, 0);
        return totalWords;
    }
    
    export() {
        return {
            title: this.title,
            content: this.content,
            metadata: this.metadata,
            formatting: this.formatting,
            sections: this.sections,
            wordCount: this.getWordCount(),
            exportedAt: new Date()
        };
    }
    
    display() {
        console.log(\`📄 Document: "\${this.title}"
👤 Author: \${this.metadata.author}
📅 Created: \${this.metadata.createdAt.toLocaleDateString()}
📝 Modified: \${this.metadata.lastModified.toLocaleDateString()}
📊 Word Count: \${this.getWordCount()}
🏷️ Tags: \${this.metadata.tags.join(', ') || 'None'}
📖 Sections: \${this.sections.length}
📄 Format: \${this.formatting.font}, \${this.formatting.fontSize}pt, \${this.formatting.pageSize}\`);
        return this;
    }
}

// Specific document types
class ReportTemplate extends Document {
    constructor() {
        super();
        this.title = 'Report Template';
        this.formatting.font = 'Times New Roman';
        this.formatting.fontSize = 11;
        this.addSection('Executive Summary', '[Summary content goes here]');
        this.addSection('Introduction', '[Introduction content goes here]');
        this.addSection('Methodology', '[Methodology content goes here]');
        this.addSection('Results', '[Results content goes here]');
        this.addSection('Conclusions', '[Conclusions content goes here]');
        this.addSection('References', '[References go here]');
        this.metadata.tags = ['report', 'business', 'template'];
    }
}

class LetterTemplate extends Document {
    constructor() {
        super();
        this.title = 'Letter Template';
        this.content = '[Date]\\n\\n[Recipient Name]\\n[Address]\\n\\nDear [Name],\\n\\n[Letter content]\\n\\nSincerely,\\n[Your name]';
        this.formatting.margins = { top: 1.5, right: 1, bottom: 1, left: 1 };
        this.metadata.tags = ['letter', 'correspondence', 'template'];
    }
}

class InvoiceTemplate extends Document {
    constructor() {
        super();
        this.title = 'Invoice Template';
        this.addSection('Company Information', '[Company details]');
        this.addSection('Bill To', '[Customer details]');
        this.addSection('Invoice Items', '[Itemized list]');
        this.addSection('Payment Terms', '[Payment information]');
        this.metadata.tags = ['invoice', 'billing', 'business'];
    }
}

// Document Registry
class DocumentRegistry {
    constructor() {
        this.templates = new Map();
    }
    
    registerTemplate(name, template) {
        this.templates.set(name, template);
        return this;
    }
    
    createDocument(templateName) {
        const template = this.templates.get(templateName);
        if (!template) {
            throw new Error(\`Template '\${templateName}' not found\`);
        }
        return template.clone();
    }
    
    getAvailableTemplates() {
        return Array.from(this.templates.keys());
    }
}

// Usage
const docRegistry = new DocumentRegistry();

// Register templates
docRegistry
    .registerTemplate('report', new ReportTemplate())
    .registerTemplate('letter', new LetterTemplate())
    .registerTemplate('invoice', new InvoiceTemplate());

console.log('\\n=== Document Template System ===');
console.log('Available templates:', docRegistry.getAvailableTemplates());

// Create documents from templates
const monthlyReport = docRegistry.createDocument('report')
    .setTitle('Monthly Sales Report')
    .setAuthor('John Smith')
    .addTag('sales')
    .addTag('monthly');

const customerLetter = docRegistry.createDocument('letter')
    .setTitle('Welcome Letter')
    .setAuthor('Customer Service')
    .setContent('Dear Valued Customer,\\n\\nWelcome to our service...\\n\\nBest regards,\\nCustomer Service Team');

const clientInvoice = docRegistry.createDocument('invoice')
    .setTitle('Invoice #INV-2024-001')
    .setAuthor('Accounting')
    .addTag('urgent');

// Display created documents
console.log('\\n📄 Created Documents:');
monthlyReport.display();
console.log('');
customerLetter.display();
console.log('');
clientInvoice.display();

// Export documents
console.log('\\n💾 Exporting monthly report:');
console.log(JSON.stringify(monthlyReport.export(), null, 2));`,
    
    exercise: {
        title: 'Build a Shape Prototype System',
        description: 'Create a prototype system for geometric shapes that can be cloned and customized with different properties.',
        hint: 'Think about common properties shapes share (position, color, etc.) and unique properties for each shape type. Implement proper deep cloning.',
        requirements: [
            'Create a base Shape class with clone method',
            'Implement specific shapes: Circle, Rectangle, Triangle',
            'Each shape should have position, color, and unique properties',
            'Create a ShapeRegistry to manage prototypes',
            'Support custom shape templates',
            'Implement area and perimeter calculations',
            'Add shape transformation methods'
        ],
        starterCode: `// TODO: Implement Prototype pattern for geometric shapes

class Shape {
    // Base shape class with prototype interface
}

class Circle extends Shape {
    // Circle with radius property
}

class Rectangle extends Shape {
    // Rectangle with width and height
}

class Triangle extends Shape {
    // Triangle with base and height
}

class ShapeRegistry {
    // Registry to manage shape prototypes
}

// Test your implementation:
const registry = new ShapeRegistry();

// Register prototypes
registry.registerShape('circle', new Circle(5));
registry.registerShape('rectangle', new Rectangle(10, 8));

// Create shapes from prototypes
const circle1 = registry.createShape('circle')
    .setPosition(10, 20)
    .setColor('red');

const circle2 = registry.createShape('circle')
    .setPosition(50, 60)
    .setColor('blue')
    .scale(1.5);

console.log('Circle 1 area:', circle1.getArea());
console.log('Circle 2 area:', circle2.getArea());`,
        
        solution: `class Shape {
    constructor() {
        this.position = { x: 0, y: 0 };
        this.color = 'black';
        this.borderWidth = 1;
        this.borderColor = 'black';
        this.rotation = 0;
        this.scale = 1;
        this.id = Math.random().toString(36).substr(2, 9);
    }
    
    clone() {
        const cloned = Object.create(Object.getPrototypeOf(this));
        
        // Copy primitive properties
        Object.keys(this).forEach(key => {
            if (typeof this[key] === 'object' && this[key] !== null) {
                cloned[key] = { ...this[key] };
            } else {
                cloned[key] = this[key];
            }
        });
        
        // Generate new ID for clone
        cloned.id = Math.random().toString(36).substr(2, 9);
        
        return cloned;
    }
    
    setPosition(x, y) {
        this.position = { x, y };
        return this;
    }
    
    setColor(color) {
        this.color = color;
        return this;
    }
    
    setBorder(width, color = 'black') {
        this.borderWidth = width;
        this.borderColor = color;
        return this;
    }
    
    rotate(degrees) {
        this.rotation = (this.rotation + degrees) % 360;
        return this;
    }
    
    setScale(scale) {
        this.scale = scale;
        return this;
    }
    
    // Abstract methods to be implemented by subclasses
    getArea() { throw new Error('getArea must be implemented'); }
    getPerimeter() { throw new Error('getPerimeter must be implemented'); }
    
    getInfo() {
        return {
            id: this.id,
            type: this.constructor.name,
            position: this.position,
            color: this.color,
            borderWidth: this.borderWidth,
            borderColor: this.borderColor,
            rotation: this.rotation,
            scale: this.scale,
            area: this.getArea(),
            perimeter: this.getPerimeter()
        };
    }
    
    display() {
        const info = this.getInfo();
        console.log(\`🔷 \${info.type} (ID: \${info.id})
📍 Position: (\${info.position.x}, \${info.position.y})
🎨 Color: \${info.color} | Border: \${info.borderWidth}px \${info.borderColor}
🔄 Rotation: \${info.rotation}° | Scale: \${info.scale}x
📐 Area: \${info.area.toFixed(2)} | Perimeter: \${info.perimeter.toFixed(2)}\`);
        return this;
    }
}

class Circle extends Shape {
    constructor(radius = 5) {
        super();
        this.radius = radius;
    }
    
    setRadius(radius) {
        this.radius = radius;
        return this;
    }
    
    getArea() {
        return Math.PI * Math.pow(this.radius * this.scale, 2);
    }
    
    getPerimeter() {
        return 2 * Math.PI * (this.radius * this.scale);
    }
    
    getDiameter() {
        return this.radius * 2 * this.scale;
    }
    
    display() {
        super.display();
        console.log(\`📊 Radius: \${this.radius} | Diameter: \${this.getDiameter().toFixed(2)}\`);
        return this;
    }
}

class Rectangle extends Shape {
    constructor(width = 10, height = 5) {
        super();
        this.width = width;
        this.height = height;
    }
    
    setDimensions(width, height) {
        this.width = width;
        this.height = height;
        return this;
    }
    
    getArea() {
        return (this.width * this.scale) * (this.height * this.scale);
    }
    
    getPerimeter() {
        return 2 * ((this.width * this.scale) + (this.height * this.scale));
    }
    
    isSquare() {
        return this.width === this.height;
    }
    
    display() {
        super.display();
        console.log(\`📊 Dimensions: \${this.width} × \${this.height} | Square: \${this.isSquare()}\`);
        return this;
    }
}

class Triangle extends Shape {
    constructor(base = 8, height = 6) {
        super();
        this.base = base;
        this.height = height;
        this.sideA = base;
        this.sideB = Math.sqrt(Math.pow(height, 2) + Math.pow(base/2, 2));
        this.sideC = this.sideB;
    }
    
    setDimensions(base, height) {
        this.base = base;
        this.height = height;
        // Recalculate sides for isosceles triangle
        this.sideA = base;
        this.sideB = Math.sqrt(Math.pow(height, 2) + Math.pow(base/2, 2));
        this.sideC = this.sideB;
        return this;
    }
    
    getArea() {
        return 0.5 * (this.base * this.scale) * (this.height * this.scale);
    }
    
    getPerimeter() {
        return (this.sideA + this.sideB + this.sideC) * this.scale;
    }
    
    getType() {
        if (this.sideA === this.sideB && this.sideB === this.sideC) {
            return 'Equilateral';
        } else if (this.sideA === this.sideB || this.sideB === this.sideC || this.sideA === this.sideC) {
            return 'Isosceles';
        } else {
            return 'Scalene';
        }
    }
    
    display() {
        super.display();
        console.log(\`📊 Base: \${this.base} | Height: \${this.height} | Type: \${this.getType()}\`);
        return this;
    }
}

class ShapeRegistry {
    constructor() {
        this.prototypes = new Map();
    }
    
    registerShape(name, prototype) {
        this.prototypes.set(name, prototype);
        return this;
    }
    
    createShape(prototypeName) {
        const prototype = this.prototypes.get(prototypeName);
        if (!prototype) {
            throw new Error(\`Prototype '\${prototypeName}' not found. Available: \${this.getAvailableShapes().join(', ')}\`);
        }
        return prototype.clone();
    }
    
    getAvailableShapes() {
        return Array.from(this.prototypes.keys());
    }
    
    createCustomTemplate(name, baseShape, customizations) {
        const template = baseShape.clone();
        
        // Apply customizations
        if (customizations.position) {
            template.setPosition(customizations.position.x, customizations.position.y);
        }
        if (customizations.color) template.setColor(customizations.color);
        if (customizations.scale) template.setScale(customizations.scale);
        if (customizations.rotation) template.rotate(customizations.rotation);
        if (customizations.border) {
            template.setBorder(customizations.border.width, customizations.border.color);
        }
        
        // Shape-specific customizations
        if (template instanceof Circle && customizations.radius) {
            template.setRadius(customizations.radius);
        }
        if (template instanceof Rectangle && customizations.dimensions) {
            template.setDimensions(customizations.dimensions.width, customizations.dimensions.height);
        }
        if (template instanceof Triangle && customizations.dimensions) {
            template.setDimensions(customizations.dimensions.base, customizations.dimensions.height);
        }
        
        this.registerShape(name, template);
        return template;
    }
    
    compareShapes(shape1, shape2) {
        return {
            shape1: shape1.getInfo(),
            shape2: shape2.getInfo(),
            areaRatio: shape1.getArea() / shape2.getArea(),
            perimeterRatio: shape1.getPerimeter() / shape2.getPerimeter()
        };
    }
}`
    }
};
