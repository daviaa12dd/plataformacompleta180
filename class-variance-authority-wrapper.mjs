// Wrapper to fix Replit's npm cache serving corrupted class-variance-authority package
// The package is missing .mjs files, only has .cjs/.js versions
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const cvaModule = require('class-variance-authority/dist/index.js');

// Export both default and named exports
export default cvaModule;
export const { cva, cx } = cvaModule;
