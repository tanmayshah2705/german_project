import { afterEach } from 'vitest';
import '@testing-library/jest-dom/vitest';

// React 18 needs this flag so Testing Library's `act` warnings stay accurate.
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

afterEach(async () => {
  // Component tests run in jsdom; engine tests run in node and skip cleanup.
  if (typeof document !== 'undefined') {
    const { cleanup } = await import('@testing-library/react');
    cleanup();
  }
});
