import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach} from 'vitest';

// Mock IntersectionObserver to prevent errors in components 
// that use scroll-based animations (like Framer Motion)
(window as any).IntersectionObserver = class IntersectionObserver {
  constructor() {}
  disconnect() {}
  observe() { return null; }
  unobserve() { return null; }
  takeRecords() { return []; }
} as any;

afterEach(() => {
  cleanup(); // Ensures the DOM is clean between tests
});