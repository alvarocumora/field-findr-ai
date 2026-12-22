import { describe, expect, it } from 'vitest';
import { visitReview } from './visitReview';

describe('visit review', () => {
  it('keeps legacy visits out of the upcoming queue without inferring attendance', () => {
    expect(visitReview('completada', null)).toEqual({
      closed: true, legacy: true, needsConfirmation: true,
    });
  });

  it('flags missing completion on current records too', () => {
    expect(visitReview('done', null).needsConfirmation).toBe(true);
    expect(visitReview('done', '2026-12-01T12:00:00Z').needsConfirmation).toBe(false);
    expect(visitReview('confirmed', null).closed).toBe(false);
    expect(visitReview('no_show', null).needsConfirmation).toBe(false);
  });
});
