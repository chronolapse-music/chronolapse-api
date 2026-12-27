import { afterEach, describe, expect, it, vi } from 'vitest';

import { MemoryCache } from '../../../src/shared/cache/memory-cache.js';

describe('MemoryCache', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('should store and retrieve a value', () => {
    const cache = new MemoryCache<string>(5000);

    cache.set('artist', 'Andre Matos');

    expect(cache.get('artist')).toBe('Andre Matos');
  });

  it('should return undefined for a missing key', () => {
    const cache = new MemoryCache<string>(5000);

    expect(cache.get('missing')).toBeUndefined();
  });

  it('should remove expired entries', () => {
    vi.useFakeTimers();

    const cache = new MemoryCache<string>(5000);

    cache.set('artist', 'Andre Matos');

    vi.advanceTimersByTime(5001);

    expect(cache.get('artist')).toBeUndefined();
  });

  it('should respect the maximum number of entries', () => {
    const cache = new MemoryCache<string>(5000, 2);

    cache.set('artist1', 'Andre Matos');
    cache.set('artist2', 'Angra');
    cache.set('artist3', 'Shaman');

    expect(cache.get('artist1')).toBeUndefined();
    expect(cache.get('artist2')).toBe('Angra');
    expect(cache.get('artist3')).toBe('Shaman');
  });
});
