// Karnataka Population Density Map
// Initialize map with Karnataka center coordinates
const map = new maplibregl.Map({
  container: "map",
  style: {
    version: 8,
    sources: {
      osm: {
        type: "raster",
        tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
        tileSize: 256,
        attribution: "© OpenStreetMap contributors",
      },
    },
    layers: [
      {
        id: "osm",
        type: "raster",
        source: "osm",
      },
    ],
  },
  center: [76.0, 15.0], // Karnataka center coordinates
  zoom: 6.5,
  pitch: 0,
  bearing: 0,
});

// Karnataka population density data (simulated based on real data)
const karnatakaPopulationData = {
  type: "FeatureCollection",
  features: [
    // Bangalore Urban District - Very High Density
    {
      type: "Feature",
      properties: {
        name: "Bangalore Urban",
        density: 4500,
        population: 9621551,
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [77.3, 13.0],
            [77.8, 13.0],
            [77.8, 13.3],
            [77.3, 13.3],
            [77.3, 13.0],
          ],
        ],
      },
    },
    // Bangalore Rural District - High Density
    {
      type: "Feature",
      properties: {
        name: "Bangalore Rural",
        density: 1200,
        population: 990923,
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [77.0, 12.8],
            [77.5, 12.8],
            [77.5, 13.2],
            [77.0, 13.2],
            [77.0, 12.8],
          ],
        ],
      },
    },
    // Mysore District - High Density
    {
      type: "Feature",
      properties: {
        name: "Mysore",
        density: 1100,
        population: 3001127,
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [76.0, 11.5],
            [76.8, 11.5],
            [76.8, 12.5],
            [76.0, 12.5],
            [76.0, 11.5],
          ],
        ],
      },
    },
    // Hubli-Dharwad - High Density
    {
      type: "Feature",
      properties: {
        name: "Hubli-Dharwad",
        density: 950,
        population: 1847523,
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [74.8, 15.0],
            [75.2, 15.0],
            [75.2, 15.4],
            [74.8, 15.4],
            [74.8, 15.0],
          ],
        ],
      },
    },
    // Mangalore - High Density
    {
      type: "Feature",
      properties: {
        name: "Mangalore",
        density: 900,
        population: 2084849,
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [74.5, 12.5],
            [75.0, 12.5],
            [75.0, 13.0],
            [74.5, 13.0],
            [74.5, 12.5],
          ],
        ],
      },
    },
    // Belgaum - Medium-High Density
    {
      type: "Feature",
      properties: {
        name: "Belgaum",
        density: 750,
        population: 4779661,
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [74.0, 15.5],
            [75.0, 15.5],
            [75.0, 16.5],
            [74.0, 16.5],
            [74.0, 15.5],
          ],
        ],
      },
    },
    // Gulbarga - Medium Density
    {
      type: "Feature",
      properties: {
        name: "Gulbarga",
        density: 600,
        population: 2566326,
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [76.5, 17.0],
            [77.5, 17.0],
            [77.5, 17.8],
            [76.5, 17.8],
            [76.5, 17.0],
          ],
        ],
      },
    },
    // Tumkur - Medium Density
    {
      type: "Feature",
      properties: {
        name: "Tumkur",
        density: 550,
        population: 2678980,
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [76.5, 13.5],
            [77.5, 13.5],
            [77.5, 14.5],
            [76.5, 14.5],
            [76.5, 13.5],
          ],
        ],
      },
    },
    // Davangere - Medium Density
    {
      type: "Feature",
      properties: {
        name: "Davangere",
        density: 500,
        population: 1945497,
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [75.5, 14.0],
            [76.5, 14.0],
            [76.5, 15.0],
            [75.5, 15.0],
            [75.5, 14.0],
          ],
        ],
      },
    },
    // Shimoga - Medium Density
    {
      type: "Feature",
      properties: {
        name: "Shimoga",
        density: 450,
        population: 1752753,
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [75.0, 13.5],
            [76.0, 13.5],
            [76.0, 14.5],
            [75.0, 14.5],
            [75.0, 13.5],
          ],
        ],
      },
    },
    // Hassan - Medium Density
    {
      type: "Feature",
      properties: {
        name: "Hassan",
        density: 400,
        population: 1776421,
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [76.0, 12.5],
            [76.8, 12.5],
            [76.8, 13.5],
            [76.0, 13.5],
            [76.0, 12.5],
          ],
        ],
      },
    },
    // Chitradurga - Medium Density
    {
      type: "Feature",
      properties: {
        name: "Chitradurga",
        density: 350,
        population: 1659456,
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [76.0, 14.0],
            [77.0, 14.0],
            [77.0, 15.0],
            [76.0, 15.0],
            [76.0, 14.0],
          ],
        ],
      },
    },
    // Bellary - Medium Density
    {
      type: "Feature",
      properties: {
        name: "Bellary",
        density: 300,
        population: 2452595,
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [76.0, 15.0],
            [77.0, 15.0],
            [77.0, 16.0],
            [76.0, 16.0],
            [76.0, 15.0],
          ],
        ],
      },
    },
    // Bijapur - Low-Medium Density
    {
      type: "Feature",
      properties: {
        name: "Bijapur",
        density: 250,
        population: 2177331,
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [75.0, 16.0],
            [76.5, 16.0],
            [76.5, 17.0],
            [75.0, 17.0],
            [75.0, 16.0],
          ],
        ],
      },
    },
    // Raichur - Low-Medium Density
    {
      type: "Feature",
      properties: {
        name: "Raichur",
        density: 200,
        population: 1928812,
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [76.5, 15.5],
            [77.5, 15.5],
            [77.5, 16.5],
            [76.5, 16.5],
            [76.5, 15.5],
          ],
        ],
      },
    },
    // Bidar - Low Density
    {
      type: "Feature",
      properties: {
        name: "Bidar",
        density: 150,
        population: 1703300,
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [77.0, 17.5],
            [78.0, 17.5],
            [78.0, 18.5],
            [77.0, 18.5],
            [77.0, 17.5],
          ],
        ],
      },
    },
    // Uttara Kannada - Low Density
    {
      type: "Feature",
      properties: {
        name: "Uttara Kannada",
        density: 100,
        population: 1437169,
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [74.0, 14.0],
            [75.0, 14.0],
            [75.0, 15.5],
            [74.0, 15.5],
            [74.0, 14.0],
          ],
        ],
      },
    },
    // Chikmagalur - Low Density
    {
      type: "Feature",
      properties: {
        name: "Chikmagalur",
        density: 80,
        population: 1137961,
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [75.5, 13.0],
            [76.5, 13.0],
            [76.5, 14.0],
            [75.5, 14.0],
            [75.5, 13.0],
          ],
        ],
      },
    },
    // Kodagu - Very Low Density
    {
      type: "Feature",
      properties: {
        name: "Kodagu",
        density: 50,
        population: 554519,
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [75.5, 12.0],
            [76.5, 12.0],
            [76.5, 13.0],
            [75.5, 13.0],
            [75.5, 12.0],
          ],
        ],
      },
    },
  ],
};

