// Observer Pattern - Complete Implementation

window.ObserverPattern = {
    name: 'Observer',
    category: 'behavioral',
    difficulty: 'Intermediate',
    intent: 'Define a one-to-many dependency between objects so that when one object changes state, all its dependents are notified automatically.',
    problem: 'When multiple objects need to stay synchronized with changes to another object, tight coupling creates maintenance issues and reduces flexibility.',
    solution: 'Define a subscription mechanism that allows multiple objects to listen and react to events or state changes automatically.',
    useCases: [
        'Event handling systems (DOM events)',
        'Model-View architectures (MVC, MVVM)',
        'Real-time data updates (stock prices)',
        'State management in applications',
        'Progress monitoring and notifications'
    ],
    implementations: {
        javascript: `// Modern Observer Pattern with EventEmitter
class EventEmitter {
    constructor() {
        this.listeners = new Map();
    }
    
    on(eventName, callback) {
        if (!this.listeners.has(eventName)) {
            this.listeners.set(eventName, []);
        }
        
        this.listeners.get(eventName).push(callback);
        
        // Return unsubscribe function
        return () => this.off(eventName, callback);
    }
    
    off(eventName, callback) {
        if (!this.listeners.has(eventName)) return false;
        
        const callbacks = this.listeners.get(eventName);
        const index = callbacks.indexOf(callback);
        
        if (index > -1) {
            callbacks.splice(index, 1);
            if (callbacks.length === 0) {
                this.listeners.delete(eventName);
            }
            return true;
        }
        return false;
    }
    
    emit(eventName, data) {
        if (!this.listeners.has(eventName)) return;
        
        this.listeners.get(eventName).forEach(callback => {
            try {
                callback(data);
            } catch (error) {
                console.error(\`Error in \${eventName} listener:\`, error);
            }
        });
    }
    
    listenerCount(eventName) {
        return this.listeners.has(eventName) ? 
               this.listeners.get(eventName).length : 0;
    }
}

// Stock Price Monitor Example
class StockMonitor extends EventEmitter {
    constructor(symbol) {
        super();
        this.symbol = symbol;
        this.price = 0;
        this.history = [];
    }
    
    updatePrice(newPrice) {
        const oldPrice = this.price;
        this.price = newPrice;
        const change = newPrice - oldPrice;
        const changePercent = oldPrice ? ((change / oldPrice) * 100) : 0;
        
        this.history.push({
            price: newPrice,
            change,
            timestamp: new Date()
        });
        
        // Emit events
        this.emit('priceChange', {
            symbol: this.symbol,
            oldPrice,
            newPrice,
            change,
            changePercent: parseFloat(changePercent.toFixed(2))
        });
        
        // Specific change events
        if (change > 0) {
            this.emit('priceIncrease', { symbol: this.symbol, change });
        } else if (change < 0) {
            this.emit('priceDecrease', { symbol: this.symbol, change });
        }
    }
    
    getPrice() {
        return this.price;
    }
    
    getHistory() {
        return [...this.history];
    }
}

// Usage
const stock = new StockMonitor('AAPL');

// Subscribe to events
const unsubscribe1 = stock.on('priceChange', (data) => {
    console.log(\`📈 \${data.symbol}: $\${data.oldPrice} → $\${data.newPrice} (\${data.changePercent}%)\`);
});

const unsubscribe2 = stock.on('priceIncrease', (data) => {
    console.log(\`🚀 \${data.symbol} went up by $\${data.change}\`);
});

// Update prices
stock.updatePrice(150);
stock.updatePrice(155);
stock.updatePrice(152);`,

        python: `from abc import ABC, abstractmethod
from typing import Dict, List, Callable
import time

class EventEmitter:
    def __init__(self):
        self.listeners: Dict[str, List[Callable]] = {}
    
    def on(self, event_name: str, callback: Callable):
        if event_name not in self.listeners:
            self.listeners[event_name] = []
        
        self.listeners[event_name].append(callback)
        
        # Return unsubscribe function
        def unsubscribe():
            self.off(event_name, callback)
        return unsubscribe
    
    def off(self, event_name: str, callback: Callable) -> bool:
        if event_name not in self.listeners:
            return False
        
        callbacks = self.listeners[event_name]
        if callback in callbacks:
            callbacks.remove(callback)
            if not callbacks:
                del self.listeners[event_name]
            return True
        return False
    
    def emit(self, event_name: str, data):
        if event_name in self.listeners:
            for callback in self.listeners[event_name]:
                try:
                    callback(data)
                except Exception as error:
                    print(f"Error in {event_name} listener: {error}")
    
    def listener_count(self, event_name: str) -> int:
        return len(self.listeners.get(event_name, []))

class StockMonitor(EventEmitter):
    def __init__(self, symbol: str):
        super().__init__()
        self.symbol = symbol
        self.price = 0
        self.history = []
    
    def update_price(self, new_price: float):
        old_price = self.price
        self.price = new_price
        change = new_price - old_price
        change_percent = (change / old_price * 100) if old_price else 0
        
        self.history.append({
            'price': new_price,
            'change': change,
            'timestamp': time.time()
        })
        
        # Emit events
        self.emit('priceChange', {
            'symbol': self.symbol,
            'oldPrice': old_price,
            'newPrice': new_price,
            'change': change,
            'changePercent': round(change_percent, 2)
        })
        
        if change > 0:
            self.emit('priceIncrease', {'symbol': self.symbol, 'change': change})
        elif change < 0:
            self.emit('priceDecrease', {'symbol': self.symbol, 'change': change})

# Usage
stock = StockMonitor('AAPL')

def on_price_change(data):
    print(f"📈 {data['symbol']}: ${data['oldPrice']} → ${data['newPrice']} ({data['changePercent']}%)")

def on_price_increase(data):
    print(f"🚀 {data['symbol']} went up by ${data['change']}")

stock.on('priceChange', on_price_change)
stock.on('priceIncrease', on_price_increase)

stock.update_price(150)
stock.update_price(155)
stock.update_price(152)`,

        java: `import java.util.*;
import java.util.function.Consumer;

class EventEmitter {
    private Map<String, List<Consumer<Object>>> listeners = new HashMap<>();
    
    public void on(String eventName, Consumer<Object> callback) {
        listeners.computeIfAbsent(eventName, k -> new ArrayList<>()).add(callback);
    }
    
    public void off(String eventName, Consumer<Object> callback) {
        if (listeners.containsKey(eventName)) {
            listeners.get(eventName).remove(callback);
            if (listeners.get(eventName).isEmpty()) {
                listeners.remove(eventName);
            }
        }
    }
    
    public void emit(String eventName, Object data) {
        if (listeners.containsKey(eventName)) {
            for (Consumer<Object> callback : listeners.get(eventName)) {
                try {
                    callback.accept(data);
                } catch (Exception error) {
                    System.err.println("Error in " + eventName + " listener: " + error.getMessage());
                }
            }
        }
    }
    
    public int listenerCount(String eventName) {
        return listeners.containsKey(eventName) ? listeners.get(eventName).size() : 0;
    }
}

class StockData {
    private String symbol;
    private double oldPrice;
    private double newPrice;
    private double change;
    private double changePercent;
    
    public StockData(String symbol, double oldPrice, double newPrice) {
        this.symbol = symbol;
        this.oldPrice = oldPrice;
        this.newPrice = newPrice;
        this.change = newPrice - oldPrice;
        this.changePercent = oldPrice != 0 ? (change / oldPrice) * 100 : 0;
    }
    
    // Getters
    public String getSymbol() { return symbol; }
    public double getOldPrice() { return oldPrice; }
    public double getNewPrice() { return newPrice; }
    public double getChange() { return change; }
    public double getChangePercent() { return changePercent; }
}

class StockMonitor extends EventEmitter {
    private String symbol;
    private double price;
    private List<Map<String, Object>> history = new ArrayList<>();
    
    public StockMonitor(String symbol) {
        this.symbol = symbol;
        this.price = 0;
    }
    
    public void updatePrice(double newPrice) {
        double oldPrice = this.price;
        this.price = newPrice;
        
        Map<String, Object> entry = new HashMap<>();
        entry.put("price", newPrice);
        entry.put("change", newPrice - oldPrice);
        entry.put("timestamp", System.currentTimeMillis());
        history.add(entry);
        
        StockData data = new StockData(symbol, oldPrice, newPrice);
        emit("priceChange", data);
        
        if (data.getChange() > 0) {
            emit("priceIncrease", data);
        } else if (data.getChange() < 0) {
            emit("priceDecrease", data);
        }
    }
    
    public double getPrice() { return price; }
    public List<Map<String, Object>> getHistory() { return new ArrayList<>(history); }
}

// Usage
StockMonitor stock = new StockMonitor("AAPL");

stock.on("priceChange", (data) -> {
    StockData stockData = (StockData) data;
    System.out.printf("📈 %s: $%.2f → $%.2f (%.2f%%)\\n", 
        stockData.getSymbol(), stockData.getOldPrice(), 
        stockData.getNewPrice(), stockData.getChangePercent());
});

stock.on("priceIncrease", (data) -> {
    StockData stockData = (StockData) data;
    System.out.printf("🚀 %s went up by $%.2f\\n", 
        stockData.getSymbol(), stockData.getChange());
});

stock.updatePrice(150);
stock.updatePrice(155);
stock.updatePrice(152);`,

        typescript: `interface EventMap {
    [key: string]: any;
}

type EventCallback<T = any> = (data: T) => void;

class EventEmitter {
    private listeners: Map<string, EventCallback[]> = new Map();
    
    on<T>(eventName: string, callback: EventCallback<T>): () => void {
        if (!this.listeners.has(eventName)) {
            this.listeners.set(eventName, []);
        }
        
        this.listeners.get(eventName)!.push(callback);
        
        // Return unsubscribe function
        return () => this.off(eventName, callback);
    }
    
    off<T>(eventName: string, callback: EventCallback<T>): boolean {
        if (!this.listeners.has(eventName)) return false;
        
        const callbacks = this.listeners.get(eventName)!;
        const index = callbacks.indexOf(callback);
        
        if (index > -1) {
            callbacks.splice(index, 1);
            if (callbacks.length === 0) {
                this.listeners.delete(eventName);
            }
            return true;
        }
        return false;
    }
    
    emit<T>(eventName: string, data: T): void {
        if (!this.listeners.has(eventName)) return;
        
        this.listeners.get(eventName)!.forEach(callback => {
            try {
                callback(data);
            } catch (error) {
                console.error(\`Error in \${eventName} listener:\`, error);
            }
        });
    }
    
    listenerCount(eventName: string): number {
        return this.listeners.has(eventName) ? 
               this.listeners.get(eventName)!.length : 0;
    }
}

interface StockData {
    symbol: string;
    oldPrice: number;
    newPrice: number;
    change: number;
    changePercent: number;
}

class StockMonitor extends EventEmitter {
    private symbol: string;
    private price: number;
    private history: Array<{
        price: number;
        change: number;
        timestamp: number;
    }> = [];
    
    constructor(symbol: string) {
        super();
        this.symbol = symbol;
        this.price = 0;
    }
    
    updatePrice(newPrice: number): void {
        const oldPrice = this.price;
        this.price = newPrice;
        const change = newPrice - oldPrice;
        const changePercent = oldPrice ? (change / oldPrice) * 100 : 0;
        
        this.history.push({
            price: newPrice,
            change,
            timestamp: Date.now()
        });
        
        const data: StockData = {
            symbol: this.symbol,
            oldPrice,
            newPrice,
            change,
            changePercent: parseFloat(changePercent.toFixed(2))
        };
        
        this.emit('priceChange', data);
        
        if (change > 0) {
            this.emit('priceIncrease', data);
        } else if (change < 0) {
            this.emit('priceDecrease', data);
        }
    }
    
    getPrice(): number { return this.price; }
    getHistory() { return [...this.history]; }
}

// Usage
const stock = new StockMonitor('AAPL');

const unsubscribe1 = stock.on<StockData>('priceChange', (data) => {
    console.log(\`📈 \${data.symbol}: $\${data.oldPrice} → $\${data.newPrice} (\${data.changePercent}%)\`);
});

const unsubscribe2 = stock.on<StockData>('priceIncrease', (data) => {
    console.log(\`🚀 \${data.symbol} went up by $\${data.change}\`);
});

stock.updatePrice(150);
stock.updatePrice(155);
stock.updatePrice(152);`
    },
    realWorldExamples: [
        {
            title: 'Stock Price Monitoring System',
            description: 'Real-time stock price updates with multiple observers',
            code: `// Stock Price Monitoring System
class StockMonitor extends EventEmitter {
    constructor(symbol) {
        super();
        this.symbol = symbol;
        this.price = 0;
        this.history = [];
    }
    
    updatePrice(newPrice) {
        const oldPrice = this.price;
        this.price = newPrice;
        const change = newPrice - oldPrice;
        const changePercent = oldPrice ? ((change / oldPrice) * 100) : 0;
        
        this.history.push({
            price: newPrice,
            change,
            timestamp: new Date()
        });
        
        // Emit events
        this.emit('priceChange', {
            symbol: this.symbol,
            oldPrice,
            newPrice,
            change,
            changePercent: parseFloat(changePercent.toFixed(2))
        });
        
        // Specific change events
        if (change > 0) {
            this.emit('priceIncrease', { symbol: this.symbol, change });
        } else if (change < 0) {
            this.emit('priceDecrease', { symbol: this.symbol, change });
        }
    }
    
    getPrice() {
        return this.price;
    }
    
    getHistory() {
        return [...this.history];
    }
}

// Multiple observers
const stock = new StockMonitor('AAPL');

// Price display observer
stock.on('priceChange', (data) => {
    console.log(\`📈 \${data.symbol}: $\${data.oldPrice} → $\${data.newPrice} (\${data.changePercent}%)\`);
});

// Alert observer
stock.on('priceIncrease', (data) => {
    console.log(\`🚀 \${data.symbol} went up by $\${data.change}\`);
});

// Chart observer
stock.on('priceChange', (data) => {
    console.log(\`📊 Updating chart for \${data.symbol}\`);
});

// Update prices
stock.updatePrice(150);
stock.updatePrice(155);
stock.updatePrice(152);`
        },
        {
            title: 'Shopping Cart with Notifications',
            description: 'E-commerce cart with real-time updates and notifications',
            code: `// Shopping Cart with Observer Pattern
class ShoppingCart extends EventEmitter {
    constructor() {
        super();
        this.items = new Map();
        this.total = 0;
    }
    
    addItem(product, quantity = 1) {
        if (this.items.has(product.id)) {
            const existing = this.items.get(product.id);
            existing.quantity += quantity;
        } else {
            this.items.set(product.id, { product, quantity });
        }
        
        this.updateTotal();
        
        this.emit('itemAdded', {
            product,
            quantity,
            totalQuantity: this.items.get(product.id).quantity,
            cartTotal: this.total,
            itemCount: this.items.size
        });
    }
    
    removeItem(productId) {
        if (this.items.has(productId)) {
            const item = this.items.get(productId);
            this.items.delete(productId);
            this.updateTotal();
            
            this.emit('itemRemoved', {
                product: item.product,
                removedQuantity: item.quantity,
                cartTotal: this.total,
                itemCount: this.items.size
            });
            
            return true;
        }
        return false;
    }
    
    updateQuantity(productId, newQuantity) {
        if (newQuantity <= 0) {
            return this.removeItem(productId);
        }
        
        if (this.items.has(productId)) {
            const item = this.items.get(productId);
            const oldQuantity = item.quantity;
            item.quantity = newQuantity;
            
            this.updateTotal();
            
            this.emit('quantityChanged', {
                product: item.product,
                oldQuantity,
                newQuantity,
                cartTotal: this.total
            });
            
            return true;
        }
        return false;
    }
    
    updateTotal() {
        const oldTotal = this.total;
        this.total = 0;
        
        this.items.forEach(item => {
            this.total += item.product.price * item.quantity;
        });
        
        this.total = Math.round(this.total * 100) / 100;
        
        if (oldTotal !== this.total) {
            this.emit('totalChanged', {
                oldTotal,
                newTotal: this.total,
                itemCount: this.items.size
            });
        }
    }
    
    getItems() {
        return Array.from(this.items.values());
    }
    
    getTotal() {
        return this.total;
    }
}

// Usage with multiple observers
const cart = new ShoppingCart();

// UI observer
cart.on('itemAdded', (data) => {
    console.log(\`🛒 Added \${data.quantity}x \${data.product.name}\`);
});

cart.on('totalChanged', (data) => {
    console.log(\`💰 Total: $\${data.oldTotal} → $\${data.newTotal}\`);
});

// Notification observer
cart.on('itemAdded', (data) => {
    if (data.cartTotal > 100) {
        console.log(\`🎉 You qualify for free shipping!\`);
    }
});

// Analytics observer
cart.on('itemRemoved', (data) => {
    console.log(\`📊 Analytics: Removed \${data.product.name}\`);
});

// Test the cart
const product1 = { id: 1, name: 'Laptop', price: 999 };
const product2 = { id: 2, name: 'Mouse', price: 25 };

cart.addItem(product1);
cart.addItem(product2);
cart.updateQuantity(1, 2);
cart.removeItem(2);`
        }
    ],
    exercise: {
        title: 'Build a Newsletter System',
        description: 'Create a newsletter system where subscribers are notified when new content is published.',
        hint: 'Use the EventEmitter pattern to manage subscribers and send notifications.',
        requirements: [
            'Create a Newsletter class that extends EventEmitter',
            'Implement subscribe and unsubscribe methods',
            'Add a publish method that notifies all subscribers',
            'Support different types of newsletters (tech, sports, etc.)',
            'Track subscription statistics'
        ],
        starterCode: `class Newsletter extends EventEmitter {
    constructor(name) {
        super();
        this.name = name;
        this.subscribers = new Set();
        this.articles = [];
    }
    
    // TODO: Implement subscribe method
    subscribe(email) {
        // Add subscriber and emit 'subscribed' event
    }
    
    // TODO: Implement unsubscribe method
    unsubscribe(email) {
        // Remove subscriber and emit 'unsubscribed' event
    }
    
    // TODO: Implement publish method
    publish(article) {
        // Add article and notify all subscribers
    }
    
    // TODO: Implement getStats method
    getStats() {
        // Return subscription statistics
    }
}

// Test your implementation
const techNews = new Newsletter('Tech News');

techNews.on('subscribed', (email) => {
    console.log(\`✅ \${email} subscribed to \${techNews.name}\`);
});

techNews.on('unsubscribed', (email) => {
    console.log(\`❌ \${email} unsubscribed from \${techNews.name}\`);
});

techNews.on('published', (data) => {
    console.log(\`📰 \${data.subscribers} subscribers notified about: \${data.article.title}\`);
});

techNews.subscribe('alice@example.com');
techNews.subscribe('bob@example.com');
techNews.publish({ title: 'New JavaScript Features', content: '...' });
techNews.unsubscribe('alice@example.com');
console.log('Stats:', techNews.getStats());`,
        
        solution: `class Newsletter extends EventEmitter {
    constructor(name) {
        super();
        this.name = name;
        this.subscribers = new Set();
        this.articles = [];
    }
    
    subscribe(email) {
        if (this.subscribers.has(email)) {
            console.log(\`⚠️ \${email} is already subscribed\`);
            return false;
        }
        
        this.subscribers.add(email);
        this.emit('subscribed', email);
        return true;
    }
    
    unsubscribe(email) {
        if (!this.subscribers.has(email)) {
            console.log(\`⚠️ \${email} is not subscribed\`);
            return false;
        }
        
        this.subscribers.delete(email);
        this.emit('unsubscribed', email);
        return true;
    }
    
    publish(article) {
        article.id = this.articles.length + 1;
        article.publishedAt = new Date();
        this.articles.push(article);
        
        const data = {
            article,
            subscribers: this.subscribers.size,
            newsletter: this.name
        };
        
        this.emit('published', data);
        
        // Notify each subscriber
        this.subscribers.forEach(email => {
            this.emit('notification', {
                email,
                article,
                newsletter: this.name
            });
        });
        
        return article;
    }
    
    getStats() {
        return {
            name: this.name,
            subscribers: this.subscribers.size,
            articles: this.articles.length,
            subscriberList: Array.from(this.subscribers)
        };
    }
    
    getSubscribers() {
        return Array.from(this.subscribers);
    }
    
    getArticles() {
        return [...this.articles];
    }
}

// Test the implementation
const techNews = new Newsletter('Tech News');

techNews.on('subscribed', (email) => {
    console.log(\`✅ \${email} subscribed to \${techNews.name}\`);
});

techNews.on('unsubscribed', (email) => {
    console.log(\`❌ \${email} unsubscribed from \${techNews.name}\`);
});

techNews.on('published', (data) => {
    console.log(\`📰 \${data.subscribers} subscribers notified about: \${data.article.title}\`);
});

techNews.on('notification', (data) => {
    console.log(\`📧 Email sent to \${data.email}: "\${data.article.title}"\`);
});

techNews.subscribe('alice@example.com');
techNews.subscribe('bob@example.com');
techNews.publish({ title: 'New JavaScript Features', content: '...' });
techNews.unsubscribe('alice@example.com');
console.log('Stats:', techNews.getStats());`
    }
};
