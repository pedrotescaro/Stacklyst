// @vitest-environment node
import type { Driver } from 'neo4j-driver';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  GRAPH_FOLLOW_TIMEOUT_MS,
  GraphFollowTimeout,
  readGraphFollowCandidates,
} from './follow-candidates';

const input = {
  viewerId: 'viewer-foo',
  recentSince: 123456,
  exclude: ['hide-foo', ' hide-foo '],
  revision: '42',
};
const row = {
  studies: ['TS'],
  interactions: [{ author_id: 'author-bar', language: null }],
  network: [{ id: 'peer-q', count: 2 }],
  related: [],
  discovery: [],
};

function mockDriver(data: unknown = row) {
  const run = vi.fn(async () => ({ records: [{ toObject: () => data }] }));
  const close = vi.fn(async () => undefined);
  const executeRead = vi.fn((callback) => callback({ run }));
  const session = vi.fn(() => ({ close, executeRead }));
  return { driver: { session } as unknown as Driver, run, close, executeRead, session };
}

afterEach(() => vi.useRealTimers());

describe('Neo4j recommendation candidates', () => {
  it('validates the result and sends bounded parameters in a read-only timed transaction', async () => {
    const fixture = mockDriver();
    expect(await readGraphFollowCandidates(fixture.driver, input)).toEqual(row);
    expect(fixture.session).toHaveBeenCalledWith({ defaultAccessMode: 'READ' });
    expect(fixture.executeRead).toHaveBeenCalledWith(expect.any(Function), { timeout: 300 });
    expect(fixture.run).toHaveBeenCalledWith(
      expect.stringContaining('LIMIT $networkLimit'),
      expect.objectContaining({
        ...input,
        exclude: ['hide-foo'],
        recentSince: expect.anything(),
      })
    );
    const cypher = vi.mocked(fixture.run).mock.calls[0] as unknown as [string];
    expect(cypher[0]).not.toMatch(/viewer-foo|hide-foo/);
    expect(fixture.close).toHaveBeenCalledOnce();
  });

  it('rejects oversized ID lists before opening Bolt', async () => {
    const fixture = mockDriver();
    await expect(
      readGraphFollowCandidates(fixture.driver, {
        ...input,
        exclude: Array.from({ length: 51 }, (_, index) => 'excluded-' + index),
      })
    ).rejects.toThrow();
    expect(fixture.session).not.toHaveBeenCalled();
  });

  it('rejects inconsistent projection values at the repository boundary', async () => {
    const fixture = mockDriver({ ...row, network: [{ id: 'peer', count: 999 }] });
    await expect(readGraphFollowCandidates(fixture.driver, input)).rejects.toThrow();
  });

  it('expires while acquiring Bolt and asks to close the session without waiting', async () => {
    vi.useFakeTimers();
    const fixture = mockDriver();
    fixture.executeRead.mockImplementation(() => new Promise(() => undefined));
    fixture.close.mockImplementation(() => new Promise(() => undefined));
    const pending = readGraphFollowCandidates(fixture.driver, input);
    const rejected = expect(pending).rejects.toBeInstanceOf(GraphFollowTimeout);
    await vi.advanceTimersByTimeAsync(GRAPH_FOLLOW_TIMEOUT_MS);
    await rejected;
    expect(fixture.close).toHaveBeenCalledOnce();
  });
});
