// Builder Pattern - Complete Implementation

window.BuilderPattern = {
    name: 'Builder',
    category: 'creational',
    difficulty: 'Intermediate',
    intent: 'Construct complex objects step by step. The pattern allows you to produce different types and representations of an object using the same construction process.',
    problem: 'Creating complex objects with many optional parameters leads to telescoping constructors, unclear parameter meanings, and objects in inconsistent states.',
    solution: 'Separate the construction of a complex object from its representation so that the same construction process can create different representations using a step-by-step approach.',
    useCases: [
        'Configuration objects with many optional parameters',
        'SQL query builders',
        'Form builders and validators',
        'HTTP request builders',
        'Complex document generators',
        'Game character creators'
    ],
    implementations: {
        javascript: `// Builder Pattern - Computer Configuration Example
class Computer {
    constructor() {
        this.cpu = '';
        this.ram = '';
        this.storage = '';
        this.gpu = '';
        this.motherboard = '';
        this.powerSupply = '';
        this.peripherals = [];
        this.price = 0;
    }
    
    display() {
        console.log('🖥️ Computer Configuration:');
        console.log(\`CPU: \${this.cpu}\`);
        console.log(\`RAM: \${this.ram}\`);
        console.log(\`Storage: \${this.storage}\`);
        console.log(\`GPU: \${this.gpu}\`);
        console.log(\`Motherboard: \${this.motherboard}\`);
        console.log(\`Power Supply: \${this.powerSupply}\`);
        console.log(\`Peripherals: \${this.peripherals.join(', ')}\`);
        console.log(\`Total Price: $\${this.price.toLocaleString()}\`);
        return this;
    }
    
    calculatePrice() {
        const basePrices = {
            'Intel i5-12400': 200, 'Intel i7-12700': 350, 'AMD Ryzen 7': 300,
            '16GB DDR4': 80, '32GB DDR4': 160, '64GB DDR4': 320,
            '500GB SSD': 60, '1TB SSD': 120, '2TB SSD': 240,
            'RTX 3060': 400, 'RTX 4070': 600, 'RTX 4080': 1000,
            'Basic Motherboard': 100, 'Gaming Motherboard': 200,
            '500W PSU': 70, '750W PSU': 120, '850W PSU': 150
        };
        
        let total = 0;
        Object.values(this).forEach(component => {
            if (typeof component === 'string' && basePrices[component]) {
                total += basePrices[component];
            }
        });
        
        total += this.peripherals.length * 50;
        this.price = total;
        return this;
    }
}

class ComputerBuilder {
    constructor() {
        this.computer = new Computer();
    }
    
    setCPU(cpu) {
        this.computer.cpu = cpu;
        return this;
    }
    
    setRAM(ram) {
        this.computer.ram = ram;
        return this;
    }
    
    setStorage(storage) {
        this.computer.storage = storage;
        return this;
    }
    
    setGPU(gpu) {
        this.computer.gpu = gpu;
        return this;
    }
    
    setMotherboard(motherboard) {
        this.computer.motherboard = motherboard;
        return this;
    }
    
    setPowerSupply(powerSupply) {
        this.computer.powerSupply = powerSupply;
        return this;
    }
    
    addPeripheral(peripheral) {
        this.computer.peripherals.push(peripheral);
        return this;
    }
    
    addPeripherals(peripherals) {
        this.computer.peripherals.push(...peripherals);
        return this;
    }
    
    build() {
        this.computer.calculatePrice();
        return this.computer;
    }
    
    reset() {
        this.computer = new Computer();
        return this;
    }
}

class ComputerDirector {
    buildGamingPC(builder) {
        return builder
            .setCPU('Intel i7-12700')
            .setRAM('32GB DDR4')
            .setStorage('1TB SSD')
            .setGPU('RTX 4070')
            .setMotherboard('Gaming Motherboard')
            .setPowerSupply('750W PSU')
            .addPeripherals(['Gaming Mouse', 'Mechanical Keyboard', 'Gaming Headset'])
            .build();
    }
    
    buildOfficePC(builder) {
        return builder
            .setCPU('Intel i5-12400')
            .setRAM('16GB DDR4')
            .setStorage('500GB SSD')
            .setGPU('Integrated Graphics')
            .setMotherboard('Basic Motherboard')
            .setPowerSupply('500W PSU')
            .addPeripherals(['Basic Mouse', 'Standard Keyboard'])
            .build();
    }
}

// Usage
const builder = new ComputerBuilder();
const director = new ComputerDirector();

const gamingPC = director.buildGamingPC(builder);
gamingPC.display();

builder.reset();
const officePC = director.buildOfficePC(builder);
officePC.display();`,

        python: `class Computer:
    def __init__(self):
        self.cpu = ''
        self.ram = ''
        self.storage = ''
        self.gpu = ''
        self.motherboard = ''
        self.power_supply = ''
        self.peripherals = []
        self.price = 0
    
    def display(self):
        print('🖥️ Computer Configuration:')
        print(f'CPU: {self.cpu}')
        print(f'RAM: {self.ram}')
        print(f'Storage: {self.storage}')
        print(f'GPU: {self.gpu}')
        print(f'Motherboard: {self.motherboard}')
        print(f'Power Supply: {self.power_supply}')
        print(f'Peripherals: {", ".join(self.peripherals)}')
        print(f'Total Price: ${self.price:,}')
        return self
    
    def calculate_price(self):
        base_prices = {
            'Intel i5-12400': 200, 'Intel i7-12700': 350, 'AMD Ryzen 7': 300,
            '16GB DDR4': 80, '32GB DDR4': 160, '64GB DDR4': 320,
            '500GB SSD': 60, '1TB SSD': 120, '2TB SSD': 240,
            'RTX 3060': 400, 'RTX 4070': 600, 'RTX 4080': 1000,
            'Basic Motherboard': 100, 'Gaming Motherboard': 200,
            '500W PSU': 70, '750W PSU': 120, '850W PSU': 150
        }
        
        total = 0
        for component in [self.cpu, self.ram, self.storage, self.gpu, 
                         self.motherboard, self.power_supply]:
            if component in base_prices:
                total += base_prices[component]
        
        total += len(self.peripherals) * 50
        self.price = total
        return self

class ComputerBuilder:
    def __init__(self):
        self.computer = Computer()
    
    def set_cpu(self, cpu):
        self.computer.cpu = cpu
        return self
    
    def set_ram(self, ram):
        self.computer.ram = ram
        return self
    
    def set_storage(self, storage):
        self.computer.storage = storage
        return self
    
    def set_gpu(self, gpu):
        self.computer.gpu = gpu
        return self
    
    def set_motherboard(self, motherboard):
        self.computer.motherboard = motherboard
        return self
    
    def set_power_supply(self, power_supply):
        self.computer.power_supply = power_supply
        return self
    
    def add_peripheral(self, peripheral):
        self.computer.peripherals.append(peripheral)
        return self
    
    def add_peripherals(self, peripherals):
        self.computer.peripherals.extend(peripherals)
        return self
    
    def build(self):
        self.computer.calculate_price()
        return self.computer
    
    def reset(self):
        self.computer = Computer()
        return self

class ComputerDirector:
    def build_gaming_pc(self, builder):
        return (builder
                .set_cpu('Intel i7-12700')
                .set_ram('32GB DDR4')
                .set_storage('1TB SSD')
                .set_gpu('RTX 4070')
                .set_motherboard('Gaming Motherboard')
                .set_power_supply('750W PSU')
                .add_peripherals(['Gaming Mouse', 'Mechanical Keyboard', 'Gaming Headset'])
                .build())
    
    def build_office_pc(self, builder):
        return (builder
                .set_cpu('Intel i5-12400')
                .set_ram('16GB DDR4')
                .set_storage('500GB SSD')
                .set_gpu('Integrated Graphics')
                .set_motherboard('Basic Motherboard')
                .set_power_supply('500W PSU')
                .add_peripherals(['Basic Mouse', 'Standard Keyboard'])
                .build())

# Usage
builder = ComputerBuilder()
director = ComputerDirector()

gaming_pc = director.build_gaming_pc(builder)
gaming_pc.display()

builder.reset()
office_pc = director.build_office_pc(builder)
office_pc.display()`,

        java: `public class Computer {
    private String cpu;
    private String ram;
    private String storage;
    private String gpu;
    private String motherboard;
    private String powerSupply;
    private List<String> peripherals;
    private double price;
    
    public Computer() {
        this.peripherals = new ArrayList<>();
        this.price = 0;
    }
    
    public void display() {
        System.out.println("🖥️ Computer Configuration:");
        System.out.println("CPU: " + cpu);
        System.out.println("RAM: " + ram);
        System.out.println("Storage: " + storage);
        System.out.println("GPU: " + gpu);
        System.out.println("Motherboard: " + motherboard);
        System.out.println("Power Supply: " + powerSupply);
        System.out.println("Peripherals: " + String.join(", ", peripherals));
        System.out.printf("Total Price: $%,.0f%n", price);
    }
    
    public void calculatePrice() {
        Map<String, Double> basePrices = Map.of(
            "Intel i5-12400", 200.0, "Intel i7-12700", 350.0, "AMD Ryzen 7", 300.0,
            "16GB DDR4", 80.0, "32GB DDR4", 160.0, "64GB DDR4", 320.0,
            "500GB SSD", 60.0, "1TB SSD", 120.0, "2TB SSD", 240.0,
            "RTX 3060", 400.0, "RTX 4070", 600.0, "RTX 4080", 1000.0,
            "Basic Motherboard", 100.0, "Gaming Motherboard", 200.0,
            "500W PSU", 70.0, "750W PSU", 120.0, "850W PSU", 150.0
        );
        
        double total = 0;
        if (basePrices.containsKey(cpu)) total += basePrices.get(cpu);
        if (basePrices.containsKey(ram)) total += basePrices.get(ram);
        if (basePrices.containsKey(storage)) total += basePrices.get(storage);
        if (basePrices.containsKey(gpu)) total += basePrices.get(gpu);
        if (basePrices.containsKey(motherboard)) total += basePrices.get(motherboard);
        if (basePrices.containsKey(powerSupply)) total += basePrices.get(powerSupply);
        
        total += peripherals.size() * 50;
        this.price = total;
    }
    
    // Getters and setters
    public String getCpu() { return cpu; }
    public void setCpu(String cpu) { this.cpu = cpu; }
    public String getRam() { return ram; }
    public void setRam(String ram) { this.ram = ram; }
    public String getStorage() { return storage; }
    public void setStorage(String storage) { this.storage = storage; }
    public String getGpu() { return gpu; }
    public void setGpu(String gpu) { this.gpu = gpu; }
    public String getMotherboard() { return motherboard; }
    public void setMotherboard(String motherboard) { this.motherboard = motherboard; }
    public String getPowerSupply() { return powerSupply; }
    public void setPowerSupply(String powerSupply) { this.powerSupply = powerSupply; }
    public List<String> getPeripherals() { return peripherals; }
    public void setPeripherals(List<String> peripherals) { this.peripherals = peripherals; }
    public double getPrice() { return price; }
}

public class ComputerBuilder {
    private Computer computer;
    
    public ComputerBuilder() {
        this.computer = new Computer();
    }
    
    public ComputerBuilder setCpu(String cpu) {
        computer.setCpu(cpu);
        return this;
    }
    
    public ComputerBuilder setRam(String ram) {
        computer.setRam(ram);
        return this;
    }
    
    public ComputerBuilder setStorage(String storage) {
        computer.setStorage(storage);
        return this;
    }
    
    public ComputerBuilder setGpu(String gpu) {
        computer.setGpu(gpu);
        return this;
    }
    
    public ComputerBuilder setMotherboard(String motherboard) {
        computer.setMotherboard(motherboard);
        return this;
    }
    
    public ComputerBuilder setPowerSupply(String powerSupply) {
        computer.setPowerSupply(powerSupply);
        return this;
    }
    
    public ComputerBuilder addPeripheral(String peripheral) {
        computer.getPeripherals().add(peripheral);
        return this;
    }
    
    public ComputerBuilder addPeripherals(List<String> peripherals) {
        computer.getPeripherals().addAll(peripherals);
        return this;
    }
    
    public Computer build() {
        computer.calculatePrice();
        return computer;
    }
    
    public ComputerBuilder reset() {
        this.computer = new Computer();
        return this;
    }
}

public class ComputerDirector {
    public Computer buildGamingPC(ComputerBuilder builder) {
        return builder
            .setCpu("Intel i7-12700")
            .setRam("32GB DDR4")
            .setStorage("1TB SSD")
            .setGpu("RTX 4070")
            .setMotherboard("Gaming Motherboard")
            .setPowerSupply("750W PSU")
            .addPeripherals(Arrays.asList("Gaming Mouse", "Mechanical Keyboard", "Gaming Headset"))
            .build();
    }
    
    public Computer buildOfficePC(ComputerBuilder builder) {
        return builder
            .setCpu("Intel i5-12400")
            .setRam("16GB DDR4")
            .setStorage("500GB SSD")
            .setGpu("Integrated Graphics")
            .setMotherboard("Basic Motherboard")
            .setPowerSupply("500W PSU")
            .addPeripherals(Arrays.asList("Basic Mouse", "Standard Keyboard"))
            .build();
    }
}

// Usage
ComputerBuilder builder = new ComputerBuilder();
ComputerDirector director = new ComputerDirector();

Computer gamingPC = director.buildGamingPC(builder);
gamingPC.display();

builder.reset();
Computer officePC = director.buildOfficePC(builder);
officePC.display();`,

        typescript: `interface Computer {
    cpu: string;
    ram: string;
    storage: string;
    gpu: string;
    motherboard: string;
    powerSupply: string;
    peripherals: string[];
    price: number;
}

class ComputerImpl implements Computer {
    cpu: string = '';
    ram: string = '';
    storage: string = '';
    gpu: string = '';
    motherboard: string = '';
    powerSupply: string = '';
    peripherals: string[] = [];
    price: number = 0;
    
    display(): ComputerImpl {
        console.log('🖥️ Computer Configuration:');
        console.log(\`CPU: \${this.cpu}\`);
        console.log(\`RAM: \${this.ram}\`);
        console.log(\`Storage: \${this.storage}\`);
        console.log(\`GPU: \${this.gpu}\`);
        console.log(\`Motherboard: \${this.motherboard}\`);
        console.log(\`Power Supply: \${this.powerSupply}\`);
        console.log(\`Peripherals: \${this.peripherals.join(', ')}\`);
        console.log(\`Total Price: $\${this.price.toLocaleString()}\`);
        return this;
    }
    
    calculatePrice(): ComputerImpl {
        const basePrices: { [key: string]: number } = {
            'Intel i5-12400': 200, 'Intel i7-12700': 350, 'AMD Ryzen 7': 300,
            '16GB DDR4': 80, '32GB DDR4': 160, '64GB DDR4': 320,
            '500GB SSD': 60, '1TB SSD': 120, '2TB SSD': 240,
            'RTX 3060': 400, 'RTX 4070': 600, 'RTX 4080': 1000,
            'Basic Motherboard': 100, 'Gaming Motherboard': 200,
            '500W PSU': 70, '750W PSU': 120, '850W PSU': 150
        };
        
        let total = 0;
        Object.values(this).forEach(component => {
            if (typeof component === 'string' && basePrices[component]) {
                total += basePrices[component];
            }
        });
        
        total += this.peripherals.length * 50;
        this.price = total;
        return this;
    }
}

class ComputerBuilder {
    private computer: ComputerImpl;
    
    constructor() {
        this.computer = new ComputerImpl();
    }
    
    setCPU(cpu: string): ComputerBuilder {
        this.computer.cpu = cpu;
        return this;
    }
    
    setRAM(ram: string): ComputerBuilder {
        this.computer.ram = ram;
        return this;
    }
    
    setStorage(storage: string): ComputerBuilder {
        this.computer.storage = storage;
        return this;
    }
    
    setGPU(gpu: string): ComputerBuilder {
        this.computer.gpu = gpu;
        return this;
    }
    
    setMotherboard(motherboard: string): ComputerBuilder {
        this.computer.motherboard = motherboard;
        return this;
    }
    
    setPowerSupply(powerSupply: string): ComputerBuilder {
        this.computer.powerSupply = powerSupply;
        return this;
    }
    
    addPeripheral(peripheral: string): ComputerBuilder {
        this.computer.peripherals.push(peripheral);
        return this;
    }
    
    addPeripherals(peripherals: string[]): ComputerBuilder {
        this.computer.peripherals.push(...peripherals);
        return this;
    }
    
    build(): ComputerImpl {
        this.computer.calculatePrice();
        return this.computer;
    }
    
    reset(): ComputerBuilder {
        this.computer = new ComputerImpl();
        return this;
    }
}

class ComputerDirector {
    buildGamingPC(builder: ComputerBuilder): ComputerImpl {
        return builder
            .setCPU('Intel i7-12700')
            .setRAM('32GB DDR4')
            .setStorage('1TB SSD')
            .setGPU('RTX 4070')
            .setMotherboard('Gaming Motherboard')
            .setPowerSupply('750W PSU')
            .addPeripherals(['Gaming Mouse', 'Mechanical Keyboard', 'Gaming Headset'])
            .build();
    }
    
    buildOfficePC(builder: ComputerBuilder): ComputerImpl {
        return builder
            .setCPU('Intel i5-12400')
            .setRAM('16GB DDR4')
            .setStorage('500GB SSD')
            .setGPU('Integrated Graphics')
            .setMotherboard('Basic Motherboard')
            .setPowerSupply('500W PSU')
            .addPeripherals(['Basic Mouse', 'Standard Keyboard'])
            .build();
    }
}

// Usage
const builder: ComputerBuilder = new ComputerBuilder();
const director: ComputerDirector = new ComputerDirector();

const gamingPC: ComputerImpl = director.buildGamingPC(builder);
gamingPC.display();

builder.reset();
const officePC: ComputerImpl = director.buildOfficePC(builder);
officePC.display();`
    },
    realWorldExamples: [
        {
            title: 'HTTP Request Builder',
            description: 'Building complex HTTP requests with optional parameters',
            code: `// HTTP Request Builder
class HttpRequest {
    constructor() {
        this.method = 'GET';
        this.url = '';
        this.headers = {};
        this.body = null;
        this.timeout = 30000;
        this.retries = 0;
    }
    
    execute() {
        console.log(\`🌐 \${this.method} \${this.url}\`);
        console.log('Headers:', this.headers);
        if (this.body) console.log('Body:', this.body);
        console.log(\`Timeout: \${this.timeout}ms, Retries: \${this.retries}\`);
        return { status: 200, data: 'Response data' };
    }
}

class HttpRequestBuilder {
    constructor() {
        this.request = new HttpRequest();
    }
    
    setMethod(method) {
        this.request.method = method.toUpperCase();
        return this;
    }
    
    setUrl(url) {
        this.request.url = url;
        return this;
    }
    
    addHeader(key, value) {
        this.request.headers[key] = value;
        return this;
    }
    
    setBody(body) {
        this.request.body = body;
        return this;
    }
    
    setTimeout(timeout) {
        this.request.timeout = timeout;
        return this;
    }
    
    setRetries(retries) {
        this.request.retries = retries;
        return this;
    }
    
    build() {
        return this.request;
    }
}

// Usage
const apiRequest = new HttpRequestBuilder()
    .setMethod('POST')
    .setUrl('https://api.example.com/users')
    .addHeader('Content-Type', 'application/json')
    .addHeader('Authorization', 'Bearer token123')
    .setBody({ name: 'John', email: 'john@example.com' })
    .setTimeout(5000)
    .setRetries(3)
    .build();

apiRequest.execute();`
        },
        {
            title: 'Pizza Builder',
            description: 'Building custom pizzas with various toppings and options',
            code: `// Pizza Builder
class Pizza {
    constructor() {
        this.size = '';
        this.crust = '';
        this.toppings = [];
        this.specialInstructions = '';
        this.isDelivery = false;
        this.price = 0;
    }
    
    calculatePrice() {
        const basePrices = {
            'Small': 10, 'Medium': 12, 'Large': 15, 'Extra Large': 18
        };
        
        let total = basePrices[this.size] || 0;
        total += this.toppings.length * 2; // $2 per topping
        if (this.isDelivery) total += 3; // Delivery fee
        
        this.price = total;
        return this;
    }
    
    display() {
        console.log('🍕 Pizza Order:');
        console.log(\`Size: \${this.size}\`);
        console.log(\`Crust: \${this.crust}\`);
        console.log(\`Toppings: \${this.toppings.join(', ')}\`);
        if (this.specialInstructions) console.log(\`Special: \${this.specialInstructions}\`);
        console.log(\`Delivery: \${this.isDelivery ? 'Yes' : 'No'}\`);
        console.log(\`Total: $\${this.price}\`);
        return this;
    }
}

class PizzaBuilder {
    constructor() {
        this.pizza = new Pizza();
    }
    
    setSize(size) {
        const validSizes = ['Small', 'Medium', 'Large', 'Extra Large'];
        if (!validSizes.includes(size)) {
            throw new Error(\`Invalid size. Choose from: \${validSizes.join(', ')}\`);
        }
        this.pizza.size = size;
        return this;
    }
    
    setCrust(crust) {
        const validCrusts = ['Thin', 'Thick', 'Stuffed', 'Gluten-Free'];
        if (!validCrusts.includes(crust)) {
            throw new Error(\`Invalid crust. Choose from: \${validCrusts.join(', ')}\`);
        }
        this.pizza.crust = crust;
        return this;
    }
    
    addTopping(topping) {
        if (!this.pizza.toppings.includes(topping)) {
            this.pizza.toppings.push(topping);
        }
        return this;
    }
    
    addToppings(toppings) {
        toppings.forEach(topping => this.addTopping(topping));
        return this;
    }
    
    setDelivery(isDelivery) {
        this.pizza.isDelivery = isDelivery;
        return this;
    }
    
    addSpecialInstructions(instructions) {
        this.pizza.specialInstructions = instructions;
        return this;
    }
    
    build() {
        if (!this.pizza.size || !this.pizza.crust) {
            throw new Error('Size and crust are required');
        }
        
        this.pizza.calculatePrice();
        return this.pizza;
    }
}

// Usage
const margherita = new PizzaBuilder()
    .setSize('Medium')
    .setCrust('Thin')
    .addToppings(['Tomato Sauce', 'Mozzarella', 'Fresh Basil'])
    .build();

const supreme = new PizzaBuilder()
    .setSize('Large')
    .setCrust('Thick')
    .addToppings(['Tomato Sauce', 'Mozzarella', 'Pepperoni', 'Italian Sausage'])
    .setDelivery(true)
    .addSpecialInstructions('Extra crispy crust')
    .build();

margherita.display();
supreme.display();`
        }
    ],
    exercise: {
        title: 'Build a Pizza Builder',
        description: 'Create a pizza builder that allows customers to customize their pizza with various toppings and options.',
        hint: 'Think about what properties a pizza has and how to validate the input parameters.',
        requirements: [
            'Create a Pizza class with size, crust, toppings, and price',
            'Implement a PizzaBuilder with method chaining',
            'Add validation for size and crust options',
            'Support adding multiple toppings',
            'Calculate price based on size and toppings',
            'Add delivery and special instructions options'
        ],
        starterCode: `// TODO: Implement Pizza class
class Pizza {
    // TODO: Add pizza properties and methods
}

// TODO: Implement PizzaBuilder class
class PizzaBuilder {
    // TODO: Add builder methods with chaining
}

// Test your implementation
const margherita = new PizzaBuilder()
    .setSize('Medium')
    .setCrust('Thin')
    .addToppings(['Tomato Sauce', 'Mozzarella', 'Fresh Basil'])
    .build();

const supreme = new PizzaBuilder()
    .setSize('Large')
    .setCrust('Thick')
    .addToppings(['Tomato Sauce', 'Mozzarella', 'Pepperoni', 'Italian Sausage'])
    .setDelivery(true)
    .build();

margherita.display();
supreme.display();`,
        
        solution: `class Pizza {
    constructor() {
        this.size = '';
        this.crust = '';
        this.toppings = [];
        this.specialInstructions = '';
        this.isDelivery = false;
        this.price = 0;
    }
    
    calculatePrice() {
        const basePrices = {
            'Small': 10, 'Medium': 12, 'Large': 15, 'Extra Large': 18
        };
        
        let total = basePrices[this.size] || 0;
        total += this.toppings.length * 2; // $2 per topping
        if (this.isDelivery) total += 3; // Delivery fee
        
        this.price = total;
        return this;
    }
    
    display() {
        console.log('🍕 Pizza Order:');
        console.log(\`Size: \${this.size}\`);
        console.log(\`Crust: \${this.crust}\`);
        console.log(\`Toppings: \${this.toppings.join(', ')}\`);
        if (this.specialInstructions) console.log(\`Special: \${this.specialInstructions}\`);
        console.log(\`Delivery: \${this.isDelivery ? 'Yes' : 'No'}\`);
        console.log(\`Total: $\${this.price}\`);
        return this;
    }
}

class PizzaBuilder {
    constructor() {
        this.pizza = new Pizza();
    }
    
    setSize(size) {
        const validSizes = ['Small', 'Medium', 'Large', 'Extra Large'];
        if (!validSizes.includes(size)) {
            throw new Error(\`Invalid size. Choose from: \${validSizes.join(', ')}\`);
        }
        this.pizza.size = size;
        return this;
    }
    
    setCrust(crust) {
        const validCrusts = ['Thin', 'Thick', 'Stuffed', 'Gluten-Free'];
        if (!validCrusts.includes(crust)) {
            throw new Error(\`Invalid crust. Choose from: \${validCrusts.join(', ')}\`);
        }
        this.pizza.crust = crust;
        return this;
    }
    
    addTopping(topping) {
        if (!this.pizza.toppings.includes(topping)) {
            this.pizza.toppings.push(topping);
        }
        return this;
    }
    
    addToppings(toppings) {
        toppings.forEach(topping => this.addTopping(topping));
        return this;
    }
    
    removeTopping(topping) {
        const index = this.pizza.toppings.indexOf(topping);
        if (index > -1) {
            this.pizza.toppings.splice(index, 1);
        }
        return this;
    }
    
    addSpecialInstructions(instructions) {
        this.pizza.specialInstructions = instructions;
        return this;
    }
    
    setDelivery(isDelivery) {
        this.pizza.isDelivery = isDelivery;
        return this;
    }
    
    build() {
        // Validation
        if (!this.pizza.size || !this.pizza.crust) {
            throw new Error('Size and crust are required');
        }
        
        this.pizza.calculatePrice();
        return this.pizza;
    }
    
    reset() {
        this.pizza = new Pizza();
        return this;
    }
}

// Test the implementation
const margherita = new PizzaBuilder()
    .setSize('Medium')
    .setCrust('Thin')
    .addToppings(['Tomato Sauce', 'Mozzarella', 'Fresh Basil'])
    .build();

const supreme = new PizzaBuilder()
    .setSize('Large')
    .setCrust('Thick')
    .addToppings(['Tomato Sauce', 'Mozzarella', 'Pepperoni', 'Italian Sausage'])
    .setDelivery(true)
    .build();

margherita.display();
supreme.display();`
    }
};
