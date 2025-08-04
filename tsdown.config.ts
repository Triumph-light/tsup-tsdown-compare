import { defineConfig } from 'tsdown'

export default defineConfig([
  {
    entry: {
      'index.ts': 'src/node/index.ts'
    },
    outDir: 'dist/node',
  },
    {
    entry: {
      'index.ts': 'src/client/index.ts'
    },
    outDir: 'dist/client',
  }
])