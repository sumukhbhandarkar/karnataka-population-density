export interface DistrictData {
    population: number;
    area: number;
    density: number;
}
export interface DistrictCoordinates {
    center: [number, number];
    bounds: [[number, number], [number, number]];
}
export interface DistrictFeature {
    type: "Feature";
    properties: {
        name: string;
        population: number;
        area: number;
        density: number;
    };
    geometry: {
        type: "Polygon";
        coordinates: number[][][];
    };
}
export interface CityData {
    name: string;
    coordinates: [number, number];
    population: number;
}
export interface CityFeature {
    type: "Feature";
    properties: {
        name: string;
        population: number;
    };
    geometry: {
        type: "Point";
        coordinates: [number, number];
    };
}
export declare const KARNATAKA_CENSUS_2011: Record<string, DistrictData>;
export declare const DISTRICT_COORDINATES: Record<string, DistrictCoordinates>;
export declare const MAJOR_CITIES: CityData[];
export declare function createSimplifiedBoundaries(bounds: [[number, number], [number, number]]): number[][][];
export declare function createKarnatakaDistrictsGeoJSON(): {
    type: "FeatureCollection";
    features: DistrictFeature[];
};
export declare function createMajorCitiesGeoJSON(): {
    type: "FeatureCollection";
    features: CityFeature[];
};
export declare function getDataSummary(): {
    source: string;
    totalDistricts: number;
    totalPopulation: number;
    averageDensity: number;
    highestDensityDistrict: string;
    lowestDensityDistrict: string;
    highestDensity: number;
    lowestDensity: number;
};
//# sourceMappingURL=data.d.ts.map