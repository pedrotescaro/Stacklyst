import { describe, expect, it } from 'vitest';
import {
  movementDirection,
  canWalk,
  movePlayer,
  walkablePosition,
  SCENERY,
  ROCKS,
  worldDepth,
  WORLD,
  WORLD_OBJECTS,
  COLLISIONS,
} from '../world';
import { CREATURES } from '../types';
describe('Exploração da floresta', () => {
  it('places solid scenery between characters behind and in front of its feet', () => {
    for (const object of SCENERY.objects) {
      expect(worldDepth(object.depth - 1)).toBeLessThan(worldDepth(object.depth));
      expect(worldDepth(object.depth + 1)).toBeGreaterThan(worldDepth(object.depth));
      expect(object.frame).toBeLessThan(SCENERY.columns * SCENERY.rows);
    }
    expect(SCENERY.objects.find((object) => object.id === 'cabin')?.depth).toBe(200);
  });
  it('allows walking behind crowns and the roof while blocking trunks and cabin walls', () => {
    // Tree 82's painted root is at (730, 552), not ten pixels to its right.
    expect(canWalk(730, 520)).toBe(true);
    expect(canWalk(730, 550)).toBe(false);
    expect(canWalk(712, 550)).toBe(true);
    expect(canWalk(748, 550)).toBe(true);
    expect(canWalk(730, 558)).toBe(true);
    expect(movePlayer(730, 558, 0, -5)).toEqual({ x: 730, y: 558 });

    // The roof overhang is walkable; the walls and foundation are solid.
    expect(canWalk(688, 110)).toBe(true);
    expect(canWalk(688, 128)).toBe(true);
    expect(canWalk(688, 134)).toBe(false);
    expect(canWalk(688, 198)).toBe(false);
    expect(canWalk(688, 206)).toBe(true);
    expect(movePlayer(688, 128, 0, 5)).toEqual({ x: 688, y: 128 });
    expect(movePlayer(688, 206, 0, -5)).toEqual({ x: 688, y: 206 });
  });
  it('blocks the chest and sign bases while leaving nearby interaction space and the portal open', () => {
    expect(canWalk(396, 293)).toBe(false);
    expect(canWalk(396, 300)).toBe(false);
    expect(canWalk(396, 281)).toBe(true);
    expect(canWalk(396, 304)).toBe(true);
    expect(canWalk(369, 293)).toBe(true);
    expect(canWalk(424, 293)).toBe(true);
    expect(movePlayer(396, 304, 0, -5)).toEqual({ x: 396, y: 304 });

    expect(canWalk(506, 301)).toBe(false);
    expect(canWalk(506, 306)).toBe(false);
    expect(canWalk(506, 289)).toBe(true);
    expect(canWalk(506, 310)).toBe(true);
    expect(movePlayer(506, 310, 0, -5)).toEqual({ x: 506, y: 310 });
    expect(canWalk(600, 430)).toBe(true);
  });
  it('does not tunnel through small props or walls during a large move and slides along walls', () => {
    expect(movePlayer(396, 325, 0, -100)).toEqual({ x: 396, y: 305 });
    expect(movePlayer(346, 293, 100, 0)).toEqual({ x: 366, y: 293 });
    expect(movePlayer(506, 326, 0, -80)).toEqual({ x: 506, y: 310 });
    expect(movePlayer(688, 230, 0, -160)).toEqual({ x: 688, y: 206 });
    expect(movePlayer(614, 170, 20, 20)).toEqual({ x: 614, y: 190 });
  });
  it('blocks every full rock at its base, allows passage behind and around it, and prevents tunneling', () => {
    for (const rock of ROCKS.objects) {
      const r = rock.collision;
      const x = r.x + r.w / 2;
      const y = r.y + r.h / 2;
      expect(canWalk(x, y), rock.id).toBe(false);
      // The upper half can occlude a player walking behind the rock.
      expect(canWalk(x, r.y - 6), rock.id).toBe(true);
      expect(canWalk(x, r.y + r.h + 4), rock.id).toBe(true);
      expect(canWalk(r.x - 8, y), rock.id).toBe(true);
      // The rock on the shore leans on the pond, so its right side is water.
      expect(canWalk(r.x + r.w + 8, y), rock.id).toBe(rock.id !== 'rock-2');
      const startY = r.y + r.h + 4;
      const stopped = movePlayer(x, startY, 0, -64);
      expect(stopped.y, rock.id).toBeGreaterThanOrEqual(r.y + r.h + 4);
      expect(stopped.y, rock.id).toBe(startY);
      expect(canWalk(stopped.x, stopped.y), rock.id).toBe(true);
      const safe = walkablePosition({ x, y });
      expect(canWalk(safe.x, safe.y), rock.id).toBe(true);
      expect(Math.hypot(safe.x - x, safe.y - y), rock.id).toBeLessThan(32);
    }
  });
  it('recovers saved positions covered by corrected solid footprints', () => {
    for (const position of [
      { x: 396, y: 293 },
      { x: 506, y: 301 },
      { x: 730, y: 550 },
    ]) {
      const safe = walkablePosition(position);
      expect(canWalk(safe.x, safe.y)).toBe(true);
      expect(Math.hypot(safe.x - position.x, safe.y - position.y)).toBeLessThan(32);
    }
    expect(walkablePosition(WORLD.spawn)).toBe(WORLD.spawn);
    expect(walkablePosition({ x: NaN, y: Infinity })).toEqual(WORLD.spawn);
  });
  it('faces the dominant touch axis even with horizontal finger drift', () => {
    expect(movementDirection(0.06, -0.9, 'right')).toBe('up');
    expect(movementDirection(-0.12, 0.8, 'left')).toBe('down');
    expect(movementDirection(0.9, -0.1, 'up')).toBe('right');
    expect(movementDirection(-0.8, 0.2, 'down')).toBe('left');
    expect(movementDirection(0, 0, 'up')).toBe('up');
  });
  it('keeps every encounter and interactive object reachable from spawn', () => {
    const queue = [WORLD.spawn],
      visited = new Set<string>();
    for (let i = 0; i < queue.length; i++) {
      const p = queue[i];
      for (const [dx, dy] of [
        [8, 0],
        [-8, 0],
        [0, 8],
        [0, -8],
      ]) {
        const x = p.x + dx,
          y = p.y + dy,
          key = `${x},${y}`;
        if (!visited.has(key) && canWalk(x, y)) {
          visited.add(key);
          queue.push({ x, y });
        }
      }
    }
    for (const target of [...CREATURES, ...WORLD_OBJECTS])
      expect(
        queue.some((p) => Math.hypot(p.x - target.x, p.y - target.y) < 40),
        target.id
      ).toBe(true);
    expect(visited.size).toBeGreaterThan(6000);
    // The road stays free from the forest edge to the crossroads and beyond.
    for (const [x, y] of [
      [540, 90],
      [580, 260],
      [90, 385],
      [940, 390],
      [400, 650],
    ])
      expect(canWalk(x, y), `${x},${y}`).toBe(true);
  });
  it('follows the round shore of the pond and stops at the garden fence and the forest edge', () => {
    // The corners of the pond's box are lawn, not water.
    expect(canWalk(800, 500)).toBe(true);
    expect(canWalk(874, 510)).toBe(false);
    expect(canWalk(800, 570)).toBe(false);
    expect(canWalk(760, 256)).toBe(false);
    expect(canWalk(760, 292)).toBe(true);
    for (const [x, y] of [
      [500, 60],
      [30, 385],
      [990, 390],
      [400, 700],
    ])
      expect(canWalk(x, y), `${x},${y}`).toBe(false);
  });
  it('blocks water and buildings while allowing movement through a clearing', () => {
    expect(canWalk(875, 574)).toBe(false);
    expect(canWalk(680, 150)).toBe(false);
    expect(canWalk(WORLD.spawn.x, WORLD.spawn.y)).toBe(true);
    expect(movePlayer(485, 390, 4, 0)).toEqual({ x: 489, y: 390 });
    expect(COLLISIONS.length).toBeGreaterThan(20);
  });
});
