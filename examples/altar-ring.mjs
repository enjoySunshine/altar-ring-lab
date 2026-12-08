import { Vector3 } from '../src/math/Vector3.js';
import { MathUtils } from '../src/math/MathUtils.js';
import { Vehicle } from '../src/steering/Vehicle.js';
import { HoldRingBehavior } from '../src/steering/behaviors/HoldRingBehavior.js';

function num(v) {
  const n = Math.round(v * 1e6) / 1e6;
  return Object.is(n, -0) ? '0' : String(n);
}
function triple(v) {
  return [num(v.x), num(v.y), num(v.z)].join(',');
}
function scene(name, guardPos, vel, radius, angle) {
  const altar = new Vector3(0, 0, 0);
  const guard = new Vehicle();
  guard.position.set(guardPos[0], guardPos[1], guardPos[2]);
  guard.velocity.set(vel[0], vel[1], vel[2]);
  guard.maxSpeed = 2;
  const behavior = radius === undefined
    ? new HoldRingBehavior(altar)
    : new HoldRingBehavior(altar, radius, angle);
  const spot = MathUtils.ringPoint(altar, behavior.radius, behavior.angle);
  const force = new Vector3();
  behavior.calculate(guard, force, 1);
  process.stdout.write([name, triple(spot), triple(force)].join('\t') + '\n');
}
scene('east', [10, 0, 0], [0, 0, 0], 4, 0);
scene('zero', [10, 0, 0], [0, 0, 0], 0, 0);
scene('omit', [10, 0, 0], [0, 0, 0], undefined, 0);
scene('stand', [4, 0, 0], [0, 0, 0], 4, 0);
scene('inward', [4, 0, 0], [0, 0, 0], 0, 0);
scene('side', [10, 0, 0], [0, 0, 0], 4, Math.PI / 2);
scene('push', [10, 0, 0], [1, 0, 0], 4, 0);
scene('north', [0, 0, 10], [0, 0, 0], 4, 0);
scene('flip', [10, 0, 0], [0, 0, 0], -4, 0);
