////////////////
// Виконав ШІ //
////////////////

export {serializeSpace, deserializeSpace}

import { Space } from "./models/Space";
import { Nebula } from "./models/Nebula";
import { Planet } from "./models/Planet";
import { Rocket } from "./models/Rocket";

interface PlanetData {
    x: number;
    y: number;
    vx: number;
    vy: number;
    m: number;
    r: number;
    color: string;
}

interface SpaceData {
    version: 1;
    planetStates: PlanetData[];
    activePlanets: number[];
    selectedPlanet: number | null;
    rockets: Array<PlanetData & { v: number; startTime: number; mother: number }>;
    nebulas: Array<{
        n: number;
        startTime: number;
        mother: number;
        nebulaR?: number;
        veloK?: number;
        distr?: string;
    }>;
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null;
}

function isFiniteNumber(value: unknown): value is number {
    return typeof value === "number" && Number.isFinite(value);
}

function isPlanetData(value: unknown): value is PlanetData {
    return isRecord(value) &&
        isFiniteNumber(value.x) &&
        isFiniteNumber(value.y) &&
        isFiniteNumber(value.vx) &&
        isFiniteNumber(value.vy) &&
        isFiniteNumber(value.m) &&
        isFiniteNumber(value.r) &&
        typeof value.color === "string";
}

function isValidIndex(value: unknown, length: number): value is number {
    return typeof value === "number" &&
        Number.isInteger(value) &&
        value >= 0 &&
        value < length;
}

// Serialize space instance to JSON string
function serializeSpace(space: Space): string {
    const planetStates: Planet[] = [];
    const getPlanetIndex = (planet: Planet): number => {
        let index = planetStates.indexOf(planet);
        if (index === -1) {
            index = planetStates.length;
            planetStates.push(planet);
        }
        return index;
    };

    const activePlanets = space.planets.map(getPlanetIndex);
    const selectedPlanet = space.selectedPlanet === null
        ? null
        : getPlanetIndex(space.selectedPlanet);
    const rockets = space.rockets.map(rocket => ({
        x: rocket.x,
        y: rocket.y,
        vx: rocket.vx,
        vy: rocket.vy,
        m: rocket.m,
        r: rocket.r,
        color: rocket.color,
        v: rocket.v,
        startTime: rocket.startTime,
        mother: getPlanetIndex(rocket.mother),
    }));
    const nebulas = space.nebulas.map(nebula => ({
        n: nebula.n,
        startTime: nebula.startTime,
        mother: getPlanetIndex(nebula.mother),
        nebulaR: nebula.nebulaR,
        veloK: nebula.veloK,
        distr: nebula.distr,
    }));

    return JSON.stringify({
        version: 1,
        planetStates: planetStates.map(({ x, y, vx, vy, m, r, color }) =>
            ({ x, y, vx, vy, m, r, color })),
        activePlanets,
        selectedPlanet,
        rockets,
        nebulas,
    } satisfies SpaceData);
}

// Restore space instance from JSON string
function deserializeSpace(jsonStr: string): Space  | null {
    let value: unknown;
    try {
        value = JSON.parse(jsonStr);
    } catch {
        return null;
    }

    if (!isRecord(value) ||
        value.version !== 1 ||
        !Array.isArray(value.planetStates) ||
        !value.planetStates.every(isPlanetData) ||
        !Array.isArray(value.activePlanets) ||
        !Array.isArray(value.rockets) ||
        !Array.isArray(value.nebulas)) {
        return null;
    }

    const planetStates = value.planetStates as PlanetData[];
    const stateCount = planetStates.length;
    if (!value.activePlanets.every(index => isValidIndex(index, stateCount))) {
        return null;
    }

    const selectedPlanet = value.selectedPlanet;
    if (selectedPlanet !== null && !isValidIndex(selectedPlanet, stateCount)) {
        return null;
    }

    const rocketsValid = value.rockets.every(rocket =>
        isRecord(rocket) &&
        isPlanetData(rocket) &&
        isFiniteNumber(rocket.v) &&
        isFiniteNumber(rocket.startTime) &&
        isValidIndex(rocket.mother, stateCount));
    const nebulasValid = value.nebulas.every(nebula =>
        isRecord(nebula) &&
        isFiniteNumber(nebula.n) &&
        isFiniteNumber(nebula.startTime) &&
        isValidIndex(nebula.mother, stateCount) &&
        (nebula.nebulaR === undefined || isFiniteNumber(nebula.nebulaR)) &&
        (nebula.veloK === undefined || isFiniteNumber(nebula.veloK)) &&
        (nebula.distr === undefined || typeof nebula.distr === "string"));
    if (!rocketsValid || !nebulasValid) {
        return null;
    }

    const planets = planetStates.map(planet =>
        new Planet(planet.x, planet.y, planet.vx, planet.vy, planet.m, planet.r, planet.color));
    const space = new Space();
    space.planets = (value.activePlanets as number[]).map(index => planets[index]);
    space.selectedPlanet = selectedPlanet === null ? null : planets[selectedPlanet];
    space.rockets = (value.rockets as SpaceData["rockets"]).map(data => {
        const rocket = new Rocket(data.v, planets[data.mother], data.startTime);
        rocket.x = data.x;
        rocket.y = data.y;
        rocket.vx = data.vx;
        rocket.vy = data.vy;
        rocket.m = data.m;
        rocket.r = data.r;
        rocket.color = data.color;
        return rocket;
    });
    space.nebulas = (value.nebulas as SpaceData["nebulas"]).map(data => {
        const nebula = new Nebula(
            data.n,
            planets[data.mother],
            data.startTime,
            data.nebulaR,
            data.veloK,
            data.distr);
        nebula.space = space;
        return nebula;
    });
    return space;
}
