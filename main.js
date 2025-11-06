console.log("CSS Display Property & Positioning Learning Started!");

// Add interactive functionality when the page loads
document.addEventListener('DOMContentLoaded', function() {
    
    // Button click functionality
    const button = document.querySelector('.styled-button');
    const input = document.querySelector('.styled-input');
    
    if (button && input) {
        button.addEventListener('click', function() {
            const name = input.value.trim();
            if (name) {
                alert(`Hello ${name}! Welcome to CSS learning!`);
                console.log(`User entered name: ${name}`);
            } else {
                alert('Please enter your name first!');
            }
        });
    }
    
    // Add click events to hover boxes for mobile devices
    const hoverBoxes = document.querySelectorAll('.hover-box, .hover-box-2');
    hoverBoxes.forEach((box, index) => {
        box.addEventListener('click', function() {
            console.log(`Clicked hover box ${index + 1}`);
            this.style.animation = 'pulse 0.3s ease-in-out';
            setTimeout(() => {
                this.style.animation = '';
            }, 300);
        });
    });
    
    // CSS Playground functionality
    initializePlayground();
    
    // Log positioning examples for learning
    console.log("=== CSS POSITIONING EXAMPLES ===");
    console.log("1. Static: Default positioning (normal document flow)");
    console.log("2. Relative: Positioned relative to its normal position");
    console.log("3. Absolute: Positioned relative to nearest positioned ancestor");
    console.log("4. Fixed: Positioned relative to the viewport (stays in place when scrolling)");
    console.log("5. Sticky: Positioned based on scroll position");
    
    console.log("=== CSS DISPLAY EXAMPLES ===");
    console.log("1. Block: Takes full width, starts on new line");
    console.log("2. Inline: Only takes necessary width, stays on same line");
    console.log("3. Inline-block: Combines benefits of inline and block");
    console.log("4. Flex: Creates flexible layouts");
    console.log("5. Grid: Creates grid-based layouts");
    
    // Demonstrate element dimensions and positions
    setTimeout(() => {
        const elements = {
            'Block Element': document.querySelector('.block-element'),
            'Inline Element': document.querySelector('.inline-element'),
            'Flex Container': document.querySelector('.flex-container'),
            'Grid Container': document.querySelector('.grid-container')
        };
        
        console.log("=== ELEMENT DIMENSIONS ===");
        Object.entries(elements).forEach(([name, element]) => {
            if (element) {
                const rect = element.getBoundingClientRect();
                const styles = window.getComputedStyle(element);
                console.log(`${name}:`, {
                    display: styles.display,
                    width: `${rect.width}px`,
                    height: `${rect.height}px`,
                    position: styles.position
                });
            }
        });
    }, 1000);
    
    // Add scroll event listener to demonstrate sticky positioning
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            const scrollPosition = window.pageYOffset;
            console.log(`Scroll position: ${scrollPosition}px`);
            
            // Check if sticky element is "stuck"
            const stickyElement = document.querySelector('.sticky-box');
            if (stickyElement) {
                const rect = stickyElement.getBoundingClientRect();
                if (rect.top === 0) {
                    console.log("Sticky element is now stuck to the top!");
                }
            }
        }, 100);
    });
    
    // Add keyboard support for better accessibility
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && document.activeElement === input) {
            button.click();
        }
    });
    
    console.log("Interactive functionality loaded! Try:");
    console.log("- Enter your name and click the button");
    console.log("- Hover over the colored boxes");
    console.log("- Scroll down to see sticky and fixed positioning");
    console.log("- Open browser dev tools to inspect elements");
    console.log("- Use the CSS Playground to experiment with styles!");
});

// CSS Playground Functions
function initializePlayground() {
    const cssEditor = document.getElementById('css-editor');
    const resetButton = document.getElementById('reset-css');
    const applyButton = document.getElementById('apply-css');
    const previewContainer = document.querySelector('.preview-container');
    
    if (!cssEditor || !resetButton || !applyButton || !previewContainer) {
        console.log("Playground elements not found");
        return;
    }
    
    // Store original CSS
    const defaultCSS = cssEditor.value;
    
    // Create style element for live CSS
    const playgroundStyle = document.createElement('style');
    playgroundStyle.id = 'playground-styles';
    document.head.appendChild(playgroundStyle);
    
    // Apply CSS function
    function applyCSSToPlayground(cssText) {
        try {
            playgroundStyle.textContent = cssText;
            console.log("CSS applied successfully");
        } catch (error) {
            console.error("Error applying CSS:", error);
        }
    }
    
    // Live CSS editing (apply as you type)
    let typingTimer;
    cssEditor.addEventListener('input', function() {
        clearTimeout(typingTimer);
        typingTimer = setTimeout(() => {
            applyCSSToPlayground(this.value);
        }, 500); // Apply after 500ms of no typing
    });
    
    // Apply button
    applyButton.addEventListener('click', function() {
        applyCSSToPlayground(cssEditor.value);
    });
    
    // Reset button
    resetButton.addEventListener('click', function() {
        cssEditor.value = defaultCSS;
        applyCSSToPlayground(defaultCSS);
        console.log("CSS reset to default");
    });
    
    // Initialize with default CSS
    applyCSSToPlayground(defaultCSS);
    
    console.log("CSS Playground initialized!");
}

// CSS Pulse animation for click effects
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);