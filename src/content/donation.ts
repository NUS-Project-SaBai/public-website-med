export type DonationDetails = {
  qrImage: string
  expiresOn: string
  recipient: string
}

// A QR is displayed only with complete details and through its expiry date
// in Singapore time. With no current QR, visitors use the project email.
export function isDonationCurrent(donation: DonationDetails, now = Date.now()) {
  if (
    !donation.qrImage ||
    !donation.recipient ||
    !/^\d{4}-\d{2}-\d{2}$/.test(donation.expiresOn)
  )
    return false
  const day = Date.parse(`${donation.expiresOn}T00:00:00Z`)
  if (
    !Number.isFinite(day) ||
    new Date(day).toISOString().slice(0, 10) !== donation.expiresOn
  )
    return false
  return now <= Date.parse(`${donation.expiresOn}T23:59:59.999+08:00`)
}