// State variables
let is3DMode = false;
let isDarkTheme = false;
let currentOpacity = 100;

// Wait for map to load
map.on("load", () => {
  // Add population density source
  map.addSource("karnataka-population", {
    type: "geojson",
    data: karnatakaPopulationData,
  });

  // Add population density layer
  map.addLayer({
    id: "population-density",
    type: "fill-extrusion",
    source: "karnataka-population",
    paint: {
      "fill-extrusion-color": [
        "interpolate",
        ["linear"],
        ["get", "density"],
        0,
        "#ffd700", // Yellow for low density
        500,
        "#ff8c00", // Orange for medium density
        1000,
        "#ff4500", // Red-orange for high density
        2000,
        "#dc143c", // Dark red for very high density
        4500,
        "#8b0000", // Darkest red for highest density
      ],
      "fill-extrusion-height": [
        "interpolate",
        ["linear"],
        ["get", "density"],
        0,
        0,
        500,
        1000,
        1000,
        2000,
        2000,
        3000,
        4500,
        4000,
      ],
      "fill-extrusion-base": 0,
      "fill-extrusion-opacity": currentOpacity / 100,
    },
  });

  // Add district labels
  map.addLayer({
    id: "district-labels",
    type: "symbol",
    source: "karnataka-population",
    layout: {
      "text-field": ["get", "name"],
      "text-font": ["Open Sans Semibold", "Arial Unicode MS Bold"],
      "text-size": 12,
      "text-anchor": "center",
      "text-offset": [0, 0],
    },
    paint: {
      "text-color": "#333",
      "text-halo-color": "#fff",
      "text-halo-width": 2,
    },
  });

  // Add city markers for major cities
  const majorCities = [
    {
      name: "Bangalore",
      coordinates: [77.5946, 12.9716],
      population: 12000000,
    },
    { name: "Mysore", coordinates: [76.6394, 12.2958], population: 900000 },
    { name: "Hubli", coordinates: [75.0883, 15.3647], population: 800000 },
    { name: "Mangalore", coordinates: [74.856, 12.9141], population: 600000 },
    { name: "Belgaum", coordinates: [74.5083, 15.8497], population: 500000 },
    { name: "Gulbarga", coordinates: [76.8378, 17.3297], population: 500000 },
    { name: "Davangere", coordinates: [75.9167, 14.4667], population: 400000 },
    { name: "Bellary", coordinates: [76.9333, 15.15], population: 400000 },
    { name: "Bijapur", coordinates: [75.7, 16.8333], population: 300000 },
    { name: "Shimoga", coordinates: [75.5667, 13.9333], population: 300000 },
    { name: "Tumkur", coordinates: [77.1, 13.3333], population: 300000 },
    { name: "Raichur", coordinates: [77.35, 16.2], population: 200000 },
    { name: "Bidar", coordinates: [77.5167, 17.9], population: 200000 },
    { name: "Hassan", coordinates: [76.1, 13.0], population: 200000 },
    { name: "Chitradurga", coordinates: [76.4, 14.2333], population: 200000 },
    {
      name: "Chikmagalur",
      coordinates: [75.7833, 13.3167],
      population: 100000,
    },
    { name: "Madikeri", coordinates: [75.7333, 12.4167], population: 50000 },
  ];

  // Add city markers source
  map.addSource("major-cities", {
    type: "geojson",
    data: {
      type: "FeatureCollection",
      features: majorCities.map((city) => ({
        type: "Feature",
        properties: {
          name: city.name,
          population: city.population,
        },
        geometry: {
          type: "Point",
          coordinates: city.coordinates,
        },
      })),
    },
  });

  // Add city markers layer
  map.addLayer({
    id: "city-markers",
    type: "circle",
    source: "major-cities",
    paint: {
      "circle-radius": [
        "interpolate",
        ["linear"],
        ["get", "population"],
        50000,
        4,
        200000,
        6,
        500000,
        8,
        1000000,
        10,
        12000000,
        12,
      ],
      "circle-color": "#1f77b4",
      "circle-stroke-color": "#fff",
      "circle-stroke-width": 2,
      "circle-opacity": 0.8,
    },
  });

  // Add city labels
  map.addLayer({
    id: "city-labels",
    type: "symbol",
    source: "major-cities",
    layout: {
      "text-field": ["get", "name"],
      "text-font": ["Open Sans Bold", "Arial Unicode MS Bold"],
      "text-size": 11,
      "text-anchor": "top",
      "text-offset": [0, 1],
    },
    paint: {
      "text-color": "#1f77b4",
      "text-halo-color": "#fff",
      "text-halo-width": 1,
    },
  });

  // Enable 3D rotation
  map.dragRotate.enable();
  map.touchZoomRotate.enableRotation();
});

