// Abstract Factory Pattern - Complete Implementation

window.AbstractFactoryPattern = {
    name: 'Abstract Factory',
    category: 'creational',
    difficulty: 'Advanced',
    intent: 'Provide an interface for creating families of related or dependent objects without specifying their concrete classes.',
    problem: 'When you need to create multiple related objects that belong to different families, direct instantiation leads to tight coupling and makes it difficult to switch between families.',
    solution: 'Define abstract factory interface that declares methods for creating each type of object. Concrete factories implement these methods to create objects of a specific family.',
    useCases: [
        'Cross-platform UI components (Windows, Mac, Linux)',
        'Database drivers for different vendors',
        'Game themes and skins',
        'Multiple payment gateways',
        'Different rendering engines',
        'Multi-tenant applications'
    ],
    implementations: {
        javascript: `// Abstract Factory Pattern - UI Theme Example

// Abstract Product Interfaces
class Button {
    render() {
        throw new Error('render method must be implemented');
    }
    
    onClick() {
        throw new Error('onClick method must be implemented');
    }
}

class TextField {
    render() {
        throw new Error('render method must be implemented');
    }
    
    getValue() {
        throw new Error('getValue method must be implemented');
    }
}

class Checkbox {
    render() {
        throw new Error('render method must be implemented');
    }
    
    isChecked() {
        throw new Error('isChecked method must be implemented');
    }
}

// Concrete Products - Dark Theme Family
class DarkButton extends Button {
    render() {
        return {
            element: 'button',
            style: {
                backgroundColor: '#2d3748',
                color: '#e2e8f0',
                border: '1px solid #4a5568',
                borderRadius: '6px',
                padding: '8px 16px'
            },
            content: 'Dark Button'
        };
    }
    
    onClick() {
        console.log('🌙 Dark button clicked!');
        return 'dark-button-action';
    }
}

class DarkTextField extends TextField {
    constructor() {
        super();
        this.value = '';
    }
    
    render() {
        return {
            element: 'input',
            type: 'text',
            style: {
                backgroundColor: '#1a202c',
                color: '#e2e8f0',
                border: '1px solid #4a5568',
                borderRadius: '4px',
                padding: '8px 12px'
            },
            placeholder: 'Dark theme input...'
        };
    }
    
    getValue() {
        return this.value;
    }
}

class DarkCheckbox extends Checkbox {
    constructor() {
        super();
        this.checked = false;
    }
    
    render() {
        return {
            element: 'input',
            type: 'checkbox',
            style: {
                accentColor: '#4299e1',
                transform: 'scale(1.2)'
            },
            checked: this.checked
        };
    }
    
    isChecked() {
        return this.checked;
    }
}

// Concrete Products - Light Theme Family
class LightButton extends Button {
    render() {
        return {
            element: 'button',
            style: {
                backgroundColor: '#ffffff',
                color: '#2d3748',
                border: '1px solid #e2e8f0',
                borderRadius: '6px',
                padding: '8px 16px',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
            },
            content: 'Light Button'
        };
    }
    
    onClick() {
        console.log('☀️ Light button clicked!');
        return 'light-button-action';
    }
}

class LightTextField extends TextField {
    constructor() {
        super();
        this.value = '';
    }
    
    render() {
        return {
            element: 'input',
            type: 'text',
            style: {
                backgroundColor: '#ffffff',
                color: '#2d3748',
                border: '1px solid #e2e8f0',
                borderRadius: '4px',
                padding: '8px 12px'
            },
            placeholder: 'Light theme input...'
        };
    }
    
    getValue() {
        return this.value;
    }
}

class LightCheckbox extends Checkbox {
    constructor() {
        super();
        this.checked = false;
    }
    
    render() {
        return {
            element: 'input',
            type: 'checkbox',
            style: {
                accentColor: '#3182ce',
                transform: 'scale(1.2)'
            },
            checked: this.checked
        };
    }
    
    isChecked() {
        return this.checked;
    }
}

// Abstract Factory
class UIFactory {
    createButton() {
        throw new Error('createButton method must be implemented');
    }
    
    createTextField() {
        throw new Error('createTextField method must be implemented');
    }
    
    createCheckbox() {
        throw new Error('createCheckbox method must be implemented');
    }
}

// Concrete Factories
class DarkThemeFactory extends UIFactory {
    createButton() {
        return new DarkButton();
    }
    
    createTextField() {
        return new DarkTextField();
    }
    
    createCheckbox() {
        return new DarkCheckbox();
    }
}

class LightThemeFactory extends UIFactory {
    createButton() {
        return new LightButton();
    }
    
    createTextField() {
        return new LightTextField();
    }
    
    createCheckbox() {
        return new LightCheckbox();
    }
}

// Client Application
class Application {
    constructor(factory) {
        this.factory = factory;
        this.components = {};
    }
    
    createUI() {
        this.components.button = this.factory.createButton();
        this.components.textField = this.factory.createTextField();
        this.components.checkbox = this.factory.createCheckbox();
        return this;
    }
    
    renderUI() {
        console.log('🎨 Rendering UI Components:');
        console.log('Button:', this.components.button.render());
        console.log('TextField:', this.components.textField.render());
        console.log('Checkbox:', this.components.checkbox.render());
        return this;
    }
    
    simulateInteraction() {
        console.log('👆 Simulating user interactions:');
        this.components.button.onClick();
        console.log('TextField value:', this.components.textField.getValue());
        console.log('Checkbox checked:', this.components.checkbox.isChecked());
        return this;
    }
    
    switchTheme(newFactory) {
        console.log('🔄 Switching theme...');
        this.factory = newFactory;
        return this.createUI().renderUI();
    }
}

// Usage
const darkFactory = new DarkThemeFactory();
const lightFactory = new LightThemeFactory();

const app = new Application(darkFactory);
app.createUI().renderUI().simulateInteraction();

app.switchTheme(lightFactory).simulateInteraction();`,

        python: `from abc import ABC, abstractmethod

# Abstract Product Interfaces
class Button(ABC):
    @abstractmethod
    def render(self):
        pass
    
    @abstractmethod
    def onClick(self):
        pass

class TextField(ABC):
    @abstractmethod
    def render(self):
        pass
    
    @abstractmethod
    def getValue(self):
        pass

class Checkbox(ABC):
    @abstractmethod
    def render(self):
        pass
    
    @abstractmethod
    def isChecked(self):
        pass

# Concrete Products - Dark Theme Family
class DarkButton(Button):
    def render(self):
        return {
            'element': 'button',
            'style': {
                'backgroundColor': '#2d3748',
                'color': '#e2e8f0',
                'border': '1px solid #4a5568',
                'borderRadius': '6px',
                'padding': '8px 16px'
            },
            'content': 'Dark Button'
        }
    
    def onClick(self):
        print('🌙 Dark button clicked!')
        return 'dark-button-action'

class DarkTextField(TextField):
    def __init__(self):
        self.value = ''
    
    def render(self):
        return {
            'element': 'input',
            'type': 'text',
            'style': {
                'backgroundColor': '#1a202c',
                'color': '#e2e8f0',
                'border': '1px solid #4a5568',
                'borderRadius': '4px',
                'padding': '8px 12px'
            },
            'placeholder': 'Dark theme input...'
        }
    
    def getValue(self):
        return self.value

class DarkCheckbox(Checkbox):
    def __init__(self):
        self.checked = False
    
    def render(self):
        return {
            'element': 'input',
            'type': 'checkbox',
            'style': {
                'accentColor': '#4299e1',
                'transform': 'scale(1.2)'
            },
            'checked': self.checked
        }
    
    def isChecked(self):
        return self.checked

# Concrete Products - Light Theme Family
class LightButton(Button):
    def render(self):
        return {
            'element': 'button',
            'style': {
                'backgroundColor': '#ffffff',
                'color': '#2d3748',
                'border': '1px solid #e2e8f0',
                'borderRadius': '6px',
                'padding': '8px 16px',
                'boxShadow': '0 1px 3px rgba(0,0,0,0.1)'
            },
            'content': 'Light Button'
        }
    
    def onClick(self):
        print('☀️ Light button clicked!')
        return 'light-button-action'

class LightTextField(TextField):
    def __init__(self):
        self.value = ''
    
    def render(self):
        return {
            'element': 'input',
            'type': 'text',
            'style': {
                'backgroundColor': '#ffffff',
                'color': '#2d3748',
                'border': '1px solid #e2e8f0',
                'borderRadius': '4px',
                'padding': '8px 12px'
            },
            'placeholder': 'Light theme input...'
        }
    
    def getValue(self):
        return self.value

class LightCheckbox(Checkbox):
    def __init__(self):
        self.checked = False
    
    def render(self):
        return {
            'element': 'input',
            'type': 'checkbox',
            'style': {
                'accentColor': '#3182ce',
                'transform': 'scale(1.2)'
            },
            'checked': self.checked
        }
    
    def isChecked(self):
        return self.checked

# Abstract Factory
class UIFactory(ABC):
    @abstractmethod
    def createButton(self):
        pass
    
    @abstractmethod
    def createTextField(self):
        pass
    
    @abstractmethod
    def createCheckbox(self):
        pass

# Concrete Factories
class DarkThemeFactory(UIFactory):
    def createButton(self):
        return DarkButton()
    
    def createTextField(self):
        return DarkTextField()
    
    def createCheckbox(self):
        return DarkCheckbox()

class LightThemeFactory(UIFactory):
    def createButton(self):
        return LightButton()
    
    def createTextField(self):
        return LightTextField()
    
    def createCheckbox(self):
        return LightCheckbox()

# Client Application
class Application:
    def __init__(self, factory):
        self.factory = factory
        self.components = {}
    
    def createUI(self):
        self.components['button'] = self.factory.createButton()
        self.components['textField'] = self.factory.createTextField()
        self.components['checkbox'] = self.factory.createCheckbox()
        return self
    
    def renderUI(self):
        print('🎨 Rendering UI Components:')
        print('Button:', self.components['button'].render())
        print('TextField:', self.components['textField'].render())
        print('Checkbox:', self.components['checkbox'].render())
        return self
    
    def simulateInteraction(self):
        print('👆 Simulating user interactions:')
        self.components['button'].onClick()
        print('TextField value:', self.components['textField'].getValue())
        print('Checkbox checked:', self.components['checkbox'].isChecked())
        return self
    
    def switchTheme(self, newFactory):
        print('🔄 Switching theme...')
        self.factory = newFactory
        return self.createUI().renderUI()

# Usage
darkFactory = DarkThemeFactory()
lightFactory = LightThemeFactory()

app = Application(darkFactory)
app.createUI().renderUI().simulateInteraction()

app.switchTheme(lightFactory).simulateInteraction()`,

        java: `// Abstract Product Interfaces
public abstract class Button {
    public abstract Map<String, Object> render();
    public abstract String onClick();
}

public abstract class TextField {
    public abstract Map<String, Object> render();
    public abstract String getValue();
}

public abstract class Checkbox {
    public abstract Map<String, Object> render();
    public abstract boolean isChecked();
}

// Concrete Products - Dark Theme Family
public class DarkButton extends Button {
    @Override
    public Map<String, Object> render() {
        Map<String, Object> style = new HashMap<>();
        style.put("backgroundColor", "#2d3748");
        style.put("color", "#e2e8f0");
        style.put("border", "1px solid #4a5568");
        style.put("borderRadius", "6px");
        style.put("padding", "8px 16px");
        
        Map<String, Object> result = new HashMap<>();
        result.put("element", "button");
        result.put("style", style);
        result.put("content", "Dark Button");
        return result;
    }
    
    @Override
    public String onClick() {
        System.out.println("🌙 Dark button clicked!");
        return "dark-button-action";
    }
}

public class DarkTextField extends TextField {
    private String value = "";
    
    @Override
    public Map<String, Object> render() {
        Map<String, Object> style = new HashMap<>();
        style.put("backgroundColor", "#1a202c");
        style.put("color", "#e2e8f0");
        style.put("border", "1px solid #4a5568");
        style.put("borderRadius", "4px");
        style.put("padding", "8px 12px");
        
        Map<String, Object> result = new HashMap<>();
        result.put("element", "input");
        result.put("type", "text");
        result.put("style", style);
        result.put("placeholder", "Dark theme input...");
        return result;
    }
    
    @Override
    public String getValue() {
        return value;
    }
}

public class DarkCheckbox extends Checkbox {
    private boolean checked = false;
    
    @Override
    public Map<String, Object> render() {
        Map<String, Object> style = new HashMap<>();
        style.put("accentColor", "#4299e1");
        style.put("transform", "scale(1.2)");
        
        Map<String, Object> result = new HashMap<>();
        result.put("element", "input");
        result.put("type", "checkbox");
        result.put("style", style);
        result.put("checked", checked);
        return result;
    }
    
    @Override
    public boolean isChecked() {
        return checked;
    }
}

// Concrete Products - Light Theme Family
public class LightButton extends Button {
    @Override
    public Map<String, Object> render() {
        Map<String, Object> style = new HashMap<>();
        style.put("backgroundColor", "#ffffff");
        style.put("color", "#2d3748");
        style.put("border", "1px solid #e2e8f0");
        style.put("borderRadius", "6px");
        style.put("padding", "8px 16px");
        style.put("boxShadow", "0 1px 3px rgba(0,0,0,0.1)");
        
        Map<String, Object> result = new HashMap<>();
        result.put("element", "button");
        result.put("style", style);
        result.put("content", "Light Button");
        return result;
    }
    
    @Override
    public String onClick() {
        System.out.println("☀️ Light button clicked!");
        return "light-button-action";
    }
}

public class LightTextField extends TextField {
    private String value = "";
    
    @Override
    public Map<String, Object> render() {
        Map<String, Object> style = new HashMap<>();
        style.put("backgroundColor", "#ffffff");
        style.put("color", "#2d3748");
        style.put("border", "1px solid #e2e8f0");
        style.put("borderRadius", "4px");
        style.put("padding", "8px 12px");
        
        Map<String, Object> result = new HashMap<>();
        result.put("element", "input");
        result.put("type", "text");
        result.put("style", style);
        result.put("placeholder", "Light theme input...");
        return result;
    }
    
    @Override
    public String getValue() {
        return value;
    }
}

public class LightCheckbox extends Checkbox {
    private boolean checked = false;
    
    @Override
    public Map<String, Object> render() {
        Map<String, Object> style = new HashMap<>();
        style.put("accentColor", "#3182ce");
        style.put("transform", "scale(1.2)");
        
        Map<String, Object> result = new HashMap<>();
        result.put("element", "input");
        result.put("type", "checkbox");
        result.put("style", style);
        result.put("checked", checked);
        return result;
    }
    
    @Override
    public boolean isChecked() {
        return checked;
    }
}

// Abstract Factory
public abstract class UIFactory {
    public abstract Button createButton();
    public abstract TextField createTextField();
    public abstract Checkbox createCheckbox();
}

// Concrete Factories
public class DarkThemeFactory extends UIFactory {
    @Override
    public Button createButton() {
        return new DarkButton();
    }
    
    @Override
    public TextField createTextField() {
        return new DarkTextField();
    }
    
    @Override
    public Checkbox createCheckbox() {
        return new DarkCheckbox();
    }
}

public class LightThemeFactory extends UIFactory {
    @Override
    public Button createButton() {
        return new LightButton();
    }
    
    @Override
    public TextField createTextField() {
        return new LightTextField();
    }
    
    @Override
    public Checkbox createCheckbox() {
        return new LightCheckbox();
    }
}

// Client Application
public class Application {
    private UIFactory factory;
    private Map<String, Object> components;
    
    public Application(UIFactory factory) {
        this.factory = factory;
        this.components = new HashMap<>();
    }
    
    public Application createUI() {
        components.put("button", factory.createButton());
        components.put("textField", factory.createTextField());
        components.put("checkbox", factory.createCheckbox());
        return this;
    }
    
    public Application renderUI() {
        System.out.println("🎨 Rendering UI Components:");
        System.out.println("Button: " + ((Button) components.get("button")).render());
        System.out.println("TextField: " + ((TextField) components.get("textField")).render());
        System.out.println("Checkbox: " + ((Checkbox) components.get("checkbox")).render());
        return this;
    }
    
    public Application simulateInteraction() {
        System.out.println("👆 Simulating user interactions:");
        ((Button) components.get("button")).onClick();
        System.out.println("TextField value: " + ((TextField) components.get("textField")).getValue());
        System.out.println("Checkbox checked: " + ((Checkbox) components.get("checkbox")).isChecked());
        return this;
    }
    
    public Application switchTheme(UIFactory newFactory) {
        System.out.println("🔄 Switching theme...");
        this.factory = newFactory;
        return createUI().renderUI();
    }
}

// Usage
UIFactory darkFactory = new DarkThemeFactory();
UIFactory lightFactory = new LightThemeFactory();

Application app = new Application(darkFactory);
app.createUI().renderUI().simulateInteraction();

app.switchTheme(lightFactory).simulateInteraction();`,

        typescript: `// Abstract Product Interfaces
interface Button {
    render(): any;
    onClick(): string;
}

interface TextField {
    render(): any;
    getValue(): string;
}

interface Checkbox {
    render(): any;
    isChecked(): boolean;
}

// Concrete Products - Dark Theme Family
class DarkButton implements Button {
    render() {
        return {
            element: 'button',
            style: {
                backgroundColor: '#2d3748',
                color: '#e2e8f0',
                border: '1px solid #4a5568',
                borderRadius: '6px',
                padding: '8px 16px'
            },
            content: 'Dark Button'
        };
    }
    
    onClick(): string {
        console.log('🌙 Dark button clicked!');
        return 'dark-button-action';
    }
}

class DarkTextField implements TextField {
    private value: string = '';
    
    render() {
        return {
            element: 'input',
            type: 'text',
            style: {
                backgroundColor: '#1a202c',
                color: '#e2e8f0',
                border: '1px solid #4a5568',
                borderRadius: '4px',
                padding: '8px 12px'
            },
            placeholder: 'Dark theme input...'
        };
    }
    
    getValue(): string {
        return this.value;
    }
}

class DarkCheckbox implements Checkbox {
    private checked: boolean = false;
    
    render() {
        return {
            element: 'input',
            type: 'checkbox',
            style: {
                accentColor: '#4299e1',
                transform: 'scale(1.2)'
            },
            checked: this.checked
        };
    }
    
    isChecked(): boolean {
        return this.checked;
    }
}

// Concrete Products - Light Theme Family
class LightButton implements Button {
    render() {
        return {
            element: 'button',
            style: {
                backgroundColor: '#ffffff',
                color: '#2d3748',
                border: '1px solid #e2e8f0',
                borderRadius: '6px',
                padding: '8px 16px',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
            },
            content: 'Light Button'
        };
    }
    
    onClick(): string {
        console.log('☀️ Light button clicked!');
        return 'light-button-action';
    }
}

class LightTextField implements TextField {
    private value: string = '';
    
    render() {
        return {
            element: 'input',
            type: 'text',
            style: {
                backgroundColor: '#ffffff',
                color: '#2d3748',
                border: '1px solid #e2e8f0',
                borderRadius: '4px',
                padding: '8px 12px'
            },
            placeholder: 'Light theme input...'
        };
    }
    
    getValue(): string {
        return this.value;
    }
}

class LightCheckbox implements Checkbox {
    private checked: boolean = false;
    
    render() {
        return {
            element: 'input',
            type: 'checkbox',
            style: {
                accentColor: '#3182ce',
                transform: 'scale(1.2)'
            },
            checked: this.checked
        };
    }
    
    isChecked(): boolean {
        return this.checked;
    }
}

// Abstract Factory
interface UIFactory {
    createButton(): Button;
    createTextField(): TextField;
    createCheckbox(): Checkbox;
}

// Concrete Factories
class DarkThemeFactory implements UIFactory {
    createButton(): Button {
        return new DarkButton();
    }
    
    createTextField(): TextField {
        return new DarkTextField();
    }
    
    createCheckbox(): Checkbox {
        return new DarkCheckbox();
    }
}

class LightThemeFactory implements UIFactory {
    createButton(): Button {
        return new LightButton();
    }
    
    createTextField(): TextField {
        return new LightTextField();
    }
    
    createCheckbox(): Checkbox {
        return new LightCheckbox();
    }
}

// Client Application
class Application {
    private factory: UIFactory;
    private components: { [key: string]: any } = {};
    
    constructor(factory: UIFactory) {
        this.factory = factory;
    }
    
    createUI(): Application {
        this.components.button = this.factory.createButton();
        this.components.textField = this.factory.createTextField();
        this.components.checkbox = this.factory.createCheckbox();
        return this;
    }
    
    renderUI(): Application {
        console.log('🎨 Rendering UI Components:');
        console.log('Button:', this.components.button.render());
        console.log('TextField:', this.components.textField.render());
        console.log('Checkbox:', this.components.checkbox.render());
        return this;
    }
    
    simulateInteraction(): Application {
        console.log('👆 Simulating user interactions:');
        this.components.button.onClick();
        console.log('TextField value:', this.components.textField.getValue());
        console.log('Checkbox checked:', this.components.checkbox.isChecked());
        return this;
    }
    
    switchTheme(newFactory: UIFactory): Application {
        console.log('🔄 Switching theme...');
        this.factory = newFactory;
        return this.createUI().renderUI();
    }
}

// Usage
const darkFactory: UIFactory = new DarkThemeFactory();
const lightFactory: UIFactory = new LightThemeFactory();

const app: Application = new Application(darkFactory);
app.createUI().renderUI().simulateInteraction();

app.switchTheme(lightFactory).simulateInteraction();`
    },
    realWorldExamples: [
        {
            title: 'Cross-Platform GUI Framework',
            description: 'Creating UI components for different operating systems',
            code: `// Cross-Platform GUI Framework
class Button {
    render() { throw new Error('Must implement'); }
    click() { throw new Error('Must implement'); }
}

class Menu {
    render() { throw new Error('Must implement'); }
    addItem(item) { throw new Error('Must implement'); }
}

class Dialog {
    render() { throw new Error('Must implement'); }
    show() { throw new Error('Must implement'); }
    close() { throw new Error('Must implement'); }
}

// Windows Family
class WindowsButton extends Button {
    render() {
        return { style: 'Windows button with blue theme', appearance: 'Classic Windows look' };
    }
    
    click() {
        console.log('🪟 Windows button clicked');
    }
}

class WindowsMenu extends Menu {
    constructor() {
        super();
        this.items = [];
    }
    
    render() {
        return { style: 'Windows menu bar', items: this.items };
    }
    
    addItem(item) {
        this.items.push(item);
        return this;
    }
}

class WindowsDialog extends Dialog {
    constructor(title) {
        super();
        this.title = title;
        this.isVisible = false;
    }
    
    render() {
        return {
            style: 'Windows dialog box',
            appearance: 'Standard Windows dialog',
            titleBar: '🪟 ' + this.title,
            buttons: ['OK', 'Cancel'],
            animation: 'Windows fade effect'
        };
    }
    
    show() {
        this.isVisible = true;
        console.log(\`🪟 Windows dialog '\${this.title}' displayed\`);
        return this;
    }
    
    close() {
        this.isVisible = false;
        console.log(\`🪟 Windows dialog '\${this.title}' closed\`);
        return this;
    }
}

// Mac Family
class MacButton extends Button {
    render() {
        return { style: 'Mac button with rounded corners', appearance: 'Modern macOS look' };
    }
    
    click() {
        console.log('🍎 Mac button clicked');
    }
}

class MacMenu extends Menu {
    constructor() {
        super();
        this.items = [];
    }
    
    render() {
        return { style: 'Mac menu bar', items: this.items };
    }
    
    addItem(item) {
        this.items.push(item);
        return this;
    }
}

class MacDialog extends Dialog {
    constructor(title) {
        super();
        this.title = title;
        this.isVisible = false;
    }
    
    render() {
        return {
            style: 'Mac dialog box',
            appearance: 'Modern macOS dialog',
            titleBar: '🍎 ' + this.title,
            buttons: ['OK', 'Cancel'],
            animation: 'Mac slide effect'
        };
    }
    
    show() {
        this.isVisible = true;
        console.log(\`🍎 Mac dialog '\${this.title}' displayed\`);
        return this;
    }
    
    close() {
        this.isVisible = false;
        console.log(\`🍎 Mac dialog '\${this.title}' closed\`);
        return this;
    }
}

// Abstract Factory
class GUIFactory {
    createButton() { throw new Error('createButton must be implemented'); }
    createMenu() { throw new Error('createMenu must be implemented'); }
    createDialog(title) { throw new Error('createDialog must be implemented'); }
}

// Concrete Factories
class WindowsFactory extends GUIFactory {
    createButton() { return new WindowsButton(); }
    createMenu() { return new WindowsMenu(); }
    createDialog(title) { return new WindowsDialog(title); }
}

class MacFactory extends GUIFactory {
    createButton() { return new MacButton(); }
    createMenu() { return new MacMenu(); }
    createDialog(title) { return new MacDialog(title); }
}

// Application Client
class Application {
    constructor(factory) {
        this.factory = factory;
        this.components = {};
    }
    
    createInterface() {
        this.components.button = this.factory.createButton();
        this.components.menu = this.factory.createMenu();
        this.components.dialog = this.factory.createDialog('Settings');
        
        this.components.menu
            .addItem('File')
            .addItem('Edit')
            .addItem('View')
            .addItem('Help');
        
        return this;
    }
    
    renderInterface() {
        console.log('🖥️ Rendering GUI Components:');
        console.log('Button:', this.components.button.render());
        console.log('Menu:', this.components.menu.render());
        console.log('Dialog:', this.components.dialog.render());
        return this;
    }
    
    simulateUserInteraction() {
        console.log('👆 Simulating user interactions:');
        this.components.button.click();
        this.components.dialog.show().close();
        return this;
    }
    
    switchOS(newFactory) {
        console.log('🔄 Switching operating system theme...');
        this.factory = newFactory;
        return this.createInterface().renderInterface();
    }
}

// Usage
const windowsFactory = new WindowsFactory();
const macFactory = new MacFactory();

const app = new Application(windowsFactory);
app.createInterface().renderInterface().simulateUserInteraction();

app.switchOS(macFactory).simulateUserInteraction();`
        },
        {
            title: 'Database Connection Factory',
            description: 'Creating database connections for different vendors',
            code: `// Database Connection Factory
class Connection {
    connect() { throw new Error('Must implement'); }
    query(sql) { throw new Error('Must implement'); }
    close() { throw new Error('Must implement'); }
}

class Statement {
    execute(sql) { throw new Error('Must implement'); }
    getResultSet() { throw new Error('Must implement'); }
}

class ResultSet {
    next() { throw new Error('Must implement'); }
    getString(column) { throw new Error('Must implement'); }
    getInt(column) { throw new Error('Must implement'); }
}

// MySQL Family
class MySQLConnection extends Connection {
    connect() {
        console.log('🐬 Connecting to MySQL database...');
        return { status: 'connected', database: 'mysql' };
    }
    
    query(sql) {
        console.log(\`🐬 MySQL executing: \${sql}\`);
        return { rows: [], affected: 0 };
    }
    
    close() {
        console.log('🐬 MySQL connection closed');
    }
}

class MySQLStatement extends Statement {
    execute(sql) {
        console.log(\`🐬 MySQL statement: \${sql}\`);
        return true;
    }
    
    getResultSet() {
        return new MySQLResultSet();
    }
}

class MySQLResultSet extends ResultSet {
    constructor() {
        super();
        this.data = [
            { id: 1, name: 'John', age: 30 },
            { id: 2, name: 'Jane', age: 25 }
        ];
        this.currentIndex = -1;
    }
    
    next() {
        this.currentIndex++;
        return this.currentIndex < this.data.length;
    }
    
    getString(column) {
        return this.data[this.currentIndex][column];
    }
    
    getInt(column) {
        return this.data[this.currentIndex][column];
    }
}

// PostgreSQL Family
class PostgreSQLConnection extends Connection {
    connect() {
        console.log('🐘 Connecting to PostgreSQL database...');
        return { status: 'connected', database: 'postgresql' };
    }
    
    query(sql) {
        console.log(\`🐘 PostgreSQL executing: \${sql}\`);
        return { rows: [], affected: 0 };
    }
    
    close() {
        console.log('🐘 PostgreSQL connection closed');
    }
}

class PostgreSQLStatement extends Statement {
    execute(sql) {
        console.log(\`🐘 PostgreSQL statement: \${sql}\`);
        return true;
    }
    
    getResultSet() {
        return new PostgreSQLResultSet();
    }
}

class PostgreSQLResultSet extends ResultSet {
    constructor() {
        super();
        this.data = [
            { id: 1, name: 'Alice', age: 28 },
            { id: 2, name: 'Bob', age: 32 }
        ];
        this.currentIndex = -1;
    }
    
    next() {
        this.currentIndex++;
        return this.currentIndex < this.data.length;
    }
    
    getString(column) {
        return this.data[this.currentIndex][column];
    }
    
    getInt(column) {
        return this.data[this.currentIndex][column];
    }
}

// Abstract Factory
class DatabaseFactory {
    createConnection() { throw new Error('createConnection must be implemented'); }
    createStatement() { throw new Error('createStatement must be implemented'); }
    createResultSet() { throw new Error('createResultSet must be implemented'); }
}

// Concrete Factories
class MySQLFactory extends DatabaseFactory {
    createConnection() { return new MySQLConnection(); }
    createStatement() { return new MySQLStatement(); }
    createResultSet() { return new MySQLResultSet(); }
}

class PostgreSQLFactory extends DatabaseFactory {
    createConnection() { return new PostgreSQLConnection(); }
    createStatement() { return new PostgreSQLStatement(); }
    createResultSet() { return new PostgreSQLResultSet(); }
}

// Database Client
class DatabaseClient {
    constructor(factory) {
        this.factory = factory;
        this.connection = null;
        this.statement = null;
    }
    
    connect() {
        this.connection = this.factory.createConnection();
        this.statement = this.factory.createStatement();
        this.connection.connect();
        return this;
    }
    
    executeQuery(sql) {
        console.log('🔍 Executing query...');
        this.statement.execute(sql);
        const resultSet = this.statement.getResultSet();
        
        while (resultSet.next()) {
            console.log(\`ID: \${resultSet.getInt('id')}, Name: \${resultSet.getString('name')}, Age: \${resultSet.getInt('age')}\`);
        }
        
        return this;
    }
    
    close() {
        if (this.connection) {
            this.connection.close();
        }
        return this;
    }
    
    switchDatabase(newFactory) {
        console.log('🔄 Switching database...');
        this.factory = newFactory;
        return this;
    }
}

// Usage
const mysqlFactory = new MySQLFactory();
const postgresFactory = new PostgreSQLFactory();

const client = new DatabaseClient(mysqlFactory);
client.connect().executeQuery('SELECT * FROM users').close();

client.switchDatabase(postgresFactory).connect().executeQuery('SELECT * FROM users').close();`
        }
    ],
    exercise: {
        title: 'Build a Cross-Platform GUI Factory',
        description: 'Create an abstract factory for building GUI components that work across different operating systems.',
        hint: 'Think about what GUI components are common across platforms and how they might differ in appearance and behavior.',
        requirements: [
            'Create abstract interfaces for Button, Menu, and Dialog',
            'Implement concrete classes for Windows and Mac families',
            'Create an abstract GUIFactory interface',
            'Implement concrete factories for each platform',
            'Create a client application that can switch between platforms',
            'Demonstrate the creation and interaction of components'
        ],
        starterCode: `// TODO: Create abstract interfaces
class Button {
    render() { throw new Error('Must implement'); }
    click() { throw new Error('Must implement'); }
}

class Menu {
    render() { throw new Error('Must implement'); }
    addItem(item) { throw new Error('Must implement'); }
}

class Dialog {
    render() { throw new Error('Must implement'); }
    show() { throw new Error('Must implement'); }
    close() { throw new Error('Must implement'); }
}

// TODO: Create Windows family classes
class WindowsButton extends Button {
    // TODO: Implement Windows button
}

class WindowsMenu extends Menu {
    // TODO: Implement Windows menu
}

class WindowsDialog extends Dialog {
    // TODO: Implement Windows dialog
}

// TODO: Create Mac family classes
class MacButton extends Button {
    // TODO: Implement Mac button
}

class MacMenu extends Menu {
    // TODO: Implement Mac menu
}

class MacDialog extends Dialog {
    // TODO: Implement Mac dialog
}

// TODO: Create abstract factory
class GUIFactory {
    createButton() { throw new Error('Must implement'); }
    createMenu() { throw new Error('Must implement'); }
    createDialog(title) { throw new Error('Must implement'); }
}

// TODO: Create concrete factories
class WindowsFactory extends GUIFactory {
    // TODO: Implement Windows factory
}

class MacFactory extends GUIFactory {
    // TODO: Implement Mac factory
}

// TODO: Create client application
class Application {
    constructor(factory) {
        this.factory = factory;
        this.components = {};
    }
    
    createInterface() {
        // TODO: Create components using factory
    }
    
    renderInterface() {
        // TODO: Render all components
    }
    
    simulateInteraction() {
        // TODO: Simulate user interactions
    }
    
    switchPlatform(newFactory) {
        // TODO: Switch to new platform
    }
}

// Test your implementation
const windowsFactory = new WindowsFactory();
const macFactory = new MacFactory();

const app = new Application(windowsFactory);
app.createInterface().renderInterface().simulateInteraction();

app.switchPlatform(macFactory).simulateInteraction();`,
        
        solution: `// Abstract interfaces
class Button {
    render() { throw new Error('Must implement'); }
    click() { throw new Error('Must implement'); }
}

class Menu {
    render() { throw new Error('Must implement'); }
    addItem(item) { throw new Error('Must implement'); }
}

class Dialog {
    render() { throw new Error('Must implement'); }
    show() { throw new Error('Must implement'); }
    close() { throw new Error('Must implement'); }
}

// Windows family classes
class WindowsButton extends Button {
    render() {
        return { style: 'Windows button with blue theme', appearance: 'Classic Windows look' };
    }
    
    click() {
        console.log('🪟 Windows button clicked');
    }
}

class WindowsMenu extends Menu {
    constructor() {
        super();
        this.items = [];
    }
    
    render() {
        return { style: 'Windows menu bar', items: this.items };
    }
    
    addItem(item) {
        this.items.push(item);
        return this;
    }
}

class WindowsDialog extends Dialog {
    constructor(title) {
        super();
        this.title = title;
        this.isVisible = false;
    }
    
    render() {
        return {
            style: 'Windows dialog box',
            appearance: 'Standard Windows dialog',
            titleBar: '🪟 ' + this.title,
            buttons: ['OK', 'Cancel'],
            animation: 'Windows fade effect'
        };
    }
    
    show() {
        this.isVisible = true;
        console.log(\`🪟 Windows dialog '\${this.title}' displayed\`);
        return this;
    }
    
    close() {
        this.isVisible = false;
        console.log(\`🪟 Windows dialog '\${this.title}' closed\`);
        return this;
    }
}

// Mac family classes
class MacButton extends Button {
    render() {
        return { style: 'Mac button with rounded corners', appearance: 'Modern macOS look' };
    }
    
    click() {
        console.log('🍎 Mac button clicked');
    }
}

class MacMenu extends Menu {
    constructor() {
        super();
        this.items = [];
    }
    
    render() {
        return { style: 'Mac menu bar', items: this.items };
    }
    
    addItem(item) {
        this.items.push(item);
        return this;
    }
}

class MacDialog extends Dialog {
    constructor(title) {
        super();
        this.title = title;
        this.isVisible = false;
    }
    
    render() {
        return {
            style: 'Mac dialog box',
            appearance: 'Modern macOS dialog',
            titleBar: '🍎 ' + this.title,
            buttons: ['OK', 'Cancel'],
            animation: 'Mac slide effect'
        };
    }
    
    show() {
        this.isVisible = true;
        console.log(\`🍎 Mac dialog '\${this.title}' displayed\`);
        return this;
    }
    
    close() {
        this.isVisible = false;
        console.log(\`🍎 Mac dialog '\${this.title}' closed\`);
        return this;
    }
}

// Abstract factory
class GUIFactory {
    createButton() { throw new Error('createButton must be implemented'); }
    createMenu() { throw new Error('createMenu must be implemented'); }
    createDialog(title) { throw new Error('createDialog must be implemented'); }
}

// Concrete factories
class WindowsFactory extends GUIFactory {
    createButton() { return new WindowsButton(); }
    createMenu() { return new WindowsMenu(); }
    createDialog(title) { return new WindowsDialog(title); }
}

class MacFactory extends GUIFactory {
    createButton() { return new MacButton(); }
    createMenu() { return new MacMenu(); }
    createDialog(title) { return new MacDialog(title); }
}

// Client application
class Application {
    constructor(factory) {
        this.factory = factory;
        this.components = {};
    }
    
    createInterface() {
        this.components.button = this.factory.createButton();
        this.components.menu = this.factory.createMenu();
        this.components.dialog = this.factory.createDialog('Settings');
        
        this.components.menu
            .addItem('File')
            .addItem('Edit')
            .addItem('View')
            .addItem('Help');
        
        return this;
    }
    
    renderInterface() {
        console.log('🖥️ Rendering GUI Components:');
        console.log('Button:', this.components.button.render());
        console.log('Menu:', this.components.menu.render());
        console.log('Dialog:', this.components.dialog.render());
        return this;
    }
    
    simulateInteraction() {
        console.log('👆 Simulating user interactions:');
        this.components.button.click();
        this.components.dialog.show().close();
        return this;
    }
    
    switchPlatform(newFactory) {
        console.log('🔄 Switching platform...');
        this.factory = newFactory;
        return this.createInterface().renderInterface();
    }
}

// Test the implementation
const windowsFactory = new WindowsFactory();
const macFactory = new MacFactory();

const app = new Application(windowsFactory);
app.createInterface().renderInterface().simulateInteraction();

app.switchPlatform(macFactory).simulateInteraction();`
    }
};
