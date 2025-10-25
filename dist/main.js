// @ts-ignore - MapLibre GL types not available
import maplibregl from "maplibre-gl";
import { createKarnatakaDistrictsGeoJSON, createMajorCitiesGeoJSON, getDataSummary, } from "./data.js";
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
// State variables
let is3DMode = false;
let isDarkTheme = false;
let currentOpacity = 100;
// Get real data
const karnatakaPopulationData = createKarnatakaDistrictsGeoJSON();
const majorCitiesData = createMajorCitiesGeoJSON();
const dataSummary = getDataSummary();
// Log data summary to console
console.log("📊 Karnataka Population Density Data Summary:");
console.log(`Source: ${dataSummary.source}`);
console.log(`Total Districts: ${dataSummary.totalDistricts}`);
console.log(`Total Population: ${dataSummary.totalPopulation.toLocaleString()}`);
console.log(`Average Density: ${dataSummary.averageDensity} people/km²`);
console.log(`Highest Density: ${dataSummary.highestDensityDistrict} (${dataSummary.highestDensity} people/km²)`);
console.log(`Lowest Density: ${dataSummary.lowestDensityDistrict} (${dataSummary.lowestDensity} people/km²)`);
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
    // Add city markers source
    map.addSource("major-cities", {
        type: "geojson",
        data: majorCitiesData,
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
const opacitySlider = document.getElementById("opacity-slider");
const opacityValue = document.getElementById("opacity-value");
const toggle3D = document.getElementById("toggle-3d");
const toggleTheme = document.getElementById("toggle-theme");
if (opacitySlider && opacityValue) {
    opacitySlider.addEventListener("input", (e) => {
        const target = e.target;
        currentOpacity = parseInt(target.value);
        opacityValue.textContent = currentOpacity + "%";
        if (map.getLayer("population-density")) {
            map.setPaintProperty("population-density", "fill-extrusion-opacity", currentOpacity / 100);
        }
    });
}
if (toggle3D) {
    toggle3D.addEventListener("click", () => {
        is3DMode = !is3DMode;
        if (is3DMode) {
            map.easeTo({
                pitch: 60,
                bearing: 0,
                duration: 1000,
            });
            toggle3D.classList.add("active");
        }
        else {
            map.easeTo({
                pitch: 0,
                bearing: 0,
                duration: 1000,
            });
            toggle3D.classList.remove("active");
        }
    });
}
if (toggleTheme) {
    toggleTheme.addEventListener("click", () => {
        isDarkTheme = !isDarkTheme;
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
            toggleTheme.innerHTML = '<span class="btn-icon">🌙</span>';
        }
        else {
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
            toggleTheme.innerHTML = '<span class="btn-icon">☀</span>';
        }
    });
}
// Add popup on click
map.on("click", "population-density", (e) => {
    const feature = e.features?.[0];
    if (!feature)
        return;
    const density = feature.properties.density;
    const population = feature.properties.population;
    const name = feature.properties.name;
    new maplibregl.Popup()
        .setLngLat(e.lngLat)
        .setHTML(`
      <div style="padding: 10px;">
        <h3 style="margin: 0 0 8px 0; color: #333;">${name}</h3>
        <p style="margin: 4px 0; color: #666;"><strong>Population:</strong> ${population.toLocaleString()}</p>
        <p style="margin: 4px 0; color: #666;"><strong>Density:</strong> ${density} people/km²</p>
        <p style="margin: 4px 0; color: #666;"><strong>Source:</strong> Census of India 2011</p>
      </div>
    `)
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
map.addControl(new maplibregl.ScaleControl({
    maxWidth: 100,
    unit: "metric",
}), "bottom-left");
// Export for debugging
window.karnatakaMap = {
    map,
    data: karnatakaPopulationData,
    cities: majorCitiesData,
    summary: dataSummary,
};
//# sourceMappingURL=main.js.map