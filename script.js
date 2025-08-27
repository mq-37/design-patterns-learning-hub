// Design Patterns Learning Hub - MVP Application

class PatternApp {
    constructor() {
        this.currentPattern = null;
        this.currentTab = 'overview';
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.showSection('home');
        this.waitForPatternsToLoad();
    }
    
    waitForPatternsToLoad() {
        // Wait for patterns to be loaded
        const checkPatterns = () => {
            if (window.PatternsData && Object.keys(window.PatternsData).length > 0) {
                console.log('✅ Patterns loaded, app ready');
            } else {
                setTimeout(checkPatterns, 100);
            }
        };
        checkPatterns();
    }
    
    setupEventListeners() {
        // Navigation links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = link.getAttribute('href').substring(1);
                this.navigate(target);
            });
        });
        
        // Pattern cards
        document.querySelectorAll('.pattern-card').forEach(card => {
            card.addEventListener('click', () => {
                const patternKey = card.dataset.pattern;
                this.showPattern(patternKey);
            });
        });
        
        // Back button
        const backBtn = document.querySelector('.back-btn');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                this.showSection('home');
            });
        }
        
        // Tab buttons
        document.querySelectorAll('.tab').forEach(tab => {
            tab.addEventListener('click', () => {
                const tabName = tab.dataset.tab;
                this.switchTab(tabName);
            });
        });
        
        // Copy code button
        const copyBtn = document.getElementById('copy-code');
        if (copyBtn) {
            copyBtn.addEventListener('click', () => {
                this.copyCode();
            });
        }
        
        // Playground buttons
        const runBtn = document.getElementById('run-code');
        const resetBtn = document.getElementById('reset-code');
        const clearBtn = document.getElementById('clear-output');
        
        if (runBtn) {
            runBtn.addEventListener('click', () => this.runCode());
        }
        
        if (resetBtn) {
            resetBtn.addEventListener('click', () => this.resetCode());
        }
        
        if (clearBtn) {
            clearBtn.addEventListener('click', () => this.clearOutput());
        }
        
        // Exercise buttons
        const hintBtn = document.getElementById('show-hint');
        const solutionBtn = document.getElementById('show-solution');
        
        if (hintBtn) {
            hintBtn.addEventListener('click', () => this.showHint());
        }
        
        if (solutionBtn) {
            solutionBtn.addEventListener('click', () => this.showSolution());
        }
    }
    
    navigate(target) {
        // Update nav active state
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        
        document.querySelector(`[href="#${target}"]`).classList.add('active');
        
        this.showSection(target);
    }
    
    showSection(sectionName) {
        // Hide all sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Show target section
        const targetSection = document.getElementById(sectionName) || document.getElementById('home');
        targetSection.classList.add('active');
    }
    
    showPattern(patternKey) {
        const pattern = window.getPattern(patternKey);
        if (!pattern) {
            console.error('Pattern not found:', patternKey);
            return;
        }
        
        this.currentPattern = patternKey;
        
        // Update pattern header
        document.getElementById('pattern-title').textContent = pattern.name;
        document.getElementById('pattern-category').textContent = pattern.category;
        document.getElementById('pattern-category').className = `pattern-category ${pattern.category}`;
        document.getElementById('pattern-difficulty').textContent = pattern.difficulty;
        document.getElementById('pattern-difficulty').className = `pattern-difficulty ${pattern.difficulty}`;
        
        // Load pattern content
        this.loadPatternContent(pattern);
        
        // Show pattern detail section
        this.showSection('pattern-detail');
        
        // Switch to overview tab
        this.switchTab('overview');
    }
    
    loadPatternContent(pattern) {
        // Load overview content
        document.getElementById('pattern-intent').textContent = pattern.intent;
        document.getElementById('pattern-problem').textContent = pattern.problem;
        document.getElementById('pattern-solution').textContent = pattern.solution;
        
        // Load use cases
        const usesList = document.getElementById('pattern-uses');
        usesList.innerHTML = '';
        pattern.useCases.forEach(useCase => {
            const li = document.createElement('li');
            li.textContent = useCase;
            usesList.appendChild(li);
        });
        
        // Load code content
        document.getElementById('pattern-code').textContent = pattern.code;
        document.getElementById('pattern-example').textContent = pattern.example;
        
        // Highlight syntax
        Prism.highlightElement(document.getElementById('pattern-code'));
        Prism.highlightElement(document.getElementById('pattern-example'));
        
        // Load exercise content
        if (pattern.exercise) {
            this.loadExerciseContent(pattern.exercise);
        }
        
        // Reset playground
        this.resetCode();
    }
    
    loadExerciseContent(exercise) {
        document.getElementById('exercise-title').textContent = exercise.title;
        document.getElementById('exercise-description').textContent = exercise.description;
        
        // Load requirements
        const requirementsList = document.getElementById('exercise-requirements');
        requirementsList.innerHTML = '';
        exercise.requirements.forEach(req => {
    const li = document.createElement('li');
            li.textContent = req;
            requirementsList.appendChild(li);
        });
        
        // Set hint and solution
        document.getElementById('hint-text').textContent = exercise.hint;
        document.getElementById('solution-code').textContent = exercise.solution;
        
        // Highlight solution code
        Prism.highlightElement(document.getElementById('solution-code'));
        
        // Hide hint and solution initially
        document.getElementById('exercise-hint').style.display = 'none';
        document.getElementById('exercise-solution').style.display = 'none';
    }
    
    switchTab(tabName) {
        this.currentTab = tabName;
        
        // Update tab buttons
        document.querySelectorAll('.tab').forEach(tab => {
            tab.classList.remove('active');
        });
        
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
        
        // Update tab panels
        document.querySelectorAll('.tab-panel').forEach(panel => {
            panel.classList.remove('active');
        });
        
        document.getElementById(tabName).classList.add('active');
    }
    
    copyCode() {
        const codeElement = document.getElementById('pattern-code');
        if (codeElement) {
            const text = codeElement.textContent;
            
            if (navigator.clipboard) {
                navigator.clipboard.writeText(text).then(() => {
                    this.showToast('Code copied to clipboard! 📋');
                });
            } else {
                // Fallback
                const textarea = document.createElement('textarea');
                textarea.value = text;
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
                this.showToast('Code copied to clipboard! 📋');
            }
        }
    }
    
    runCode() {
        const codeEditor = document.getElementById('code-editor');
        const outputConsole = document.getElementById('output-console');
        
        if (!codeEditor || !outputConsole) return;
        
        const code = codeEditor.value;
        
        // Clear previous output
        outputConsole.innerHTML = '';
        
        try {
            // Capture console output
            const originalLog = console.log;
            const originalError = console.error;
            const outputs = [];
            
            console.log = (...args) => {
                outputs.push({ type: 'log', content: args.join(' ') });
            };
            
            console.error = (...args) => {
                outputs.push({ type: 'error', content: args.join(' ') });
            };
            
            // Execute code
            const result = eval(code);
            
            // Restore console
            console.log = originalLog;
            console.error = originalError;
            
            // Add result if it exists
            if (result !== undefined) {
                outputs.push({ type: 'result', content: `Result: ${result}` });
            }
            
            // Display outputs
            if (outputs.length === 0) {
                this.addConsoleOutput('Code executed successfully (no output)', 'info');
            } else {
                outputs.forEach(output => {
                    this.addConsoleOutput(output.content, output.type);
                });
            }
            
    } catch (error) {
            this.addConsoleOutput(`Error: ${error.message}`, 'error');
        }
    }
    
    resetCode() {
        const codeEditor = document.getElementById('code-editor');
        if (codeEditor) {
            const pattern = window.getPattern(this.currentPattern);
            if (pattern && pattern.exercise && pattern.exercise.starterCode) {
                codeEditor.value = pattern.exercise.starterCode;
            } else {
                codeEditor.value = `// Try implementing the ${pattern ? pattern.name : 'pattern'} yourself!
console.log('Hello, Design Patterns!');`;
            }
        }
        
        this.clearOutput();
        this.addConsoleOutput('Code reset. Click "Run" to execute...', 'info');
    }
    
    clearOutput() {
        const outputConsole = document.getElementById('output-console');
        if (outputConsole) {
            outputConsole.innerHTML = '';
        }
    }
    
    addConsoleOutput(content, type = 'log') {
        const outputConsole = document.getElementById('output-console');
        if (!outputConsole) return;
        
        const line = document.createElement('div');
        line.className = `console-line ${type}`;
        
        const timestamp = new Date().toLocaleTimeString();
        line.textContent = `[${timestamp}] ${content}`;
        
        outputConsole.appendChild(line);
        outputConsole.scrollTop = outputConsole.scrollHeight;
    }
    
    showHint() {
        const hintDiv = document.getElementById('exercise-hint');
        if (hintDiv) {
            hintDiv.style.display = hintDiv.style.display === 'none' ? 'block' : 'none';
        }
    }
    
    showSolution() {
        const solutionDiv = document.getElementById('exercise-solution');
        if (solutionDiv) {
            solutionDiv.style.display = solutionDiv.style.display === 'none' ? 'block' : 'none';
        }
    }
    
    showToast(message) {
        // Remove existing toasts
        const existingToasts = document.querySelectorAll('.toast');
        existingToasts.forEach(toast => toast.remove());
        
        // Create new toast
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        
        document.body.appendChild(toast);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            if (toast.parentNode) {
                toast.remove();
            }
        }, 3000);
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.app = new PatternApp();
    console.log('🚀 Design Patterns App initialized');
});