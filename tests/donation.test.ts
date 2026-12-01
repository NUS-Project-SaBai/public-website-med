import assert from 'node:assert/strict'
import { test } from 'node:test'
import { isDonationCurrent } from '../src/content/donation.ts'

const donation = {
  qrImage: '/images/approved-qr.png',
  recipient: 'Project Sa’Bai',
  expiresOn: '2026-12-31',
}

test('QR remains visible through its Singapore expiry date, then disappears', () => {
  assert.equal(
    isDonationCurrent(donation, Date.parse('2026-12-31T23:59:59.999+08:00')),
    true,
  )
  assert.equal(
    isDonationCurrent(donation, Date.parse('2027-01-01T00:00:00+08:00')),
    false,
  )
})

test('missing image, recipient, or expiry never presents a payment QR', () => {
  for (const key of ['qrImage', 'recipient', 'expiresOn']) {
    assert.equal(
      isDonationCurrent({ ...donation, [key]: '' }, Date.parse('2026-12-01')),
      false,
    )
  }
})

test('invalid calendar dates do not extend a QR validity period', () => {
  for (const expiresOn of [
    '2026-02-29',
    '2026-02-31',
    '2026-13-01',
    '31/12/2026',
    'invalid',
  ]) {
    assert.equal(
      isDonationCurrent({ ...donation, expiresOn }, Date.parse('2026-01-01')),
      false,
    )
  }
})

test('valid leap-day QR expires at the end of that day in Singapore', () => {
  const leap = { ...donation, expiresOn: '2028-02-29' }
  assert.equal(
    isDonationCurrent(leap, Date.parse('2028-02-29T20:00:00+08:00')),
    true,
  )
  assert.equal(
    isDonationCurrent(leap, Date.parse('2028-03-01T00:00:00+08:00')),
    false,
  )
})
