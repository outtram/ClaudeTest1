// Mermaid Diagram Editor - Main Application

class MermaidEditor {
    constructor() {
        this.currentZoom = 1;
        this.currentTheme = 'default';
        this.diagramCode = '';
        this.selectedElement = null;
        this.init();
    }

    init() {
        // Initialize Mermaid
        mermaid.initialize({
            startOnLoad: false,
            theme: this.currentTheme,
            securityLevel: 'loose',
            fontFamily: 'Arial',
            flowchart: {
                useMaxWidth: false,
                htmlLabels: true,
                curve: 'basis'
            }
        });

        // Set up event listeners
        this.setupEventListeners();

        // Initial render
        this.renderDiagram();
    }

    setupEventListeners() {
        // Render button
        document.getElementById('renderDiagram').addEventListener('click', () => {
            this.renderDiagram();
        });

        // Copy code button
        document.getElementById('copyCode').addEventListener('click', () => {
            this.copyCode();
        });

        // Diagram type change
        document.getElementById('diagramType').addEventListener('change', (e) => {
            this.loadTemplate(e.target.value);
        });

        // Theme change
        document.getElementById('themeSelect').addEventListener('change', (e) => {
            this.changeTheme(e.target.value);
        });

        // Add node button
        document.getElementById('addNode').addEventListener('click', () => {
            this.addNode();
        });

        // Add connection button
        document.getElementById('addConnection').addEventListener('click', () => {
            this.addConnection();
        });

        // Add label button
        document.getElementById('addLabel').addEventListener('click', () => {
            this.addLabel();
        });

        // Text input changes
        document.getElementById('nodeText').addEventListener('input', (e) => {
            this.updateNodeText(e.target.value);
        });

        // Font size change
        document.getElementById('fontSize').addEventListener('change', (e) => {
            this.updateFontSize(e.target.value);
        });

        // Font family change
        document.getElementById('fontFamily').addEventListener('change', (e) => {
            this.updateFontFamily(e.target.value);
        });

        // Color changes
        document.getElementById('fillColor').addEventListener('change', (e) => {
            this.updateFillColor(e.target.value);
        });

        document.getElementById('strokeColor').addEventListener('change', (e) => {
            this.updateStrokeColor(e.target.value);
        });

        document.getElementById('textColor').addEventListener('change', (e) => {
            this.updateTextColor(e.target.value);
        });

        // Export buttons
        document.getElementById('exportPPT').addEventListener('click', () => {
            this.exportToPowerPoint();
        });

        document.getElementById('exportPNG').addEventListener('click', () => {
            this.exportToPNG();
        });

        document.getElementById('exportSVG').addEventListener('click', () => {
            this.exportToSVG();
        });

        // Clear diagram
        document.getElementById('clearDiagram').addEventListener('click', () => {
            this.clearDiagram();
        });

        // Reset view
        document.getElementById('resetView').addEventListener('click', () => {
            this.resetView();
        });

        // Zoom controls
        document.getElementById('zoomIn').addEventListener('click', () => {
            this.zoom(1.2);
        });

        document.getElementById('zoomOut').addEventListener('click', () => {
            this.zoom(0.8);
        });

        document.getElementById('fitToScreen').addEventListener('click', () => {
            this.fitToScreen();
        });

        // Template buttons
        document.querySelectorAll('.template-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const template = e.target.getAttribute('data-template');
                this.loadTemplate(template);
            });
        });

        // Code editor sync
        document.getElementById('mermaidCode').addEventListener('input', (e) => {
            this.diagramCode = e.target.value;
        });

        // Make diagram elements interactive
        this.setupDiagramInteraction();
    }

    async renderDiagram() {
        const code = document.getElementById('mermaidCode').value;
        const container = document.getElementById('mermaidDiagram');

        try {
            container.innerHTML = '';
            container.classList.add('loading');

            // Generate unique ID
            const id = 'mermaid-' + Date.now();

            // Render the diagram
            const { svg } = await mermaid.render(id, code);
            container.innerHTML = svg;
            container.classList.remove('loading');

            // Make elements draggable
            this.makeElementsDraggable();

            // Setup click handlers for elements
            this.setupElementSelection();

        } catch (error) {
            container.classList.remove('loading');
            container.innerHTML = `<div style="color: red; padding: 20px;">
                <strong>Error rendering diagram:</strong><br>
                ${error.message}
            </div>`;
        }
    }

    makeElementsDraggable() {
        const svg = document.querySelector('#mermaidDiagram svg');
        if (!svg) return;

        const nodes = svg.querySelectorAll('.node, .cluster, rect, circle, ellipse');

        nodes.forEach(node => {
            let isDragging = false;
            let startX, startY, initialX, initialY;

            node.style.cursor = 'move';

            node.addEventListener('mousedown', (e) => {
                if (e.button !== 0) return; // Only left click

                isDragging = true;
                startX = e.clientX;
                startY = e.clientY;

                // Get current transform
                const transform = node.getAttribute('transform') || '';
                const match = transform.match(/translate\(([^,]+),([^)]+)\)/);

                if (match) {
                    initialX = parseFloat(match[1]);
                    initialY = parseFloat(match[2]);
                } else {
                    initialX = 0;
                    initialY = 0;
                }

                e.preventDefault();
            });

            document.addEventListener('mousemove', (e) => {
                if (!isDragging) return;

                const dx = e.clientX - startX;
                const dy = e.clientY - startY;

                const newX = initialX + dx;
                const newY = initialY + dy;

                // Preserve other transforms
                let currentTransform = node.getAttribute('transform') || '';
                currentTransform = currentTransform.replace(/translate\([^)]+\)/, '');

                node.setAttribute('transform', `translate(${newX},${newY}) ${currentTransform}`);
            });

            document.addEventListener('mouseup', () => {
                isDragging = false;
            });
        });
    }

    setupElementSelection() {
        const svg = document.querySelector('#mermaidDiagram svg');
        if (!svg) return;

        const selectableElements = svg.querySelectorAll('.node, .edgeLabel, text, rect, circle, ellipse');

        selectableElements.forEach(element => {
            element.addEventListener('click', (e) => {
                // Remove previous selection
                document.querySelectorAll('.selected-node').forEach(el => {
                    el.classList.remove('selected-node');
                });

                // Add selection to clicked element
                element.classList.add('selected-node');
                this.selectedElement = element;

                // Update UI with current element properties
                this.updateUIFromElement(element);

                e.stopPropagation();
            });
        });
    }

    setupDiagramInteraction() {
        // Click outside to deselect
        document.getElementById('diagramContainer').addEventListener('click', (e) => {
            if (e.target.id === 'diagramContainer' || e.target.id === 'mermaidDiagram') {
                document.querySelectorAll('.selected-node').forEach(el => {
                    el.classList.remove('selected-node');
                });
                this.selectedElement = null;
            }
        });
    }

    updateUIFromElement(element) {
        // Try to extract current properties from the element
        const fill = element.getAttribute('fill') || element.style.fill;
        const stroke = element.getAttribute('stroke') || element.style.stroke;

        if (fill && fill !== 'none') {
            document.getElementById('fillColor').value = this.rgbToHex(fill);
        }
        if (stroke && stroke !== 'none') {
            document.getElementById('strokeColor').value = this.rgbToHex(stroke);
        }

        // Get text content
        const textElement = element.querySelector('text') || (element.tagName === 'text' ? element : null);
        if (textElement) {
            document.getElementById('nodeText').value = textElement.textContent;
        }
    }

    rgbToHex(rgb) {
        // Convert rgb(r,g,b) to hex
        if (rgb.startsWith('#')) return rgb;

        const match = rgb.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
        if (!match) return '#000000';

        const r = parseInt(match[1]);
        const g = parseInt(match[2]);
        const b = parseInt(match[3]);

        return '#' + [r, g, b].map(x => {
            const hex = x.toString(16);
            return hex.length === 1 ? '0' + hex : hex;
        }).join('');
    }

    updateNodeText(text) {
        if (!this.selectedElement) return;

        const textElement = this.selectedElement.querySelector('text') ||
                          (this.selectedElement.tagName === 'text' ? this.selectedElement : null);

        if (textElement) {
            textElement.textContent = text;
        }
    }

    updateFontSize(size) {
        if (!this.selectedElement) return;

        const textElement = this.selectedElement.querySelector('text') ||
                          (this.selectedElement.tagName === 'text' ? this.selectedElement : null);

        if (textElement) {
            textElement.style.fontSize = size + 'px';
        }
    }

    updateFontFamily(family) {
        if (!this.selectedElement) return;

        const textElement = this.selectedElement.querySelector('text') ||
                          (this.selectedElement.tagName === 'text' ? this.selectedElement : null);

        if (textElement) {
            textElement.style.fontFamily = family;
        }
    }

    updateFillColor(color) {
        if (!this.selectedElement) return;

        // Try to find the main shape element
        const shape = this.selectedElement.querySelector('rect, circle, ellipse, polygon, path') ||
                     (this.selectedElement.tagName.match(/rect|circle|ellipse|polygon|path/i) ? this.selectedElement : null);

        if (shape) {
            shape.setAttribute('fill', color);
            shape.style.fill = color;
        }
    }

    updateStrokeColor(color) {
        if (!this.selectedElement) return;

        const shape = this.selectedElement.querySelector('rect, circle, ellipse, polygon, path') ||
                     (this.selectedElement.tagName.match(/rect|circle|ellipse|polygon|path/i) ? this.selectedElement : null);

        if (shape) {
            shape.setAttribute('stroke', color);
            shape.style.stroke = color;
        }
    }

    updateTextColor(color) {
        if (!this.selectedElement) return;

        const textElement = this.selectedElement.querySelector('text') ||
                          (this.selectedElement.tagName === 'text' ? this.selectedElement : null);

        if (textElement) {
            textElement.setAttribute('fill', color);
            textElement.style.fill = color;
        }
    }

    addNode() {
        const currentCode = document.getElementById('mermaidCode').value;
        const nodeId = 'Node' + Date.now().toString().slice(-4);
        const newNode = `\n    ${nodeId}[New Node]`;

        // Find a good place to insert the node
        const lines = currentCode.split('\n');
        const lastLine = lines[lines.length - 1];

        let newCode;
        if (lastLine.trim()) {
            newCode = currentCode + newNode;
        } else {
            lines[lines.length - 1] = '    ' + nodeId + '[New Node]';
            newCode = lines.join('\n');
        }

        document.getElementById('mermaidCode').value = newCode;
        this.renderDiagram();
    }

    addConnection() {
        const currentCode = document.getElementById('mermaidCode').value;
        const newConnection = '\n    NodeA --> NodeB';

        document.getElementById('mermaidCode').value = currentCode + newConnection;
        alert('Connection template added! Replace NodeA and NodeB with your node IDs.');
    }

    addLabel() {
        const currentCode = document.getElementById('mermaidCode').value;
        const newLabel = '\n    A -->|Label| B';

        document.getElementById('mermaidCode').value = currentCode + newLabel;
        alert('Label template added! Customize as needed.');
    }

    changeTheme(theme) {
        this.currentTheme = theme;
        mermaid.initialize({
            startOnLoad: false,
            theme: theme,
            securityLevel: 'loose',
            fontFamily: document.getElementById('fontFamily').value
        });
        this.renderDiagram();
    }

    zoom(factor) {
        this.currentZoom *= factor;
        const diagram = document.getElementById('mermaidDiagram');
        diagram.style.transform = `scale(${this.currentZoom})`;
    }

    resetView() {
        this.currentZoom = 1;
        const diagram = document.getElementById('mermaidDiagram');
        diagram.style.transform = 'scale(1)';
    }

    fitToScreen() {
        this.currentZoom = 1;
        const diagram = document.getElementById('mermaidDiagram');
        diagram.style.transform = 'scale(1)';
        diagram.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    clearDiagram() {
        if (confirm('Are you sure you want to clear the diagram?')) {
            document.getElementById('mermaidCode').value = 'graph TD\n    Start[Start Here]';
            this.renderDiagram();
        }
    }

    copyCode() {
        const code = document.getElementById('mermaidCode').value;
        navigator.clipboard.writeText(code).then(() => {
            alert('Code copied to clipboard!');
        });
    }

    loadTemplate(type) {
        const templates = {
            flowchart: `graph TD
    A[Start] --> B{Decision}
    B -->|Yes| C[Process 1]
    B -->|No| D[Process 2]
    C --> E[End]
    D --> E`,

            sequence: `sequenceDiagram
    participant User
    participant System
    participant Database

    User->>System: Request Data
    System->>Database: Query
    Database-->>System: Results
    System-->>User: Display Data`,

            class: `classDiagram
    class Animal {
        +String name
        +int age
        +makeSound()
    }
    class Dog {
        +String breed
        +bark()
    }
    class Cat {
        +String color
        +meow()
    }
    Animal <|-- Dog
    Animal <|-- Cat`,

            state: `stateDiagram-v2
    [*] --> Idle
    Idle --> Processing: Start
    Processing --> Success: Complete
    Processing --> Error: Fail
    Success --> [*]
    Error --> Idle: Retry`,

            gantt: `gantt
    title Project Timeline
    dateFormat YYYY-MM-DD
    section Planning
    Requirements    :2024-01-01, 30d
    Design         :2024-01-15, 20d
    section Development
    Backend        :2024-02-01, 45d
    Frontend       :2024-02-15, 45d
    section Testing
    QA Testing     :2024-03-15, 20d`,

            pie: `pie title Market Share
    "Product A" : 45
    "Product B" : 30
    "Product C" : 15
    "Product D" : 10`,

            mindmap: `mindmap
    root((Project))
        Planning
            Requirements
            Timeline
        Development
            Backend
            Frontend
            Database
        Testing
            Unit Tests
            Integration
        Deployment
            Production
            Monitoring`
        };

        const template = templates[type] || templates.flowchart;
        document.getElementById('mermaidCode').value = template;
        this.renderDiagram();
    }

    async exportToPowerPoint() {
        try {
            const pptx = new PptxGenJS();

            // Add a slide
            const slide = pptx.addSlide();

            // Add title
            slide.addText('Mermaid Diagram', {
                x: 0.5,
                y: 0.3,
                w: 9,
                h: 0.5,
                fontSize: 24,
                bold: true,
                color: '363636'
            });

            // Convert diagram to image using html2canvas
            const diagramElement = document.getElementById('mermaidDiagram');
            const canvas = await html2canvas(diagramElement, {
                backgroundColor: '#ffffff',
                scale: 2
            });

            const imgData = canvas.toDataURL('image/png');

            // Add image to slide
            slide.addImage({
                data: imgData,
                x: 0.5,
                y: 1.0,
                w: 9,
                h: 6
            });

            // Add code as notes
            const code = document.getElementById('mermaidCode').value;
            slide.addNotes('Mermaid Code:\n' + code);

            // Save the presentation
            const fileName = 'mermaid-diagram-' + Date.now() + '.pptx';
            await pptx.writeFile({ fileName });

            alert('PowerPoint presentation exported successfully!');
        } catch (error) {
            console.error('Export error:', error);
            alert('Error exporting to PowerPoint: ' + error.message);
        }
    }

    async exportToPNG() {
        try {
            const diagramElement = document.getElementById('mermaidDiagram');
            const canvas = await html2canvas(diagramElement, {
                backgroundColor: '#ffffff',
                scale: 2
            });

            canvas.toBlob((blob) => {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'mermaid-diagram-' + Date.now() + '.png';
                a.click();
                URL.revokeObjectURL(url);
            });

            alert('PNG image exported successfully!');
        } catch (error) {
            console.error('Export error:', error);
            alert('Error exporting to PNG: ' + error.message);
        }
    }

    exportToSVG() {
        try {
            const svg = document.querySelector('#mermaidDiagram svg');
            if (!svg) {
                alert('No diagram to export');
                return;
            }

            const serializer = new XMLSerializer();
            const svgString = serializer.serializeToString(svg);

            const blob = new Blob([svgString], { type: 'image/svg+xml' });
            const url = URL.createObjectURL(blob);

            const a = document.createElement('a');
            a.href = url;
            a.download = 'mermaid-diagram-' + Date.now() + '.svg';
            a.click();

            URL.revokeObjectURL(url);
            alert('SVG exported successfully!');
        } catch (error) {
            console.error('Export error:', error);
            alert('Error exporting to SVG: ' + error.message);
        }
    }
}

// Initialize the application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const editor = new MermaidEditor();
    window.mermaidEditor = editor; // Make available globally for debugging
});
