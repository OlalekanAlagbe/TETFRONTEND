/**
 * Funds, currencies and the fee maths for the giving flow.
 *
 * Money is handled in minor units nowhere in this prototype — amounts are plain
 * numbers, because nothing here ever reaches a payment processor. A real
 * implementation stores and transmits integer minor units (kobo, cents) and
 * never a float, since 0.1 + 0.2 is not 0.3 and a donation is not a place to
 * discover that.
 */

export const funds = [
  {
    id: 'general',
    name: 'General Fund',
    description: 'Keeps everything on GreatGod free to read — writing, editing, hosting, bandwidth.',
  },
  {
    id: 'translation',
    name: 'Bible Translation Fund',
    description: 'Supports partner translators working in languages with no published Scripture.',
  },
  {
    id: 'building',
    name: 'Building Fund',
    description: 'Grace Covenant Church building works. Restricted — used for nothing else.',
  },
]

/**
 * Two currencies, with their own presets and minimums. The fee model differs
 * per currency because in reality it differs per processor and per region.
 */
export const currencies = {
  NGN: {
    code: 'NGN',
    symbol: '₦',
    label: 'Nigerian Naira (₦)',
    presets: [5000, 10000, 25000, 50000],
    minimum: 500,
    // Local card rails: a flat percentage.
    fee: (amount) => Math.round(amount * 0.015),
    methods: ['card', 'transfer', 'mobile'],
  },
  USD: {
    code: 'USD',
    symbol: '$',
    label: 'US Dollar ($)',
    presets: [15, 30, 75, 150],
    minimum: 5,
    // International cards: percentage plus a fixed component.
    fee: (amount) => Math.round((amount * 0.029 + 0.3) * 100) / 100,
    // Mobile money is a regional rail — it isn't offered for USD gifts. This is
    // what drives the "method unavailable in your region" state in the design.
    methods: ['card', 'transfer'],
  },
}

export const paymentMethods = [
  { id: 'card', label: 'Card', description: 'Visa, Mastercard, Verve' },
  { id: 'transfer', label: 'Bank transfer', description: 'Direct bank transfer' },
  { id: 'mobile', label: 'Mobile money', description: 'MTN, Airtel' },
]

/**
 * The outcomes the processing step can produce.
 *
 * mock: in this build the outcome is chosen from a dropdown before you submit.
 * Every one of these is a real thing a payment processor returns, and each has
 * its own copy because "payment failed" tells a donor nothing about what to do
 * next — the whole point of enumerating them.
 */
export const outcomes = {
  success: { id: 'success', label: 'Succeeds' },
  declined: {
    id: 'declined',
    label: 'Card declined',
    title: 'Your card was declined',
    message: 'No amount was charged. Try a different card, or use bank transfer instead.',
    retryable: true,
  },
  insufficient: {
    id: 'insufficient',
    label: 'Insufficient funds',
    title: 'There aren’t enough funds on this card',
    message: 'No amount was charged. Try a smaller gift, a different card, or bank transfer.',
    retryable: true,
  },
  provider: {
    id: 'provider',
    label: 'Provider error',
    title: 'Our payment provider is having trouble',
    message: "This isn't your card. Nothing was charged. Please try again in a few minutes.",
    retryable: true,
  },
  network: {
    id: 'network',
    label: 'Network error',
    title: 'We lost connection before the payment completed',
    message:
      "We can't confirm whether it went through, so we haven't charged you again. Check your email in a few minutes before retrying.",
    retryable: true,
  },
  timeout: {
    id: 'timeout',
    label: 'Bank timeout',
    title: 'This is taking longer than expected',
    message:
      "Your bank hasn't responded yet. We'll email you once it's confirmed — no need to try again.",
    retryable: false,
  },
}

/** '₦10,000' / '$30.00' */
export function formatMoney(amount, currencyCode = 'NGN') {
  return new Intl.NumberFormat(currencyCode === 'NGN' ? 'en-NG' : 'en-US', {
    style: 'currency',
    currency: currencyCode,
    minimumFractionDigits: currencyCode === 'NGN' ? 0 : 2,
    maximumFractionDigits: currencyCode === 'NGN' ? 0 : 2,
  }).format(amount)
}

export function getFund(id) {
  return funds.find((fund) => fund.id === id)
}

/**
 * The date a monthly gift would next be charged: the same day next month, or
 * the last day of that month when it's shorter.
 *
 * The obvious version — `date.setMonth(date.getMonth() + 1)` — is wrong, and
 * wrong in a way that only shows up at month ends: 31 January + 1 month
 * overflows to 3 March, so a donor who set up a gift on the 31st would be told
 * their next charge lands in the wrong month. Clamping the day first is the fix.
 */
export function nextChargeDate(from) {
  const start = new Date(from)
  const targetYear = start.getFullYear() + (start.getMonth() === 11 ? 1 : 0)
  const targetMonth = (start.getMonth() + 1) % 12

  // Day 0 of the following month is the last day of the target month.
  const daysInTargetMonth = new Date(targetYear, targetMonth + 1, 0).getDate()
  const day = Math.min(start.getDate(), daysInTargetMonth)

  const next = new Date(targetYear, targetMonth, day, 12)
  return `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, '0')}-${String(next.getDate()).padStart(2, '0')}`
}
