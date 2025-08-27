// Design Patterns Data - Modular MVP Edition
// Combines all individual pattern files into one interface

// Initialize patterns data structure
window.PatternsData = {};

// Function to load patterns dynamically
window.loadPatterns = function() {
    // Add patterns from individual files
    if (window.SingletonPattern) {
        window.PatternsData.singleton = window.SingletonPattern;
    }
    
    if (window.ObserverPattern) {
        window.PatternsData.observer = window.ObserverPattern;
    }
    
    if (window.FactoryPattern) {
        window.PatternsData.factory = window.FactoryPattern;
    }
    
    if (window.BuilderPattern) {
        window.PatternsData.builder = window.BuilderPattern;
    }
    
    if (window.AbstractFactoryPattern) {
        window.PatternsData['abstract-factory'] = window.AbstractFactoryPattern;
    }
    
    if (window.PrototypePattern) {
        window.PatternsData.prototype = window.PrototypePattern;
    }
    
    if (window.StrategyPattern) {
        window.PatternsData.strategy = window.StrategyPattern;
    }
    
    if (window.CommandPattern) {
        window.PatternsData.command = window.CommandPattern;
    }
    
    if (window.StatePattern) {
        window.PatternsData.state = window.StatePattern;
    }
    
    if (window.TemplateMethodPattern) {
        window.PatternsData['template-method'] = window.TemplateMethodPattern;
    }
    
    if (window.AdapterPattern) {
        window.PatternsData.adapter = window.AdapterPattern;
    }
    
    if (window.DecoratorPattern) {
        window.PatternsData.decorator = window.DecoratorPattern;
    }
    
    if (window.FacadePattern) {
        window.PatternsData.facade = window.FacadePattern;
    }
    
    console.log('✅ Loaded patterns:', Object.keys(window.PatternsData));
    console.log('📊 Pattern statistics:', window.getPatternStats());
};

// Helper functions
window.getPattern = function(key) {
    return window.PatternsData[key] || null;
};

window.getAllPatterns = function() {
    return Object.keys(window.PatternsData).map(key => ({
        key,
        ...window.PatternsData[key]
    }));
};

window.getPatternsByCategory = function(category) {
    return Object.keys(window.PatternsData)
        .filter(key => window.PatternsData[key].category === category)
        .map(key => ({
            key,
            ...window.PatternsData[key]
        }));
};

window.getPatternsByDifficulty = function(difficulty) {
    return Object.keys(window.PatternsData)
        .filter(key => window.PatternsData[key].difficulty === difficulty)
        .map(key => ({
            key,
            ...window.PatternsData[key]
        }));
};

window.searchPatterns = function(query) {
    const searchTerm = query.toLowerCase();
    return Object.keys(window.PatternsData)
        .filter(key => {
            const pattern = window.PatternsData[key];
            return pattern.name.toLowerCase().includes(searchTerm) ||
                   pattern.category.toLowerCase().includes(searchTerm) ||
                   pattern.intent.toLowerCase().includes(searchTerm) ||
                   pattern.useCases.some(useCase => 
                       useCase.toLowerCase().includes(searchTerm)
                   );
        })
        .map(key => ({
            key,
            ...window.PatternsData[key]
        }));
};

// Get pattern statistics
window.getPatternStats = function() {
    const patterns = Object.values(window.PatternsData);
    
    const categories = patterns.reduce((acc, pattern) => {
        acc[pattern.category] = (acc[pattern.category] || 0) + 1;
        return acc;
    }, {});
    
    const difficulties = patterns.reduce((acc, pattern) => {
        acc[pattern.difficulty] = (acc[pattern.difficulty] || 0) + 1;
        return acc;
    }, {});
    
    return {
        total: patterns.length,
        categories,
        difficulties,
        available: Object.keys(window.PatternsData)
    };
};

// Auto-load patterns when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(window.loadPatterns, 100);
    });
} else {
    setTimeout(window.loadPatterns, 100);
}

console.log('📚 Design Patterns Data System loaded - MVP Edition');
