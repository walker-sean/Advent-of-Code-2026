import {
  getTotalDistance,
  getWaypoints,
  WAYPOINT_ORDER,
  type Waypoint,
} from "./utils";

function sortWaypoints(waypoints: Waypoint[]): Waypoint[] {
  waypoints.sort((a, b) => WAYPOINT_ORDER[b] - WAYPOINT_ORDER[a]);

  return waypoints;
}

export default async function part2(): Promise<number> {
  const waypoints = await getWaypoints();
  const sortedWaypoints = sortWaypoints(waypoints);
  const totalDistance = getTotalDistance(sortedWaypoints);
  return totalDistance;
}

if (require.main === module) {
  const totalDistance = await part2();
  console.log(totalDistance);
}
