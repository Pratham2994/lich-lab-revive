# lich-lab-revive

A Node.js project that depends on url-regex, a dead package, for testing Lich's revivals and recordings.

The dependencies are old on purpose. This repo is a test patient for [Lich](https://lich-teal.vercel.app): its known issues let us check that every scan finding and every fix is right. Do not use it as a template.

## Run the tests

```sh
npm ci
npm test
```

What Lich should find: url-regex 5.0.0 with an advisory that has no fix (Revive). The tests call url-regex in five ways, so recording them gives a soul to replay.
