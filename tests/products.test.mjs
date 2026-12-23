import { test } from 'node:test'
import assert from 'node:assert/strict'
import { products, categories, formatPrice, filterProducts } from '../lib/products.js'

test('product ids and names are unique', () => {
  assert.equal(new Set(products.map((p) => p.id)).size, products.length)
  assert.equal(new Set(products.map((p) => p.name)).size, products.length)
})

test('every product has a positive price and a known category', () => {
  for (const p of products) {
    assert.ok(Number.isInteger(p.price) && p.price > 0, p.name)
    assert.ok(categories.includes(p.category), p.name)
    assert.match(p.image, /^https:\/\//)
  }
})

test('filterProducts returns all products for Semua and only matches otherwise', () => {
  assert.equal(filterProducts('Semua').length, products.length)
  const gamis = filterProducts('Gamis')
  assert.ok(gamis.length > 0)
  assert.ok(gamis.every((p) => p.category === 'Gamis'))
  assert.equal(filterProducts('TidakAda').length, 0)
})

test('formatPrice formats rupiah without decimals', () => {
  assert.match(formatPrice(385000), /385\.000/)
})
