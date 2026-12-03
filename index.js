const urlRegex = require("url-regex");

/** Every URL in a block of text, in order, bare domains included. */
function findUrls(text) {
  return text.match(urlRegex({ strict: false })) ?? [];
}

/** True when the whole string is one URL. */
function isUrl(value) {
  return urlRegex({ exact: true }).test(value);
}

/** URLs only when they carry a protocol. */
function strictUrls(text) {
  return text.match(urlRegex({ strict: true })) ?? [];
}

module.exports = { findUrls, isUrl, strictUrls };
