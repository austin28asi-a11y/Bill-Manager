/**
 * Stripe Payment Links — maps product slugs to live Stripe checkout URLs.
 * Source: /home/team/shared/stripe-payment-links.json
 */
const PAYMENT_LINKS: Record<string, string> = {
  "mushroom-table-lamp": "https://buy.stripe.com/9B6cN5cTugYi0iQ3fa2kw00",
  "abstract-wavy-mirror": "https://buy.stripe.com/28E9AT1aMbDY4z62b62kw01",
  "magnetic-phone-wallet-stand": "https://buy.stripe.com/dRmaEX6v6bDY9Tq1722kw02",
  "chunky-y2k-resin-ring-set": "https://buy.stripe.com/bJe14n1aM7nIghOaHC2kw03",
  "retro-mini-bluetooth-speaker": "https://buy.stripe.com/fZu6oH1aMfUe3v2g1W2kw04",
  "interactive-dog-puzzle-toy": "https://buy.stripe.com/9B614n5r24bwc1y02Y2kw05",
  "aesthetic-cat-water-fountain": "https://buy.stripe.com/5kQ8wP3iUbDYd5CcPK2kw06",
  "gua-sha-facial-roller-set": "https://buy.stripe.com/fZu4gzg5G6jE0i8zu2kw07",
  "aesthetic-aromatherapy-diffuser": "https://buy.stripe.com/aFaeVd3iU37saXu7vq2kw08",
  "oversized-graphic-tee": "https://buy.stripe.com/14A5kD3iU7nI7Lig1W2kw09",
  "pickleball-accessory-kit": "https://buy.stripe.com/dRmcN506IcI29TqcPK2kw0a",
  "led-neon-sign": "https://buy.stripe.com/8x27sL8DecI2d5Cg1W2kw0b",
  "shoe-charm-variety-pack": "https://buy.stripe.com/bJe28rg5G0ZkaXu5ni2kw0c",
  "smart-posture-corrector-device": "https://buy.stripe.com/4gM6oH5r24bwghO1722kw0d",
  "magnetic-phone-cooling-fan": "https://buy.stripe.com/9B614n3iU5fA7Lig1W2kw0e",
  "funny-canvas-tote-bag": "https://buy.stripe.com/7sYaEX1aMbDYfdKbLG2kw0f",
};

/** Get the Stripe checkout URL for a product by its slug, or undefined if not available. */
export function getPaymentLink(slug: string): string | undefined {
  return PAYMENT_LINKS[slug];
}
