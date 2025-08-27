// Command Pattern - Complete Implementation

window.CommandPattern = {
    name: 'Command',
    category: 'behavioral',
    difficulty: 'intermediate',
    intent: 'Encapsulate a request as an object, thereby letting you parameterize clients with different requests, queue or log requests, and support undoable operations.',
    problem: 'Direct coupling between objects that invoke operations and objects that perform them makes it difficult to parameterize, queue, log, or undo operations.',
    solution: 'Turn requests into stand-alone objects containing all information about the request. This transformation lets you pass requests as arguments, delay or queue execution, and support undo operations.',
    useCases: [
        'Undo/Redo functionality in editors',
        'GUI buttons and menu items',
        'Macro recording and playback',
        'Remote procedure calls and APIs',
        'Transactional behavior and logging',
        'Queuing and scheduling operations'
    ],
    code: `// Command Pattern - Smart Home Control System

// Command Interface
class Command {
    execute() {
        throw new Error('execute method must be implemented');
    }
    
    undo() {
        throw new Error('undo method must be implemented');
    }
    
    getDescription() {
        throw new Error('getDescription method must be implemented');
    }
}

// Receiver Classes - The objects that perform the actual work
class Light {
    constructor(location) {
        this.location = location;
        this.isOn = false;
        this.brightness = 50;
        this.color = 'white';
    }
    
    turnOn() {
        this.isOn = true;
        console.log(\`💡 \${this.location} light turned ON (Brightness: \${this.brightness}%, Color: \${this.color})\`);
    }
    
    turnOff() {
        this.isOn = false;
        console.log(\`💡 \${this.location} light turned OFF\`);
    }
    
    setBrightness(level) {
        const oldBrightness = this.brightness;
        this.brightness = Math.max(0, Math.min(100, level));
        console.log(\`💡 \${this.location} light brightness: \${oldBrightness}% → \${this.brightness}%\`);
        return oldBrightness;
    }
    
    setColor(color) {
        const oldColor = this.color;
        this.color = color;
        console.log(\`💡 \${this.location} light color: \${oldColor} → \${this.color}\`);
        return oldColor;
    }
    
    getStatus() {
        return {
            location: this.location,
            isOn: this.isOn,
            brightness: this.brightness,
            color: this.color
        };
    }
}

class AirConditioner {
    constructor(location) {
        this.location = location;
        this.isOn = false;
        this.temperature = 22;
        this.mode = 'cool';
        this.fanSpeed = 'medium';
    }
    
    turnOn() {
        this.isOn = true;
        console.log(\`❄️ \${this.location} AC turned ON (\${this.temperature}°C, \${this.mode} mode, \${this.fanSpeed} fan)\`);
    }
    
    turnOff() {
        this.isOn = false;
        console.log(\`❄️ \${this.location} AC turned OFF\`);
    }
    
    setTemperature(temp) {
        const oldTemp = this.temperature;
        this.temperature = Math.max(16, Math.min(30, temp));
        console.log(\`❄️ \${this.location} AC temperature: \${oldTemp}°C → \${this.temperature}°C\`);
        return oldTemp;
    }
    
    setMode(mode) {
        const oldMode = this.mode;
        this.mode = mode;
        console.log(\`❄️ \${this.location} AC mode: \${oldMode} → \${this.mode}\`);
        return oldMode;
    }
    
    getStatus() {
        return {
            location: this.location,
            isOn: this.isOn,
            temperature: this.temperature,
            mode: this.mode,
            fanSpeed: this.fanSpeed
        };
    }
}

class MusicPlayer {
    constructor() {
        this.isPlaying = false;
        this.volume = 50;
        this.currentSong = null;
        this.playlist = ['Song 1', 'Song 2', 'Song 3', 'Song 4', 'Song 5'];
        this.currentIndex = 0;
    }
    
    play() {
        this.isPlaying = true;
        this.currentSong = this.playlist[this.currentIndex];
        console.log(\`🎵 Playing: \${this.currentSong} (Volume: \${this.volume}%)\`);
    }
    
    pause() {
        this.isPlaying = false;
        console.log(\`⏸️ Music paused: \${this.currentSong}\`);
    }
    
    stop() {
        this.isPlaying = false;
        this.currentSong = null;
        console.log(\`⏹️ Music stopped\`);
    }
    
    setVolume(level) {
        const oldVolume = this.volume;
        this.volume = Math.max(0, Math.min(100, level));
        console.log(\`🔊 Volume: \${oldVolume}% → \${this.volume}%\`);
        return oldVolume;
    }
    
    nextSong() {
        this.currentIndex = (this.currentIndex + 1) % this.playlist.length;
        if (this.isPlaying) {
            this.play();
        }
    }
    
    getStatus() {
        return {
            isPlaying: this.isPlaying,
            volume: this.volume,
            currentSong: this.currentSong,
            currentIndex: this.currentIndex
        };
    }
}

// Concrete Commands
class LightOnCommand extends Command {
    constructor(light) {
        super();
        this.light = light;
        this.previousState = null;
    }
    
    execute() {
        this.previousState = this.light.isOn;
        this.light.turnOn();
    }
    
    undo() {
        if (!this.previousState) {
            this.light.turnOff();
        }
    }
    
    getDescription() {
        return \`Turn on \${this.light.location} light\`;
    }
}

class LightOffCommand extends Command {
    constructor(light) {
        super();
        this.light = light;
        this.previousState = null;
    }
    
    execute() {
        this.previousState = this.light.isOn;
        this.light.turnOff();
    }
    
    undo() {
        if (this.previousState) {
            this.light.turnOn();
        }
    }
    
    getDescription() {
        return \`Turn off \${this.light.location} light\`;
    }
}

class SetLightBrightnessCommand extends Command {
    constructor(light, brightness) {
        super();
        this.light = light;
        this.brightness = brightness;
        this.previousBrightness = null;
    }
    
    execute() {
        this.previousBrightness = this.light.setBrightness(this.brightness);
    }
    
    undo() {
        this.light.setBrightness(this.previousBrightness);
    }
    
    getDescription() {
        return \`Set \${this.light.location} light brightness to \${this.brightness}%\`;
    }
}

class AirConditionerOnCommand extends Command {
    constructor(ac) {
        super();
        this.ac = ac;
        this.previousState = null;
    }
    
    execute() {
        this.previousState = this.ac.isOn;
        this.ac.turnOn();
    }
    
    undo() {
        if (!this.previousState) {
            this.ac.turnOff();
        }
    }
    
    getDescription() {
        return \`Turn on \${this.ac.location} AC\`;
    }
}

class SetTemperatureCommand extends Command {
    constructor(ac, temperature) {
        super();
        this.ac = ac;
        this.temperature = temperature;
        this.previousTemperature = null;
    }
    
    execute() {
        this.previousTemperature = this.ac.setTemperature(this.temperature);
    }
    
    undo() {
        this.ac.setTemperature(this.previousTemperature);
    }
    
    getDescription() {
        return \`Set \${this.ac.location} AC to \${this.temperature}°C\`;
    }
}

class PlayMusicCommand extends Command {
    constructor(player) {
        super();
        this.player = player;
        this.wasPlaying = false;
    }
    
    execute() {
        this.wasPlaying = this.player.isPlaying;
        this.player.play();
    }
    
    undo() {
        if (!this.wasPlaying) {
            this.player.pause();
        }
    }
    
    getDescription() {
        return 'Play music';
    }
}

class SetVolumeCommand extends Command {
    constructor(player, volume) {
        super();
        this.player = player;
        this.volume = volume;
        this.previousVolume = null;
    }
    
    execute() {
        this.previousVolume = this.player.setVolume(this.volume);
    }
    
    undo() {
        this.player.setVolume(this.previousVolume);
    }
    
    getDescription() {
        return \`Set volume to \${this.volume}%\`;
    }
}

// Macro Command - Combines multiple commands
class MacroCommand extends Command {
    constructor(commands, description) {
        super();
        this.commands = commands;
        this.description = description;
    }
    
    execute() {
        console.log(\`🎭 Executing macro: \${this.description}\`);
        this.commands.forEach(command => command.execute());
    }
    
    undo() {
        console.log(\`🎭 Undoing macro: \${this.description}\`);
        // Undo in reverse order
        for (let i = this.commands.length - 1; i >= 0; i--) {
            this.commands[i].undo();
        }
    }
    
    getDescription() {
        return this.description;
    }
}

// Null Object Command - for unassigned buttons
class NoCommand extends Command {
    execute() {
        console.log('🚫 No command assigned');
    }
    
    undo() {
        console.log('🚫 Nothing to undo');
    }
    
    getDescription() {
        return 'No operation';
    }
}

// Invoker - Remote Control
class SmartHomeRemote {
    constructor() {
        this.commands = {};
        this.undoStack = [];
        this.redoStack = [];
    }
    
    setCommand(slot, command) {
        this.commands[slot] = command || new NoCommand();
        return this;
    }
    
    pressButton(slot) {
        const command = this.commands[slot] || new NoCommand();
        
        console.log(\`🎮 Pressing button \${slot}: \${command.getDescription()}\`);
        command.execute();
        
        // Add to undo stack and clear redo stack
        this.undoStack.push(command);
        this.redoStack = [];
        
        return this;
    }
    
    pressUndo() {
        if (this.undoStack.length === 0) {
            console.log('🚫 Nothing to undo');
            return this;
        }
        
        const command = this.undoStack.pop();
        console.log(\`↩️ Undoing: \${command.getDescription()}\`);
        command.undo();
        
        this.redoStack.push(command);
        return this;
    }
    
    pressRedo() {
        if (this.redoStack.length === 0) {
            console.log('🚫 Nothing to redo');
            return this;
        }
        
        const command = this.redoStack.pop();
        console.log(\`↪️ Redoing: \${command.getDescription()}\`);
        command.execute();
        
        this.undoStack.push(command);
        return this;
    }
    
    getAvailableCommands() {
        return Object.entries(this.commands).map(([slot, command]) => ({
            slot,
            description: command.getDescription()
        }));
    }
    
    getHistoryInfo() {
        return {
            undoStackSize: this.undoStack.length,
            redoStackSize: this.redoStack.length,
            canUndo: this.undoStack.length > 0,
            canRedo: this.redoStack.length > 0
        };
    }
}

// Usage Example
console.log('=== Command Pattern Demo ===');

// Create receivers
const livingRoomLight = new Light('Living Room');
const bedroomAC = new AirConditioner('Bedroom');
const musicPlayer = new MusicPlayer();

// Create commands
const livingRoomLightOn = new LightOnCommand(livingRoomLight);
const livingRoomLightOff = new LightOffCommand(livingRoomLight);
const dimLights = new SetLightBrightnessCommand(livingRoomLight, 30);
const coolDown = new SetTemperatureCommand(bedroomAC, 20);
const acOn = new AirConditionerOnCommand(bedroomAC);
const playMusic = new PlayMusicCommand(musicPlayer);
const volumeUp = new SetVolumeCommand(musicPlayer, 80);

// Create macro commands
const movieModeCommands = [
    livingRoomLightOff,
    dimLights,
    acOn,
    coolDown,
    playMusic,
    volumeUp
];
const movieMode = new MacroCommand(movieModeCommands, 'Movie Mode');

const goodMorningCommands = [
    livingRoomLightOn,
    new SetLightBrightnessCommand(livingRoomLight, 100),
    new SetTemperatureCommand(bedroomAC, 24),
    new SetVolumeCommand(musicPlayer, 60)
];
const goodMorning = new MacroCommand(goodMorningCommands, 'Good Morning');

// Create remote control and set commands
const remote = new SmartHomeRemote();
remote
    .setCommand('1', livingRoomLightOn)
    .setCommand('2', livingRoomLightOff)
    .setCommand('3', acOn)
    .setCommand('4', playMusic)
    .setCommand('5', movieMode)
    .setCommand('6', goodMorning);

console.log('\\n📱 Available Commands:');
remote.getAvailableCommands().forEach(cmd => {
    console.log(\`Button \${cmd.slot}: \${cmd.description}\`);
});

console.log('\\n🎬 Testing Movie Mode:');
remote.pressButton('5');

console.log('\\n↩️ Testing Undo:');
remote.pressUndo();

console.log('\\n↪️ Testing Redo:');
remote.pressRedo();

console.log('\\n☀️ Testing Good Morning Mode:');
remote.pressButton('6');

console.log('\\n📊 Command History Info:');
console.log(remote.getHistoryInfo());

console.log('\\n🔄 Testing Multiple Undos:');
remote.pressUndo();
remote.pressUndo();
console.log(remote.getHistoryInfo());`,
    
    example: `// Real Example: Text Editor with Undo/Redo
class TextDocument {
    constructor() {
        this.content = '';
        this.cursor = 0;
    }
    
    insertText(text, position = this.cursor) {
        this.content = this.content.slice(0, position) + text + this.content.slice(position);
        this.cursor = position + text.length;
        console.log(\`📝 Inserted "\${text}" at position \${position}\`);
        console.log(\`Current content: "\${this.content}"\`);
    }
    
    deleteText(length, position = this.cursor - length) {
        if (position < 0 || position >= this.content.length) return '';
        
        const deleted = this.content.slice(position, position + length);
        this.content = this.content.slice(0, position) + this.content.slice(position + length);
        this.cursor = position;
        console.log(\`🗑️ Deleted "\${deleted}" from position \${position}\`);
        console.log(\`Current content: "\${this.content}"\`);
        return deleted;
    }
    
    replaceText(oldText, newText) {
        const index = this.content.indexOf(oldText);
        if (index !== -1) {
            this.content = this.content.replace(oldText, newText);
            this.cursor = index + newText.length;
            console.log(\`🔄 Replaced "\${oldText}" with "\${newText}"\`);
            console.log(\`Current content: "\${this.content}"\`);
            return true;
        }
        return false;
    }
    
    getContent() {
        return this.content;
    }
    
    setCursor(position) {
        this.cursor = Math.max(0, Math.min(position, this.content.length));
    }
}

// Editor Commands
class InsertTextCommand extends Command {
    constructor(document, text, position) {
        super();
        this.document = document;
        this.text = text;
        this.position = position !== undefined ? position : document.cursor;
    }
    
    execute() {
        this.document.insertText(this.text, this.position);
    }
    
    undo() {
        this.document.deleteText(this.text.length, this.position);
    }
    
    getDescription() {
        return \`Insert "\${this.text}"\`;
    }
}

class DeleteTextCommand extends Command {
    constructor(document, length, position) {
        super();
        this.document = document;
        this.length = length;
        this.position = position !== undefined ? position : document.cursor - length;
        this.deletedText = '';
    }
    
    execute() {
        this.deletedText = this.document.deleteText(this.length, this.position);
    }
    
    undo() {
        this.document.insertText(this.deletedText, this.position);
    }
    
    getDescription() {
        return \`Delete \${this.length} characters\`;
    }
}

class ReplaceTextCommand extends Command {
    constructor(document, oldText, newText) {
        super();
        this.document = document;
        this.oldText = oldText;
        this.newText = newText;
        this.wasReplaced = false;
        this.position = -1;
    }
    
    execute() {
        this.position = this.document.content.indexOf(this.oldText);
        this.wasReplaced = this.document.replaceText(this.oldText, this.newText);
    }
    
    undo() {
        if (this.wasReplaced && this.position !== -1) {
            this.document.content = this.document.content.slice(0, this.position) + 
                                   this.oldText + 
                                   this.document.content.slice(this.position + this.newText.length);
            this.document.setCursor(this.position + this.oldText.length);
            console.log(\`🔄 Reverted "\${this.newText}" back to "\${this.oldText}"\`);
            console.log(\`Current content: "\${this.document.content}"\`);
        }
    }
    
    getDescription() {
        return \`Replace "\${this.oldText}" with "\${this.newText}"\`;
    }
}

// Text Editor with Command Pattern
class TextEditor {
    constructor() {
        this.document = new TextDocument();
        this.history = [];
        this.currentPosition = -1;
    }
    
    executeCommand(command) {
        // Remove any commands after current position (for redo functionality)
        this.history = this.history.slice(0, this.currentPosition + 1);
        
        // Execute the command
        command.execute();
        
        // Add to history
        this.history.push(command);
        this.currentPosition = this.history.length - 1;
        
        return this;
    }
    
    undo() {
        if (this.currentPosition < 0) {
            console.log('🚫 Nothing to undo');
            return this;
        }
        
        const command = this.history[this.currentPosition];
        console.log(\`↩️ Undoing: \${command.getDescription()}\`);
        command.undo();
        this.currentPosition--;
        
        return this;
    }
    
    redo() {
        if (this.currentPosition >= this.history.length - 1) {
            console.log('🚫 Nothing to redo');
            return this;
        }
        
        this.currentPosition++;
        const command = this.history[this.currentPosition];
        console.log(\`↪️ Redoing: \${command.getDescription()}\`);
        command.execute();
        
        return this;
    }
    
    // Convenience methods
    insertText(text, position) {
        return this.executeCommand(new InsertTextCommand(this.document, text, position));
    }
    
    deleteText(length, position) {
        return this.executeCommand(new DeleteTextCommand(this.document, length, position));
    }
    
    replaceText(oldText, newText) {
        return this.executeCommand(new ReplaceTextCommand(this.document, oldText, newText));
    }
    
    getContent() {
        return this.document.getContent();
    }
    
    getHistoryInfo() {
        return {
            totalCommands: this.history.length,
            currentPosition: this.currentPosition,
            canUndo: this.currentPosition >= 0,
            canRedo: this.currentPosition < this.history.length - 1
        };
    }
    
    getCommandHistory() {
        return this.history.map((command, index) => ({
            index,
            description: command.getDescription(),
            executed: index <= this.currentPosition
        }));
    }
}

// Usage Example
console.log('\\n=== Text Editor Command Pattern ===');

const editor = new TextEditor();

console.log('\\n📝 Creating a document:');
editor
    .insertText('Hello World')
    .insertText('!', 11)
    .insertText(' This is a test.', 12);

console.log('\\n🔍 Current content:', editor.getContent());

console.log('\\n🔄 Making some changes:');
editor.replaceText('Hello', 'Hi');
editor.insertText(' Amazing', 2);

console.log('\\n↩️ Testing undo operations:');
editor.undo(); // Undo insert "Amazing"
editor.undo(); // Undo replace "Hello" with "Hi"

console.log('\\n↪️ Testing redo operations:');
editor.redo(); // Redo replace
editor.redo(); // Redo insert "Amazing"

console.log('\\n📊 Command History:');
const history = editor.getCommandHistory();
history.forEach(item => {
    console.log(\`\${item.index + 1}. \${item.description} \${item.executed ? '✅' : '⏸️'}\`);
});

console.log('\\n🔍 Final content:', editor.getContent());
console.log('History info:', editor.getHistoryInfo());`,
    
    exercise: {
        title: 'Build a Drawing Application Command System',
        description: 'Create a command pattern for a drawing application that supports different drawing operations with full undo/redo functionality.',
        hint: 'Think about drawing operations like adding shapes, changing colors, moving objects. Each operation should be reversible and commands should store enough state information.',
        requirements: [
            'Create a Canvas class to hold drawing elements',
            'Implement commands for: AddShape, MoveShape, ChangeColor, DeleteShape',
            'Support different shape types (Circle, Rectangle, Line)',
            'Implement full undo/redo functionality',
            'Create composite commands for complex operations',
            'Track command history and execution state'
        ],
        starterCode: `// TODO: Implement Command pattern for drawing application

class Canvas {
    // Canvas that holds drawing elements
}

class Shape {
    // Base shape class
}

class Circle extends Shape {
    // Circle shape implementation
}

class Rectangle extends Shape {
    // Rectangle shape implementation
}

// Command classes
class DrawingCommand extends Command {
    // Base drawing command
}

class AddShapeCommand extends DrawingCommand {
    // Command to add a shape to canvas
}

class MoveShapeCommand extends DrawingCommand {
    // Command to move a shape
}

class ChangeColorCommand extends DrawingCommand {
    // Command to change shape color
}

class DrawingEditor {
    // Drawing application with command support
}

// Test your implementation:
const editor = new DrawingEditor();

editor.addShape(new Circle(50, 100, 25, 'red'));
editor.addShape(new Rectangle(200, 150, 60, 40, 'blue'));
editor.moveShape(0, 75, 125); // Move first shape
editor.changeColor(1, 'green'); // Change second shape color

editor.undo(); // Undo color change
editor.redo(); // Redo color change

console.log('Canvas state:', editor.getCanvasState());`,
        
        solution: `class Canvas {
    constructor() {
        this.shapes = [];
        this.nextId = 1;
    }
    
    addShape(shape) {
        shape.id = this.nextId++;
        this.shapes.push(shape);
        console.log(\`➕ Added \${shape.type} (ID: \${shape.id}) to canvas\`);
        return shape.id;
    }
    
    removeShape(id) {
        const index = this.shapes.findIndex(shape => shape.id === id);
        if (index !== -1) {
            const shape = this.shapes.splice(index, 1)[0];
            console.log(\`➖ Removed \${shape.type} (ID: \${shape.id}) from canvas\`);
            return shape;
        }
        return null;
    }
    
    getShape(id) {
        return this.shapes.find(shape => shape.id === id);
    }
    
    moveShape(id, newX, newY) {
        const shape = this.getShape(id);
        if (shape) {
            const oldPosition = { x: shape.x, y: shape.y };
            shape.x = newX;
            shape.y = newY;
            console.log(\`📦 Moved \${shape.type} (ID: \${id}) from (\${oldPosition.x}, \${oldPosition.y}) to (\${newX}, \${newY})\`);
            return oldPosition;
        }
        return null;
    }
    
    changeShapeColor(id, newColor) {
        const shape = this.getShape(id);
        if (shape) {
            const oldColor = shape.color;
            shape.color = newColor;
            console.log(\`🎨 Changed \${shape.type} (ID: \${id}) color from \${oldColor} to \${newColor}\`);
            return oldColor;
        }
        return null;
    }
    
    getState() {
        return this.shapes.map(shape => ({
            id: shape.id,
            type: shape.type,
            x: shape.x,
            y: shape.y,
            color: shape.color,
            ...shape.getSpecificProperties()
        }));
    }
    
    clear() {
        const shapesCount = this.shapes.length;
        this.shapes = [];
        console.log(\`🧹 Cleared canvas (\${shapesCount} shapes removed)\`);
        return shapesCount;
    }
}

class Shape {
    constructor(x, y, color = 'black') {
        this.x = x;
        this.y = y;
        this.color = color;
        this.id = null; // Set by canvas
    }
    
    getSpecificProperties() {
        return {}; // Override in subclasses
    }
    
    clone() {
        const cloned = Object.create(Object.getPrototypeOf(this));
        Object.assign(cloned, this);
        cloned.id = null; // Will be assigned by canvas
        return cloned;
    }
}

class Circle extends Shape {
    constructor(x, y, radius, color = 'black') {
        super(x, y, color);
        this.radius = radius;
        this.type = 'Circle';
    }
    
    getSpecificProperties() {
        return { radius: this.radius };
    }
    
    getArea() {
        return Math.PI * this.radius * this.radius;
    }
}

class Rectangle extends Shape {
    constructor(x, y, width, height, color = 'black') {
        super(x, y, color);
        this.width = width;
        this.height = height;
        this.type = 'Rectangle';
    }
    
    getSpecificProperties() {
        return { width: this.width, height: this.height };
    }
    
    getArea() {
        return this.width * this.height;
    }
}

class Line extends Shape {
    constructor(x1, y1, x2, y2, color = 'black') {
        super(x1, y1, color);
        this.x2 = x2;
        this.y2 = y2;
        this.type = 'Line';
    }
    
    getSpecificProperties() {
        return { x2: this.x2, y2: this.y2 };
    }
    
    getLength() {
        return Math.sqrt(Math.pow(this.x2 - this.x, 2) + Math.pow(this.y2 - this.y, 2));
    }
}

// Command Classes
class DrawingCommand extends Command {
    constructor(canvas) {
        super();
        this.canvas = canvas;
    }
}

class AddShapeCommand extends DrawingCommand {
    constructor(canvas, shape) {
        super(canvas);
        this.shape = shape;
        this.shapeId = null;
    }
    
    execute() {
        this.shapeId = this.canvas.addShape(this.shape);
    }
    
    undo() {
        if (this.shapeId) {
            this.canvas.removeShape(this.shapeId);
        }
    }
    
    getDescription() {
        return \`Add \${this.shape.type}\`;
    }
}

class RemoveShapeCommand extends DrawingCommand {
    constructor(canvas, shapeId) {
        super(canvas);
        this.shapeId = shapeId;
        this.removedShape = null;
    }
    
    execute() {
        this.removedShape = this.canvas.removeShape(this.shapeId);
    }
    
    undo() {
        if (this.removedShape) {
            this.canvas.addShape(this.removedShape);
        }
    }
    
    getDescription() {
        return \`Remove shape (ID: \${this.shapeId})\`;
    }
}

class MoveShapeCommand extends DrawingCommand {
    constructor(canvas, shapeId, newX, newY) {
        super(canvas);
        this.shapeId = shapeId;
        this.newX = newX;
        this.newY = newY;
        this.oldPosition = null;
    }
    
    execute() {
        this.oldPosition = this.canvas.moveShape(this.shapeId, this.newX, this.newY);
    }
    
    undo() {
        if (this.oldPosition) {
            this.canvas.moveShape(this.shapeId, this.oldPosition.x, this.oldPosition.y);
        }
    }
    
    getDescription() {
        return \`Move shape (ID: \${this.shapeId}) to (\${this.newX}, \${this.newY})\`;
    }
}

class ChangeColorCommand extends DrawingCommand {
    constructor(canvas, shapeId, newColor) {
        super(canvas);
        this.shapeId = shapeId;
        this.newColor = newColor;
        this.oldColor = null;
    }
    
    execute() {
        this.oldColor = this.canvas.changeShapeColor(this.shapeId, this.newColor);
    }
    
    undo() {
        if (this.oldColor) {
            this.canvas.changeShapeColor(this.shapeId, this.oldColor);
        }
    }
    
    getDescription() {
        return \`Change shape (ID: \${this.shapeId}) color to \${this.newColor}\`;
    }
}

class CompositeDrawingCommand extends DrawingCommand {
    constructor(canvas, commands, description) {
        super(canvas);
        this.commands = commands;
        this.description = description;
    }
    
    execute() {
        console.log(\`🎨 Executing composite: \${this.description}\`);
        this.commands.forEach(command => command.execute());
    }
    
    undo() {
        console.log(\`🎨 Undoing composite: \${this.description}\`);
        // Undo in reverse order
        for (let i = this.commands.length - 1; i >= 0; i--) {
            this.commands[i].undo();
        }
    }
    
    getDescription() {
        return this.description;
    }
}

class DrawingEditor {
    constructor() {
        this.canvas = new Canvas();
        this.commandHistory = [];
        this.currentPosition = -1;
    }
    
    executeCommand(command) {
        // Remove commands after current position (for redo)
        this.commandHistory = this.commandHistory.slice(0, this.currentPosition + 1);
        
        // Execute command
        command.execute();
        
        // Add to history
        this.commandHistory.push(command);
        this.currentPosition = this.commandHistory.length - 1;
        
        return this;
    }
    
    undo() {
        if (this.currentPosition < 0) {
            console.log('🚫 Nothing to undo');
            return this;
        }
        
        const command = this.commandHistory[this.currentPosition];
        console.log(\`↩️ Undoing: \${command.getDescription()}\`);
        command.undo();
        this.currentPosition--;
        
        return this;
    }
    
    redo() {
        if (this.currentPosition >= this.commandHistory.length - 1) {
            console.log('🚫 Nothing to redo');
            return this;
        }
        
        this.currentPosition++;
        const command = this.commandHistory[this.currentPosition];
        console.log(\`↪️ Redoing: \${command.getDescription()}\`);
        command.execute();
        
        return this;
    }
    
    // Convenience methods
    addShape(shape) {
        return this.executeCommand(new AddShapeCommand(this.canvas, shape));
    }
    
    removeShape(shapeId) {
        return this.executeCommand(new RemoveShapeCommand(this.canvas, shapeId));
    }
    
    moveShape(shapeId, x, y) {
        return this.executeCommand(new MoveShapeCommand(this.canvas, shapeId, x, y));
    }
    
    changeColor(shapeId, color) {
        return this.executeCommand(new ChangeColorCommand(this.canvas, shapeId, color));
    }
    
    // Composite operations
    duplicateShape(shapeId, offsetX = 20, offsetY = 20) {
        const shape = this.canvas.getShape(shapeId);
        if (shape) {
            const cloned = shape.clone();
            cloned.x += offsetX;
            cloned.y += offsetY;
            
            const commands = [
                new AddShapeCommand(this.canvas, cloned)
            ];
            
            return this.executeCommand(
                new CompositeDrawingCommand(this.canvas, commands, \`Duplicate \${shape.type}\`)
            );
        }
        return this;
    }
    
    createShapeGroup(shapeIds, groupColor) {
        const commands = shapeIds.map(id => 
            new ChangeColorCommand(this.canvas, id, groupColor)
        );
        
        return this.executeCommand(
            new CompositeDrawingCommand(this.canvas, commands, \`Group shapes with color \${groupColor}\`)
        );
    }
    
    getCanvasState() {
        return this.canvas.getState();
    }
    
    getHistoryInfo() {
        return {
            totalCommands: this.commandHistory.length,
            currentPosition: this.currentPosition,
            canUndo: this.currentPosition >= 0,
            canRedo: this.currentPosition < this.commandHistory.length - 1
        };
    }
    
    clearCanvas() {
        const shapesCount = this.canvas.clear();
        this.commandHistory = [];
        this.currentPosition = -1;
        return shapesCount;
    }
}`
    }
};
