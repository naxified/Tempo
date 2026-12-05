/** What the API returns when someone joins the list: their own 25% first-box code. */
export interface NewsletterJoin {
  email: string;
  /** Like TEMPO25-7KQ2. */
  code: string;
  /** True when the email was already on the list; the code is the one sent the first time. */
  alreadyJoined?: boolean;
}
