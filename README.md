# markdown-link-audit

A dependency-free Node.js CLI for finding broken local links in Markdown documentation.

## Features

- Inline links, image links and reference-style links
- Relative file targets and heading fragments
- GitHub-style heading slugs, including duplicate headings
- Ignores HTTP(S), mailto, tel, data and protocol-relative URLs
- Skips fenced code blocks, HTML comments, hidden folders, node_modules and .git
- Rejects local paths that escape the selected audit root
- Human-readable and JSON output

## Requirements

Node.js 20 or newer. No runtime dependencies.

## Usage

```sh
npx markdown-link-audit .
npx markdown-link-audit ./docs
npx markdown-link-audit ./docs --json
```

Exit codes: 0 no issues, 1 broken or unsafe links found, 2 invalid invocation or no Markdown files.

## Scope and limitations

This is a lightweight checker, not a full CommonMark parser. It does not fetch external URLs, validate HTML links, or resolve reference definitions across files. Heading slug generation follows common GitHub conventions but may differ for custom renderer extensions. It reads files and never executes project code.

## Development

```sh
npm test
npm run check
```

## License

MIT.
