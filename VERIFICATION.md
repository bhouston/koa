# VerifyScript case study

This branch checks Koa with the VerifyScript CLI. From the root of this checkout, run

```sh
vsc check -p tsconfig.verifyscript.json
```

The study covers `getMediaType`, `forwardedProtocol`, `searchValue`. Read each contract for its input assumptions. Checks apply to these helpers in isolation. They do not establish that every caller satisfies those assumptions.

The study moves media type parsing to a separate module and uses the first semicolon index in place of a limited split. Two other helpers extract protocol selection and query formatting from request accessors.
