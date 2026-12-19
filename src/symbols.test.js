import { describe, expect, it } from 'bun:test'
import { symbolToText } from './symbols.js'

describe('English SymbolCode to Norsk SymbolText', () => {
  it('Convert eng to nor', () => {
    expect(symbolToText('clearsky_day')).toBe('Klarvær')
  })
})
