import {
  WAYPOINT_ORDER,
  type Waypoint,
  getTotalDistance,
  getWaypoints,
} from "./utils";

export default async function part1(): Promise<number> {
  const waypoints = await getWaypoints();
  const totalDistance = getTotalDistance(waypoints);
  return totalDistance;
}

if (require.main === module) {
  const result = await part1();
  console.log(result);
}
