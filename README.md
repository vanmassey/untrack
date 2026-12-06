# Untrack

Untrack removes common tracking parameters from links in pasted text. It runs entirely in your browser: links are not sent to a server, stored, or looked up.

## Use it

Open `index.html`, paste a link or a paragraph with links, then choose **Clean links**. Copy the result when it looks right. The page has no external scripts, fonts, network requests, or storage.

It removes `utm_*` parameters and a short list of common click IDs such as `fbclid` and `gclid`. It keeps other query parameters and URL fragments because they may be needed to reach the right page.

## Run the tests

Requires Node.js 20 or newer. There are no npm dependencies.

```sh
npm test
```

GitHub Actions runs the same tests on Node.js 20, 22, and 24 for pushes and pull requests.

## Limits

This is a best-effort cleaner, not a guarantee of anonymity. It removes only the tracking keys listed in `src/clean.js`; other sites may use different names.

## License

MIT. See [LICENSE](LICENSE).
