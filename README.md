# Karnataka Population Density Map

An interactive 3D visualization of population density across Karnataka state, India. This web application displays population density data using 3D extruded bars with color-coded density levels, similar to the Kerala population density map.

## Features

- **3D Population Density Visualization**: Interactive 3D extruded bars showing population density
- **Color-coded Density Levels**:
  - Yellow: Low density (0-500 people/km²)
  - Orange: Medium density (500-1000 people/km²)
  - Red: High density (1000-2000 people/km²)
  - Dark Red: Very high density (2000+ people/km²)
- **Interactive Controls**:
  - Opacity slider to adjust transparency
  - 3D toggle for perspective view
  - Light/Dark theme toggle
  - Click on districts for detailed information
- **Major Cities**: Marked with circles sized by population
- **Responsive Design**: Works on desktop and mobile devices

## Data Sources

- Population data based on Karnataka state census information
- District boundaries and coordinates
- Major city locations and populations

## Technology Stack

- **MapLibre GL JS**: Open-source mapping library
- **OpenStreetMap**: Base map tiles
- **HTML5/CSS3/JavaScript**: Frontend implementation
- **GeoJSON**: Data format for geographic features

## Getting Started

### Prerequisites

- A modern web browser with WebGL support
- Python 3.x (for local development server)

### Installation

1. Clone or download this repository
2. Navigate to the project directory
3. Start a local development server:

```bash
# Using Python 3
python3 -m http.server 8000

# Or using Python 2
python -m SimpleHTTPServer 8000
```

4. Open your browser and navigate to `http://localhost:8000`

### Usage

- **Navigation**: Use mouse to pan, zoom, and rotate the map
- **3D View**: Click the "3D" button to enable 3D perspective
- **Opacity**: Use the slider to adjust the transparency of the density visualization
- **Theme**: Toggle between light and dark themes
- **Information**: Click on any district to see population and density details
- **Rotation**: Hold Shift and drag to rotate the 3D view

## Karnataka Districts Included

The map includes data for major Karnataka districts:

- **High Density**: Bangalore Urban, Mysore, Hubli-Dharwad, Mangalore
- **Medium Density**: Belgaum, Gulbarga, Tumkur, Davangere, Shimoga, Hassan
- **Lower Density**: Chitradurga, Bellary, Bijapur, Raichur, Bidar, Uttara Kannada, Chikmagalur, Kodagu

## Major Cities

The map highlights major cities with population markers:

- Bangalore (12M+)
- Mysore (900K)
- Hubli (800K)
- Mangalore (600K)
- Belgaum (500K)
- And many more...

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## License

MIT License - feel free to use and modify for your projects.

## Contributing

Contributions are welcome! Please feel free to submit issues, feature requests, or pull requests.

## Acknowledgments

- Inspired by Kerala population density visualization
- Data sourced from Karnataka state census and demographic information
- Built with MapLibre GL JS and OpenStreetMap
