export const WAYPOINT_ORDER = {
  o: 0,
  y: 1,
  g: 2,
  b: 3,
  v: 4,
  r: 5,
};

export type Waypoint = keyof typeof WAYPOINT_ORDER;

export async function getWaypoints(): Promise<Waypoint[]> {
  const path = "./day2/input.txt";
  const file = Bun.file(path);
  const text = await file.text();
  const waypoints = text.split("");
  return waypoints as Waypoint[];
}

function getDistance(start: Waypoint, end: Waypoint): number {
  const startIdx = WAYPOINT_ORDER[start];
  const endIdx = WAYPOINT_ORDER[end];

  const displacement = endIdx - startIdx;
  const distance =
    displacement <= 0
      ? displacement + Object.keys(WAYPOINT_ORDER).length
      : displacement;

  return distance;
}

export function getTotalDistance(waypoints: Waypoint[]) {
  let currentWaypoint: Waypoint = "r";
  const totalDistance = waypoints.reduce((prevDistance, nextWaypoint) => {
    const currentDistance =
      prevDistance + getDistance(currentWaypoint, nextWaypoint);
    currentWaypoint = nextWaypoint;
    return currentDistance;
  }, 0);

  return totalDistance;
}
