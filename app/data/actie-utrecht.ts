import { openingsactieUtrecht } from './openingsactie-utrecht'

/**
 * `/actie-utrecht` — the compact, single-column version of the Utrecht
 * opening campaign, from the Claude Design handoff
 * `Openingsactie Utrecht v3.dc.html`. The handoff's hero video is left out.
 *
 * The openingsactie it was built for — the first week free, for the first
 * ten pupils, until 31 October 2026 — has ended, and with it the countdown,
 * the places counter and the free-week saving. The page now offers the
 * gratis proefles and nothing else, like `/openingsactie-utrecht`.
 */

export const actieUtrecht = {
  seoTitle: 'Bijles in Utrecht: claim je gratis proefles',
  seoDescription:
    'Bijles in wiskunde, natuurkunde en scheikunde in Utrecht, bij jou thuis door universitaire bèta-studenten. Plan vrijblijvend een gratis proefles.',

  ctaLabel: 'Proefles claimen',

  /** The hero's title and subtitle are `/openingsactie-utrecht`'s, so they can't drift. */
  title: openingsactieUtrecht.hero.title,
  subtitle: openingsactieUtrecht.hero.body,

  claim: {
    kicker: 'Gratis proefles in Utrecht?',
    title: 'Claim je gratis proefles hieronder 👇',
  },

  form: {
    title: 'Vul je gegevens in en claim je gratis proefles',
  },

  promises: openingsactieUtrecht.hero.promises,

  contactLead: 'Sneller contact?',
} as const
