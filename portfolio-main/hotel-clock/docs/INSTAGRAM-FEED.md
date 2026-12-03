# Connecting the Instagram Archive

The Archive room is connected to `@hotelclock.us`. Until real post URLs are configured, it shows the visitor-facing profile link without fake tiles or developer instructions. There are three ways to show real posts.

## Option 1 — selected official embeds

This is the easiest secure option for a static GitHub Pages site.

1. Open `js/app.js`.
2. Find `instagramPostUrls` near the top.
3. Paste public post or reel URLs:

```js
const instagramPostUrls = [
  "https://www.instagram.com/p/POST_ID_1/",
  "https://www.instagram.com/p/POST_ID_2/",
  "https://www.instagram.com/reel/REEL_ID_3/"
];
```

The Archive room will reveal its feed and load Instagram's official embed script. This displays selected posts, but it does not automatically discover future posts.

## Option 2 — auto-updating widget

Create an account with an Instagram feed-widget provider, connect `@hotelclock.us`, and provide the generated embed snippet. The snippet can replace the `instagram-feed` container in `index.html`. Review the provider's privacy, pricing, branding, and refresh limits first.

## Option 3 — official Meta API with a serverless endpoint

For a truly custom and automatically updating feed:

1. Use an Instagram professional account.
2. Create a Meta developer app and authorize Instagram media access.
3. Store the access token as a secret in a serverless platform such as Netlify Functions, Vercel Functions, or Cloudflare Workers.
4. Have that protected function request recent media and return only the fields the website needs.
5. Point the Archive room to the protected function.

Never put an Instagram or Meta access token in `app.js`, HTML, or a public GitHub repository.

Meta oEmbed can display an individual public post URL, but it does not provide an automatically updating list of every post on a profile. That is why the static version uses selected URLs, a direct profile link, or a widget until a protected API connection is configured.

