// State Pattern - Complete Implementation

window.StatePattern = {
    name: 'State',
    category: 'behavioral',
    difficulty: 'intermediate',
    intent: 'Allow an object to alter its behavior when its internal state changes. The object will appear to change its class.',
    problem: 'Objects with state-dependent behavior often use complex conditional statements. This leads to difficult-to-maintain code when adding new states or behaviors.',
    solution: 'Extract state-specific behaviors into separate classes and delegate state-dependent operations to these state objects. The context switches between state objects as needed.',
    useCases: [
        'User interface components (buttons, forms)',
        'Game character states (idle, running, jumping)',
        'Network connections (connecting, connected, disconnected)',
        'Document workflow (draft, review, approved)',
        'Media players (playing, paused, stopped)',
        'Traffic lights and state machines'
    ],
    code: `// State Pattern - Media Player Example

// State Interface
class PlayerState {
    constructor(player) {
        this.player = player;
    }
    
    play() {
        throw new Error('play method must be implemented');
    }
    
    pause() {
        throw new Error('pause method must be implemented');
    }
    
    stop() {
        throw new Error('stop method must be implemented');
    }
    
    next() {
        throw new Error('next method must be implemented');
    }
    
    previous() {
        throw new Error('previous method must be implemented');
    }
    
    getStateName() {
        throw new Error('getStateName method must be implemented');
    }
    
    getAvailableActions() {
        throw new Error('getAvailableActions method must be implemented');
    }
}

// Context Class - Media Player
class MediaPlayer {
    constructor() {
        this.playlist = [
            'Song 1 - Artist A',
            'Song 2 - Artist B', 
            'Song 3 - Artist C',
            'Song 4 - Artist D',
            'Song 5 - Artist E'
        ];
        this.currentTrack = 0;
        this.volume = 50;
        this.position = 0; // seconds
        this.duration = 240; // seconds
        
        // Initialize with stopped state
        this.stoppedState = new StoppedState(this);
        this.playingState = new PlayingState(this);
        this.pausedState = new PausedState(this);
        this.loadingState = new LoadingState(this);
        this.errorState = new ErrorState(this);
        
        this.currentState = this.stoppedState;
        this.history = [];
    }
    
    // State transition method
    setState(newState) {
        console.log(\`🔄 State transition: \${this.currentState.getStateName()} → \${newState.getStateName()}\`);
        this.history.push({
            from: this.currentState.getStateName(),
            to: newState.getStateName(),
            timestamp: new Date(),
            track: this.getCurrentTrack()
        });
        this.currentState = newState;
    }
    
    // Delegate methods to current state
    play() {
        this.currentState.play();
    }
    
    pause() {
        this.currentState.pause();
    }
    
    stop() {
        this.currentState.stop();
    }
    
    next() {
        this.currentState.next();
    }
    
    previous() {
        this.currentState.previous();
    }
    
    // Player functionality methods
    getCurrentTrack() {
        return {
            index: this.currentTrack,
            title: this.playlist[this.currentTrack],
            position: this.position,
            duration: this.duration
        };
    }
    
    setVolume(level) {
        this.volume = Math.max(0, Math.min(100, level));
        console.log(\`🔊 Volume set to \${this.volume}%\`);
    }
    
    seek(seconds) {
        this.position = Math.max(0, Math.min(this.duration, seconds));
        console.log(\`⏭️ Seeking to \${this.position}s\`);
    }
    
    loadTrack(index) {
        if (index >= 0 && index < this.playlist.length) {
            this.currentTrack = index;
            this.position = 0;
            this.duration = 180 + Math.random() * 120; // Random duration 3-5 minutes
            console.log(\`💿 Loaded: \${this.playlist[this.currentTrack]} (Duration: \${Math.floor(this.duration/60)}:\${String(this.duration%60).padStart(2, '0')})\`);
        }
    }
    
    hasNextTrack() {
        return this.currentTrack < this.playlist.length - 1;
    }
    
    hasPreviousTrack() {
        return this.currentTrack > 0;
    }
    
    getStatus() {
        return {
            state: this.currentState.getStateName(),
            availableActions: this.currentState.getAvailableActions(),
            track: this.getCurrentTrack(),
            volume: this.volume,
            playlistLength: this.playlist.length
        };
    }
    
    getStateHistory() {
        return this.history.slice(-10); // Last 10 transitions
    }
}

// Concrete States
class StoppedState extends PlayerState {
    play() {
        console.log(\`▶️ Starting playback: \${this.player.getCurrentTrack().title}\`);
        this.player.position = 0;
        this.player.setState(this.player.playingState);
    }
    
    pause() {
        console.log('⚠️ Cannot pause - player is stopped');
    }
    
    stop() {
        console.log('⚠️ Player is already stopped');
    }
    
    next() {
        if (this.player.hasNextTrack()) {
            this.player.currentTrack++;
            this.player.loadTrack(this.player.currentTrack);
            console.log('⏭️ Moved to next track (stopped)');
        } else {
            console.log('⚠️ No next track available');
        }
    }
    
    previous() {
        if (this.player.hasPreviousTrack()) {
            this.player.currentTrack--;
            this.player.loadTrack(this.player.currentTrack);
            console.log('⏮️ Moved to previous track (stopped)');
        } else {
            console.log('⚠️ No previous track available');
        }
    }
    
    getStateName() {
        return 'Stopped';
    }
    
    getAvailableActions() {
        return ['play', 'next', 'previous'];
    }
}

class PlayingState extends PlayerState {
    constructor(player) {
        super(player);
        this.playbackInterval = null;
    }
    
    play() {
        console.log('⚠️ Already playing');
    }
    
    pause() {
        console.log('⏸️ Playback paused');
        this.stopPlaybackTimer();
        this.player.setState(this.player.pausedState);
    }
    
    stop() {
        console.log('⏹️ Playback stopped');
        this.stopPlaybackTimer();
        this.player.position = 0;
        this.player.setState(this.player.stoppedState);
    }
    
    next() {
        if (this.player.hasNextTrack()) {
            this.stopPlaybackTimer();
            this.player.currentTrack++;
            this.player.loadTrack(this.player.currentTrack);
            console.log('⏭️ Skipped to next track');
            this.startPlaybackTimer();
        } else {
            console.log('⚠️ No next track - stopping playback');
            this.stop();
        }
    }
    
    previous() {
        if (this.player.position > 3 || !this.player.hasPreviousTrack()) {
            // Restart current track if > 3 seconds or no previous track
            console.log('⏮️ Restarting current track');
            this.player.position = 0;
        } else {
            this.stopPlaybackTimer();
            this.player.currentTrack--;
            this.player.loadTrack(this.player.currentTrack);
            console.log('⏮️ Moved to previous track');
            this.startPlaybackTimer();
        }
    }
    
    startPlaybackTimer() {
        this.playbackInterval = setInterval(() => {
            this.player.position++;
            if (this.player.position >= this.player.duration) {
                console.log('🎵 Track finished');
                if (this.player.hasNextTrack()) {
                    this.next();
                } else {
                    console.log('📻 Playlist finished');
                    this.stop();
                }
            }
        }, 1000);
    }
    
    stopPlaybackTimer() {
        if (this.playbackInterval) {
            clearInterval(this.playbackInterval);
            this.playbackInterval = null;
        }
    }
    
    getStateName() {
        return 'Playing';
    }
    
    getAvailableActions() {
        return ['pause', 'stop', 'next', 'previous'];
    }
}

class PausedState extends PlayerState {
    play() {
        console.log(\`▶️ Resuming playback: \${this.player.getCurrentTrack().title}\`);
        console.log(\`📍 Resuming from \${this.player.position}s\`);
        this.player.setState(this.player.playingState);
    }
    
    pause() {
        console.log('⚠️ Already paused');
    }
    
    stop() {
        console.log('⏹️ Stopped from paused state');
        this.player.position = 0;
        this.player.setState(this.player.stoppedState);
    }
    
    next() {
        if (this.player.hasNextTrack()) {
            this.player.currentTrack++;
            this.player.loadTrack(this.player.currentTrack);
            console.log('⏭️ Moved to next track (paused)');
        } else {
            console.log('⚠️ No next track available');
        }
    }
    
    previous() {
        if (this.player.hasPreviousTrack()) {
            this.player.currentTrack--;
            this.player.loadTrack(this.player.currentTrack);
            console.log('⏮️ Moved to previous track (paused)');
        } else {
            console.log('⚠️ No previous track available');
        }
    }
    
    getStateName() {
        return 'Paused';
    }
    
    getAvailableActions() {
        return ['play', 'stop', 'next', 'previous'];
    }
}

class LoadingState extends PlayerState {
    constructor(player) {
        super(player);
        this.loadingTimeout = null;
    }
    
    startLoading(callback, delay = 2000) {
        console.log('🔄 Loading track...');
        this.loadingTimeout = setTimeout(() => {
            callback();
        }, delay);
    }
    
    play() {
        console.log('⚠️ Please wait - track is loading');
    }
    
    pause() {
        console.log('⚠️ Cannot pause - track is loading');
    }
    
    stop() {
        console.log('⏹️ Stopped loading');
        if (this.loadingTimeout) {
            clearTimeout(this.loadingTimeout);
            this.loadingTimeout = null;
        }
        this.player.setState(this.player.stoppedState);
    }
    
    next() {
        console.log('⚠️ Please wait - track is loading');
    }
    
    previous() {
        console.log('⚠️ Please wait - track is loading');
    }
    
    getStateName() {
        return 'Loading';
    }
    
    getAvailableActions() {
        return ['stop'];
    }
}

class ErrorState extends PlayerState {
    constructor(player) {
        super(player);
        this.errorMessage = '';
    }
    
    setError(message) {
        this.errorMessage = message;
        console.log(\`❌ Error: \${message}\`);
    }
    
    play() {
        console.log('❌ Cannot play - player in error state');
        console.log(\`Error: \${this.errorMessage}\`);
    }
    
    pause() {
        console.log('❌ Cannot pause - player in error state');
    }
    
    stop() {
        console.log('🔧 Resetting from error state');
        this.errorMessage = '';
        this.player.setState(this.player.stoppedState);
    }
    
    next() {
        console.log('❌ Cannot skip - player in error state');
    }
    
    previous() {
        console.log('❌ Cannot go back - player in error state');
    }
    
    getStateName() {
        return 'Error';
    }
    
    getAvailableActions() {
        return ['stop'];
    }
}

// Usage Example
console.log('=== State Pattern Demo ===');

const player = new MediaPlayer();

console.log('\\n🎵 Initial Status:');
console.log(player.getStatus());

console.log('\\n▶️ Testing Play from Stopped:');
player.play();

console.log('\\n⏸️ Testing Pause:');
setTimeout(() => {
    player.pause();
    
    console.log('\\n▶️ Testing Resume:');
    player.play();
    
    console.log('\\n⏭️ Testing Next Track:');
    player.next();
    
    console.log('\\n⏹️ Testing Stop:');
    player.stop();
    
    console.log('\\n🔄 Testing Loading State:');
    player.setState(player.loadingState);
    player.loadingState.startLoading(() => {
        console.log('✅ Loading completed');
        player.setState(player.stoppedState);
    }, 1000);
    
    setTimeout(() => {
        console.log('\\n❌ Testing Error State:');
        player.setState(player.errorState);
        player.errorState.setError('Network connection lost');
        player.play();
        player.stop(); // Reset from error
        
        console.log('\\n📊 Final Status:');
        console.log(player.getStatus());
        
        console.log('\\n📜 State History:');
        player.getStateHistory().forEach((transition, index) => {
            console.log(\`\${index + 1}. \${transition.from} → \${transition.to} | \${transition.track.title}\`);
        });
    }, 1500);
}, 1000);`,
    
    example: `// Real Example: Order Processing State Machine
class OrderState {
    constructor(order) {
        this.order = order;
    }
    
    confirm() { throw new Error('confirm not implemented'); }
    pay() { throw new Error('pay not implemented'); }
    ship() { throw new Error('ship not implemented'); }
    deliver() { throw new Error('deliver not implemented'); }
    cancel() { throw new Error('cancel not implemented'); }
    return() { throw new Error('return not implemented'); }
    
    getStateName() { throw new Error('getStateName not implemented'); }
    getAllowedActions() { throw new Error('getAllowedActions not implemented'); }
}

class Order {
    constructor(orderId, items, customerInfo) {
        this.orderId = orderId;
        this.items = items;
        this.customerInfo = customerInfo;
        this.totalAmount = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        this.createdAt = new Date();
        this.statusHistory = [];
        
        // Initialize states
        this.pendingState = new PendingState(this);
        this.confirmedState = new ConfirmedState(this);
        this.paidState = new PaidState(this);
        this.shippedState = new ShippedState(this);
        this.deliveredState = new DeliveredState(this);
        this.cancelledState = new CancelledState(this);
        this.returnedState = new ReturnedState(this);
        
        // Start in pending state
        this.currentState = this.pendingState;
        this.logStateChange('Order Created', this.pendingState.getStateName());
    }
    
    setState(newState, action = 'State Change') {
        const oldStateName = this.currentState.getStateName();
        const newStateName = newState.getStateName();
        
        console.log(\`📦 Order \${this.orderId}: \${oldStateName} → \${newStateName}\`);
        this.currentState = newState;
        this.logStateChange(action, newStateName);
    }
    
    logStateChange(action, stateName) {
        this.statusHistory.push({
            action,
            state: stateName,
            timestamp: new Date(),
            totalAmount: this.totalAmount
        });
    }
    
    // Delegate methods to current state
    confirm() { this.currentState.confirm(); }
    pay() { this.currentState.pay(); }
    ship() { this.currentState.ship(); }
    deliver() { this.currentState.deliver(); }
    cancel() { this.currentState.cancel(); }
    return() { this.currentState.return(); }
    
    getStatus() {
        return {
            orderId: this.orderId,
            state: this.currentState.getStateName(),
            allowedActions: this.currentState.getAllowedActions(),
            totalAmount: this.totalAmount,
            itemCount: this.items.length,
            customerEmail: this.customerInfo.email,
            createdAt: this.createdAt
        };
    }
    
    getStatusHistory() {
        return this.statusHistory;
    }
    
    canTransitionTo(stateName) {
        const allowedStates = {
            'Pending': ['Confirmed', 'Cancelled'],
            'Confirmed': ['Paid', 'Cancelled'],
            'Paid': ['Shipped', 'Cancelled'],
            'Shipped': ['Delivered', 'Returned'],
            'Delivered': ['Returned'],
            'Cancelled': [],
            'Returned': []
        };
        
        return allowedStates[this.currentState.getStateName()]?.includes(stateName) || false;
    }
}

// Concrete States
class PendingState extends OrderState {
    confirm() {
        console.log(\`✅ Order \${this.order.orderId} confirmed - awaiting payment\`);
        this.order.setState(this.order.confirmedState, 'Order Confirmed');
    }
    
    pay() { console.log('❌ Cannot pay - order must be confirmed first'); }
    ship() { console.log('❌ Cannot ship - order not confirmed'); }
    deliver() { console.log('❌ Cannot deliver - order not confirmed'); }
    return() { console.log('❌ Cannot return - order not delivered'); }
    
    cancel() {
        console.log(\`❌ Order \${this.order.orderId} cancelled\`);
        this.order.setState(this.order.cancelledState, 'Order Cancelled');
    }
    
    getStateName() { return 'Pending'; }
    getAllowedActions() { return ['confirm', 'cancel']; }
}

class ConfirmedState extends OrderState {
    confirm() { console.log('⚠️ Order already confirmed'); }
    
    pay() {
        console.log(\`💳 Payment processed for order \${this.order.orderId} ($\${this.order.totalAmount.toFixed(2)})\`);
        this.order.setState(this.order.paidState, 'Payment Processed');
    }
    
    ship() { console.log('❌ Cannot ship - payment required first'); }
    deliver() { console.log('❌ Cannot deliver - payment required first'); }
    return() { console.log('❌ Cannot return - order not delivered'); }
    
    cancel() {
        console.log(\`❌ Order \${this.order.orderId} cancelled after confirmation\`);
        this.order.setState(this.order.cancelledState, 'Order Cancelled');
    }
    
    getStateName() { return 'Confirmed'; }
    getAllowedActions() { return ['pay', 'cancel']; }
}

class PaidState extends OrderState {
    confirm() { console.log('⚠️ Order already confirmed and paid'); }
    pay() { console.log('⚠️ Order already paid'); }
    
    ship() {
        const trackingNumber = 'TRK' + Math.random().toString(36).substring(2, 15).toUpperCase();
        console.log(\`🚚 Order \${this.order.orderId} shipped - Tracking: \${trackingNumber}\`);
        this.order.trackingNumber = trackingNumber;
        this.order.setState(this.order.shippedState, 'Order Shipped');
    }
    
    deliver() { console.log('❌ Cannot deliver - order must be shipped first'); }
    return() { console.log('❌ Cannot return - order not delivered'); }
    
    cancel() {
        console.log(\`❌ Order \${this.order.orderId} cancelled - refund will be processed\`);
        this.order.setState(this.order.cancelledState, 'Order Cancelled - Refund Processing');
    }
    
    getStateName() { return 'Paid'; }
    getAllowedActions() { return ['ship', 'cancel']; }
}

class ShippedState extends OrderState {
    confirm() { console.log('⚠️ Order already confirmed and shipped'); }
    pay() { console.log('⚠️ Order already paid'); }
    ship() { console.log('⚠️ Order already shipped'); }
    
    deliver() {
        console.log(\`📫 Order \${this.order.orderId} delivered to \${this.order.customerInfo.address}\`);
        this.order.deliveredAt = new Date();
        this.order.setState(this.order.deliveredState, 'Order Delivered');
    }
    
    cancel() { console.log('❌ Cannot cancel - order already shipped'); }
    
    return() {
        console.log(\`🔄 Return initiated for order \${this.order.orderId} while in transit\`);
        this.order.setState(this.order.returnedState, 'Return Initiated - In Transit');
    }
    
    getStateName() { return 'Shipped'; }
    getAllowedActions() { return ['deliver', 'return']; }
}

class DeliveredState extends OrderState {
    confirm() { console.log('⚠️ Order already completed'); }
    pay() { console.log('⚠️ Order already completed'); }
    ship() { console.log('⚠️ Order already completed'); }
    deliver() { console.log('⚠️ Order already delivered'); }
    cancel() { console.log('❌ Cannot cancel - order already delivered'); }
    
    return() {
        const daysSinceDelivery = (new Date() - this.order.deliveredAt) / (1000 * 60 * 60 * 24);
        if (daysSinceDelivery <= 30) {
            console.log(\`🔄 Return authorized for order \${this.order.orderId}\`);
            this.order.setState(this.order.returnedState, 'Return Authorized');
        } else {
            console.log('❌ Return period expired (30 days)');
        }
    }
    
    getStateName() { return 'Delivered'; }
    getAllowedActions() { return ['return']; }
}

class CancelledState extends OrderState {
    confirm() { console.log('❌ Cannot confirm - order cancelled'); }
    pay() { console.log('❌ Cannot pay - order cancelled'); }
    ship() { console.log('❌ Cannot ship - order cancelled'); }
    deliver() { console.log('❌ Cannot deliver - order cancelled'); }
    cancel() { console.log('⚠️ Order already cancelled'); }
    return() { console.log('❌ Cannot return - order was cancelled'); }
    
    getStateName() { return 'Cancelled'; }
    getAllowedActions() { return []; }
}

class ReturnedState extends OrderState {
    confirm() { console.log('❌ Cannot confirm - order returned'); }
    pay() { console.log('❌ Cannot pay - order returned'); }
    ship() { console.log('❌ Cannot ship - order returned'); }
    deliver() { console.log('❌ Cannot deliver - order returned'); }
    cancel() { console.log('❌ Cannot cancel - order returned'); }
    return() { console.log('⚠️ Order already returned'); }
    
    getStateName() { return 'Returned'; }
    getAllowedActions() { return []; }
}

// Usage Example
console.log('\\n=== Order State Machine Example ===');

const order = new Order('ORD-2024-001', [
    { name: 'Laptop', price: 999.99, quantity: 1 },
    { name: 'Mouse', price: 29.99, quantity: 2 }
], {
    email: 'customer@example.com',
    address: '123 Main St, City, State 12345'
});

console.log('\\n📦 New Order Status:');
console.log(order.getStatus());

console.log('\\n🔄 Processing Order Lifecycle:');
order.confirm();
order.pay();
order.ship();
order.deliver();

console.log('\\n📊 Final Order Status:');
console.log(order.getStatus());

console.log('\\n📜 Order Status History:');
order.getStatusHistory().forEach((entry, index) => {
    console.log(\`\${index + 1}. \${entry.action} → \${entry.state} (\${entry.timestamp.toLocaleTimeString()})\`);
});

console.log('\\n🔄 Testing Return:');
order.return();

console.log('\\n📊 Final Status After Return:');
console.log(order.getStatus());`,
    
    exercise: {
        title: 'Build a Traffic Light State Machine',
        description: 'Create a state pattern for a traffic light system that handles different light states with proper transitions and timing.',
        hint: 'Think about traffic light states (Red, Yellow, Green) and their transitions. Consider pedestrian crossing requests and emergency vehicle priority.',
        requirements: [
            'Create TrafficLightState base class',
            'Implement RedLight, YellowLight, and GreenLight states',
            'Handle normal cycling between states',
            'Support pedestrian crossing requests',
            'Handle emergency vehicle priority',
            'Include timing and safety validations',
            'Track state transition history'
        ],
        starterCode: `// TODO: Implement State pattern for traffic light system

class TrafficLightState {
    // Base traffic light state
}

class RedLight extends TrafficLightState {
    // Red light state implementation
}

class YellowLight extends TrafficLightState {
    // Yellow light state implementation
}

class GreenLight extends TrafficLightState {
    // Green light state implementation
}

class TrafficLight {
    // Traffic light context class
}

// Test your implementation:
const trafficLight = new TrafficLight();

console.log('Initial state:', trafficLight.getStatus());

// Normal cycle
trafficLight.cycle(); // Should go to next state
trafficLight.cycle(); // Continue cycling

// Test pedestrian crossing
trafficLight.requestCrossing();

// Test emergency vehicle
trafficLight.emergencyOverride();

console.log('Final state:', trafficLight.getStatus());
console.log('State history:', trafficLight.getStateHistory());`,
        
        solution: `class TrafficLightState {
    constructor(light) {
        this.light = light;
        this.minimumDuration = 0; // Minimum time in this state (seconds)
        this.enteredAt = null;
    }
    
    enter() {
        this.enteredAt = new Date();
        console.log(\`🚦 Entered \${this.getStateName()} state at \${this.enteredAt.toLocaleTimeString()}\`);
    }
    
    exit() {
        const duration = this.enteredAt ? (new Date() - this.enteredAt) / 1000 : 0;
        console.log(\`🚦 Exiting \${this.getStateName()} state after \${duration.toFixed(1)}s\`);
    }
    
    cycle() {
        throw new Error('cycle method must be implemented');
    }
    
    requestCrossing() {
        throw new Error('requestCrossing method must be implemented');
    }
    
    emergencyOverride() {
        throw new Error('emergencyOverride method must be implemented');
    }
    
    canTransition() {
        if (!this.enteredAt) return true;
        const elapsed = (new Date() - this.enteredAt) / 1000;
        return elapsed >= this.minimumDuration;
    }
    
    getStateName() {
        throw new Error('getStateName method must be implemented');
    }
    
    getColor() {
        throw new Error('getColor method must be implemented');
    }
    
    getAllowedActions() {
        throw new Error('getAllowedActions method must be implemented');
    }
    
    getDisplayInfo() {
        const elapsed = this.enteredAt ? (new Date() - this.enteredAt) / 1000 : 0;
        return {
            state: this.getStateName(),
            color: this.getColor(),
            duration: elapsed.toFixed(1),
            canTransition: this.canTransition(),
            allowedActions: this.getAllowedActions()
        };
    }
}

class RedLight extends TrafficLightState {
    constructor(light) {
        super(light);
        this.minimumDuration = 5; // 5 seconds minimum
    }
    
    enter() {
        super.enter();
        this.light.pedestrianSignal = 'WALK';
        this.light.clearPedestrianRequest();
    }
    
    cycle() {
        if (!this.canTransition()) {
            console.log(\`⚠️ Must wait \${(this.minimumDuration - (new Date() - this.enteredAt) / 1000).toFixed(1)}s more\`);
            return false;
        }
        
        console.log('🟢 Red → Green (Normal cycle)');
        this.exit();
        this.light.setState(this.light.greenState, 'Normal Cycle');
        return true;
    }
    
    requestCrossing() {
        console.log('🚶 Pedestrian crossing already active (Red light)');
        return true;
    }
    
    emergencyOverride() {
        console.log('🚨 Emergency vehicle detected - maintaining red light for safety');
        // Stay red for emergency vehicle to pass through intersection
        return true;
    }
    
    getStateName() { return 'Red'; }
    getColor() { return '🔴'; }
    getAllowedActions() { return ['cycle', 'emergencyOverride']; }
}

class YellowLight extends TrafficLightState {
    constructor(light) {
        super(light);
        this.minimumDuration = 3; // 3 seconds minimum
    }
    
    enter() {
        super.enter();
        this.light.pedestrianSignal = 'DON\\'T WALK';
        console.log('⚠️ Caution - prepare to stop');
    }
    
    cycle() {
        if (!this.canTransition()) {
            console.log(\`⚠️ Must wait \${(this.minimumDuration - (new Date() - this.enteredAt) / 1000).toFixed(1)}s more\`);
            return false;
        }
        
        console.log('🔴 Yellow → Red (Normal cycle)');
        this.exit();
        this.light.setState(this.light.redState, 'Normal Cycle');
        return true;
    }
    
    requestCrossing() {
        console.log('🚶 Pedestrian crossing request noted - will activate at next red light');
        this.light.pedestrianRequested = true;
        return false; // Cannot immediately honor during yellow
    }
    
    emergencyOverride() {
        if (this.canTransition()) {
            console.log('🚨 Emergency override - immediately to red light');
            this.exit();
            this.light.setState(this.light.redState, 'Emergency Override');
            return true;
        } else {
            console.log('🚨 Emergency override pending - will activate red after minimum yellow duration');
            this.light.emergencyPending = true;
            return false;
        }
    }
    
    getStateName() { return 'Yellow'; }
    getColor() { return '🟡'; }
    getAllowedActions() { return ['cycle', 'requestCrossing', 'emergencyOverride']; }
}

class GreenLight extends TrafficLightState {
    constructor(light) {
        super(light);
        this.minimumDuration = 8; // 8 seconds minimum
        this.normalDuration = 15; // Normal green duration
    }
    
    enter() {
        super.enter();
        this.light.pedestrianSignal = 'DON\\'T WALK';
        console.log('✅ Proceed with caution');
        
        // Set timer for normal duration
        this.normalTimer = setTimeout(() => {
            if (this.light.currentState === this) {
                console.log('⏰ Normal green duration expired - ready to cycle');
                this.light.readyToCycle = true;
            }
        }, this.normalDuration * 1000);
    }
    
    exit() {
        super.exit();
        if (this.normalTimer) {
            clearTimeout(this.normalTimer);
            this.normalTimer = null;
        }
    }
    
    cycle() {
        if (!this.canTransition()) {
            console.log(\`⚠️ Must wait \${(this.minimumDuration - (new Date() - this.enteredAt) / 1000).toFixed(1)}s more\`);
            return false;
        }
        
        console.log('🟡 Green → Yellow (Normal cycle)');
        this.exit();
        this.light.setState(this.light.yellowState, 'Normal Cycle');
        return true;
    }
    
    requestCrossing() {
        if (!this.canTransition()) {
            console.log('🚶 Pedestrian crossing request noted - will process after minimum green duration');
            this.light.pedestrianRequested = true;
            return false;
        }
        
        console.log('🚶 Pedestrian crossing request - switching to yellow then red');
        this.light.pedestrianRequested = true;
        this.exit();
        this.light.setState(this.light.yellowState, 'Pedestrian Crossing Request');
        return true;
    }
    
    emergencyOverride() {
        if (!this.canTransition()) {
            console.log('🚨 Emergency override pending - will activate after minimum green duration');
            this.light.emergencyPending = true;
            return false;
        }
        
        console.log('🚨 Emergency override - immediately to yellow then red');
        this.exit();
        this.light.setState(this.light.yellowState, 'Emergency Override');
        return true;
    }
    
    getStateName() { return 'Green'; }
    getColor() { return '🟢'; }
    getAllowedActions() { return ['cycle', 'requestCrossing', 'emergencyOverride']; }
}

class TrafficLight {
    constructor(intersectionId = 'Main & First') {
        this.intersectionId = intersectionId;
        this.pedestrianSignal = 'DON\\'T WALK';
        this.pedestrianRequested = false;
        this.emergencyPending = false;
        this.readyToCycle = false;
        
        // State history
        this.stateHistory = [];
        
        // Initialize states
        this.redState = new RedLight(this);
        this.yellowState = new YellowLight(this);
        this.greenState = new GreenLight(this);
        
        // Start with red light (safest)
        this.currentState = null;
        this.setState(this.redState, 'System Initialization');
    }
    
    setState(newState, reason = 'State Change') {
        if (this.currentState) {
            this.currentState.exit();
        }
        
        const transition = {
            from: this.currentState?.getStateName() || 'None',
            to: newState.getStateName(),
            reason: reason,
            timestamp: new Date(),
            pedestrianRequested: this.pedestrianRequested,
            emergencyPending: this.emergencyPending
        };
        
        this.stateHistory.push(transition);
        this.currentState = newState;
        this.currentState.enter();
        
        // Handle pending operations
        this.processPendingOperations();
    }
    
    processPendingOperations() {
        // Handle emergency pending
        if (this.emergencyPending && this.currentState === this.yellowState) {
            this.emergencyPending = false;
            // Emergency will be handled when yellow transitions to red
        }
        
        // Handle pedestrian request
        if (this.pedestrianRequested && this.currentState === this.redState) {
            // Pedestrian crossing is now active
            console.log('🚶‍♂️ Pedestrian crossing now active');
        }
    }
    
    cycle() {
        console.log(\`🔄 Attempting to cycle traffic light at \${this.intersectionId}\`);
        return this.currentState.cycle();
    }
    
    requestCrossing() {
        console.log(\`🚶‍♂️ Pedestrian crossing requested at \${this.intersectionId}\`);
        return this.currentState.requestCrossing();
    }
    
    emergencyOverride() {
        console.log(\`🚨 Emergency vehicle override at \${this.intersectionId}\`);
        return this.currentState.emergencyOverride();
    }
    
    clearPedestrianRequest() {
        if (this.pedestrianRequested) {
            this.pedestrianRequested = false;
            console.log('✅ Pedestrian crossing request cleared');
        }
    }
    
    getStatus() {
        return {
            intersection: this.intersectionId,
            currentState: this.currentState.getDisplayInfo(),
            pedestrianSignal: this.pedestrianSignal,
            pedestrianRequested: this.pedestrianRequested,
            emergencyPending: this.emergencyPending,
            readyToCycle: this.readyToCycle,
            timestamp: new Date()
        };
    }
    
    getStateHistory() {
        return this.stateHistory.slice(-10); // Last 10 transitions
    }
    
    // Automated cycling for demonstration
    startAutoCycle(interval = 10000) {
        this.autoCycleInterval = setInterval(() => {
            if (this.readyToCycle) {
                this.cycle();
                this.readyToCycle = false;
            }
        }, interval);
        
        console.log(\`🔄 Auto-cycling started (every \${interval/1000}s)\`);
    }
    
    stopAutoCycle() {
        if (this.autoCycleInterval) {
            clearInterval(this.autoCycleInterval);
            this.autoCycleInterval = null;
            console.log('⏹️ Auto-cycling stopped');
        }
    }
    
    // Simulation methods
    simulateTraffic() {
        console.log('\\n🚗 Simulating traffic scenarios...');
        
        setTimeout(() => this.cycle(), 1000);
        setTimeout(() => this.cycle(), 4000);
        setTimeout(() => this.requestCrossing(), 7000);
        setTimeout(() => this.cycle(), 10000);
        setTimeout(() => this.emergencyOverride(), 13000);
        
        setTimeout(() => {
            console.log('\\n📊 Simulation complete');
            console.log('Final status:', this.getStatus());
            console.log('\\nState transitions:');
            this.getStateHistory().forEach((t, i) => {
                console.log(\`\${i+1}. \${t.from} → \${t.to} (\${t.reason}) - \${t.timestamp.toLocaleTimeString()}\`);
            });
        }, 16000);
    }
}`
    }
};
