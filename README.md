# Interactive Mermaid Diagram Editor

A powerful, interactive web-based editor for creating and customizing Mermaid diagrams with drag-and-drop functionality, color customization, and PowerPoint export capabilities.

## Features

### Core Functionality
- **Interactive Diagram Creation**: Create flowcharts, sequence diagrams, class diagrams, state diagrams, Gantt charts, pie charts, and mind maps
- **Drag-and-Drop**: Move diagram elements around by dragging them with your mouse
- **Visual Editing**: Click on elements to select and edit them directly
- **Live Code Editor**: Edit Mermaid code in real-time with instant preview

### Customization Options
- **Color Controls**:
  - Fill color for shapes
  - Border/stroke color
  - Text color
- **Text Styling**:
  - Editable text content
  - Font size adjustment (8-72px)
  - Font family selection (Arial, Times New Roman, Courier New, Georgia, Verdana, Helvetica)
- **Themes**: Choose from Default, Dark, Forest, and Neutral themes

### Export Options
- **PowerPoint (.pptx)**: Export diagrams as PowerPoint presentations
- **PNG Image**: Export as high-quality PNG images
- **SVG**: Export as scalable vector graphics

### Additional Features
- **Quick Templates**: Pre-built templates for common diagram types
- **Zoom Controls**: Zoom in, zoom out, and fit to screen
- **Code Management**: Copy code to clipboard
- **Responsive Design**: Works on desktop and tablet devices

## Getting Started

### Installation

1. Clone this repository:
```bash
git clone https://github.com/yourusername/ClaudeTest1.git
cd ClaudeTest1
```

2. Open `index.html` in a web browser:
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server

# Or simply open the file
open index.html  # macOS
xdg-open index.html  # Linux
start index.html  # Windows
```

3. Navigate to `http://localhost:8000` in your browser

### No Installation Required
You can also simply open the `index.html` file directly in any modern web browser without needing a server.

## Usage Guide

### Creating a Diagram

1. **Choose Diagram Type**: Select from the dropdown in the left sidebar
2. **Use Templates**: Click a template button at the bottom to start with a pre-made diagram
3. **Edit Code**: Modify the Mermaid code in the right panel
4. **Render**: Click "Render Diagram" to visualize your changes

### Interactive Editing

1. **Select Elements**: Click on any diagram element (nodes, shapes, text)
2. **Move Elements**: Click and drag elements to reposition them
3. **Edit Text**:
   - Select an element
   - Type new text in the "Node Text" field
4. **Change Colors**:
   - Select an element
   - Use the color pickers to change fill, border, or text colors
5. **Adjust Font**:
   - Select text element
   - Change font size and family using the controls

### Adding Elements

1. **Add Node**: Click "Add Node" to insert a new node into your diagram
2. **Add Connection**: Click "Add Connection" to add a connection template
3. **Add Label**: Click "Add Label" to add a labeled connection

### Exporting

#### Export to PowerPoint
1. Create your diagram
2. Click "Export to PowerPoint"
3. The .pptx file will download automatically
4. Open in PowerPoint, Google Slides, or any presentation software

#### Export to PNG
1. Create your diagram
2. Click "Export as PNG"
3. High-quality PNG image will download

#### Export to SVG
1. Create your diagram
2. Click "Export as SVG"
3. Scalable vector graphic will download

### Zoom Controls

- **Zoom In**: Enlarge the diagram view
- **Zoom Out**: Reduce the diagram view
- **Fit to Screen**: Reset zoom and center the diagram

## Mermaid Syntax Examples

### Flowchart
```mermaid
graph TD
    A[Start] --> B{Decision}
    B -->|Yes| C[Process 1]
    B -->|No| D[Process 2]
    C --> E[End]
    D --> E
```

### Sequence Diagram
```mermaid
sequenceDiagram
    participant User
    participant System
    User->>System: Request
    System-->>User: Response
```

### Class Diagram
```mermaid
classDiagram
    class Animal {
        +String name
        +makeSound()
    }
    Animal <|-- Dog
    Animal <|-- Cat
```

## Technical Details

### Technologies Used
- **Mermaid.js** (v10): Diagram rendering engine
- **PptxGenJS** (v3.12): PowerPoint generation
- **html2canvas** (v1.4): Canvas-based screenshot functionality
- **Vanilla JavaScript**: No framework dependencies
- **Modern CSS**: Gradient backgrounds, flexbox, grid layouts

### Browser Compatibility
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### File Structure
```
ClaudeTest1/
├── index.html       # Main HTML interface
├── styles.css       # Styling and layout
├── app.js          # Application logic
└── README.md       # Documentation
```

## Features Breakdown

### Drag-and-Drop Implementation
The editor uses native mouse events to implement drag-and-drop:
- Elements are made draggable with `mousedown`, `mousemove`, and `mouseup` listeners
- SVG transform attributes are updated in real-time
- Smooth dragging experience with proper event handling

### Element Selection
- Click any element to select it
- Visual highlight shows selected element
- Selection updates the UI controls with current properties

### Color Management
- Color pickers use HTML5 `<input type="color">`
- Colors are applied directly to SVG attributes
- Supports both hex and RGB color formats

### Export Functionality
- **PowerPoint**: Converts diagram to image and embeds in presentation with code as notes
- **PNG**: Uses html2canvas to capture diagram at 2x resolution
- **SVG**: Serializes the SVG element directly for perfect quality

## Customization

### Modifying Templates
Edit the `templates` object in `app.js` to add or modify diagram templates:

```javascript
const templates = {
    custom: `graph TD
        Your[Custom] --> Template[Here]`
};
```

### Adding Themes
Mermaid supports custom themes. Modify the theme initialization in `app.js`:

```javascript
mermaid.initialize({
    theme: 'your-custom-theme'
});
```

### Styling
Modify `styles.css` to customize the interface appearance:
- Change color scheme by updating the gradient colors
- Adjust layout by modifying flexbox properties
- Customize button styles and hover effects

## Troubleshooting

### Diagram Not Rendering
- Check the Mermaid code syntax
- Error messages will appear in the diagram area
- Refer to [Mermaid documentation](https://mermaid.js.org/) for syntax help

### Export Not Working
- Ensure you're using a modern browser
- Check browser console for error messages
- Try disabling browser extensions that might block downloads

### Drag-and-Drop Not Working
- Make sure you've clicked "Render Diagram" first
- Only rendered elements can be dragged
- Check that JavaScript is enabled in your browser

## Future Enhancements

Potential features for future versions:
- Undo/Redo functionality
- Save/Load diagrams to local storage
- Collaborative editing
- More export formats (PDF, JPEG)
- Custom shape library
- Animation support
- Keyboard shortcuts

## Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature requests.

## License

MIT License - feel free to use this project for any purpose.

## Resources

- [Mermaid.js Documentation](https://mermaid.js.org/)
- [PptxGenJS Documentation](https://gitbrent.github.io/PptxGenJS/)
- [html2canvas Documentation](https://html2canvas.hertzen.com/)

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review Mermaid.js documentation
3. Open an issue on GitHub

---

**Created with Claude Code** - An AI-powered development assistant
