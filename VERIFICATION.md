# VerifyScript case study

From the root of this checkout, run the VerifyScript CLI.

```sh
vsc check -p tsconfig.verifyscript.json
```

The study moves media type parsing and extracts request and response decisions into a module with no server dependencies. The two limited splits use the first separator index and a slice. Header regexes are local so the verifier can use their patterns. The proof of content length checks acceptance and rejection examples, not the number parsed.

Each proof assumes its declared input types and preconditions. The CLI checks these helpers independently of their callers.

## Checked functions

- `src/header-values.ts#formatETag`
- `src/header-values.ts#forwardedProtocol`
- `src/header-values.ts#freshMethod`
- `src/header-values.ts#freshStatus`
- `src/header-values.ts#getMediaType`
- `src/header-values.ts#hostWithoutPort`
- `src/header-values.ts#ipLiteral`
- `src/header-values.ts#normalizeDomain`
- `src/header-values.ts#parseContentLength`
- `src/header-values.ts#redirectMessage`
- `src/header-values.ts#requestOrigin`
- `src/header-values.ts#searchValue`
- `src/header-values.ts#validStatus`
