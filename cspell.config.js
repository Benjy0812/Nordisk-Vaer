import { defineConfig } from 'cspell'

export default defineConfig({
  version: '0.2',
  dictionaryDefinitions: [
    {
      name: 'nb-no',
      path: './dictionaries/nb_NO.txt',
      addWords: true,
    },
    {
      name: 'custom-project-words',
      path: './dictionaries/custom.txt',
      addWords: true,
    },
  ],
  dictionaries: ['nb-no', 'custom-project-words'],
  ignorePaths: [
    '.claude',
    'dictionaries/**',
    'dist',
    'docs',
    'node_modules',
    'bun.lock',
    'CLAUDE.md',
    'cspell.config.js',
    'eslint.config.js',
  ],
})