// Control event handlers
document.getElementById("opacity-slider").addEventListener("input", (e) => {
  currentOpacity = parseInt(e.target.value);
  document.getElementById("opacity-value").textContent = currentOpacity + "%";

  if (map.getLayer("population-density")) {
    map.setPaintProperty(
      "population-density",
      "fill-extrusion-opacity",
      currentOpacity / 100
    );
  }
});

document.getElementById("toggle-3d").addEventListener("click", () => {
  is3DMode = !is3DMode;
  const button = document.getElementById("toggle-3d");

  if (is3DMode) {
    map.easeTo({
      pitch: 60,
      bearing: 0,
      duration: 1000,
    });
    button.classList.add("active");
  } else {
    map.easeTo({
      pitch: 0,
      bearing: 0,
      duration: 1000,
    });
    button.classList.remove("active");
  }
});

document.getElementById("toggle-theme").addEventListener("click", () => {
  isDarkTheme = !isDarkTheme;
  const button = document.getElementById("toggle-theme");

  if (isDarkTheme) {
    // Switch to dark theme
    map.setStyle({
      version: 8,
      sources: {
        osm: {
          type: "raster",
          tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
          tileSize: 256,
          attribution: "© OpenStreetMap contributors",
        },
      },
      layers: [
        {
          id: "osm",
          type: "raster",
          source: "osm",
          paint: {
            "raster-opacity": 0.3,
          },
        },
      ],
    });
    document.body.classList.add("dark-theme");
    button.innerHTML = '<span class="btn-icon">🌙</span>';
  } else {
    // Switch to light theme
    map.setStyle({
      version: 8,
      sources: {
        osm: {
          type: "raster",
          tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
          tileSize: 256,
          attribution: "© OpenStreetMap contributors",
        },
      },
      layers: [
        {
          id: "osm",
          type: "raster",
          source: "osm",
          paint: {
            "raster-opacity": 1,
          },
        },
      ],
    });
    document.body.classList.remove("dark-theme");
    button.innerHTML = '<span class="btn-icon">☀</span>';
  }
});

// Add popup on click
map.on("click", "population-density", (e) => {
  const feature = e.features[0];
  const density = feature.properties.density;
  const population = feature.properties.population;
  const name = feature.properties.name;

  new maplibregl.Popup()
    .setLngLat(e.lngLat)
    .setHTML(
      `
            <div style="padding: 10px;">
                <h3 style="margin: 0 0 8px 0; color: #333;">${name}</h3>
                <p style="margin: 4px 0; color: #666;"><strong>Population:</strong> ${population.toLocaleString()}</p>
                <p style="margin: 4px 0; color: #666;"><strong>Density:</strong> ${density} people/km²</p>
            </div>
        `
    )
    .addTo(map);
});

// Change cursor on hover
map.on("mouseenter", "population-density", () => {
  map.getCanvas().style.cursor = "pointer";
});

map.on("mouseleave", "population-density", () => {
  map.getCanvas().style.cursor = "";
});

// Add navigation controls
map.addControl(new maplibregl.NavigationControl(), "top-right");

// Add scale control
map.addControl(
  new maplibregl.ScaleControl({
    maxWidth: 100,
    unit: "metric",
  }),
  "bottom-left"
);
