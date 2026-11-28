# highlightjs-sqlite &middot; [![GitHub license](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/exercism/highlightjs-sqlite/blob/main/LICENSE) [![npm version](https://img.shields.io/npm/v/@exercism/highlightjs-sqlite.svg?style=flat)](https://www.npmjs.com/package/@exercism/highlightjs-sqlite)

This repository contains a highlight.js plugin for [SQLite's dialect of SQL](https://www.sqlite.org/lang.html), as run by the `sqlite3` command-line shell.

The grammar takes its keywords from [SQLite's keyword list](https://www.sqlite.org/lang_keywords.html) and its functions from SQLite's function documentation.
It highlights SQLite's own syntax, such as `PRAGMA`, `GLOB`, `REGEXP`, `ISNULL`, blob literals (`x'0A1F'`), `?1`/`:name`/`@name`/`$name` parameters, the `->` and `->>` JSON operators, and `"name"`, `` `name` `` and `[name]` identifiers.
The grammar uses no regex lookbehind.

## Installation

To install the package, run:

```shell
npm install @exercism/highlightjs-sqlite
```

Then register it:

```javascript
import hljs from "highlight.js";
import hljsDefineSqlite from "@exercism/highlightjs-sqlite";

hljs.registerLanguage("sqlite", hljsDefineSqlite);
```

## Tests

To run the tests, run:

```shell
bun test
```

The files in `test/markup/` hold SQL snippets and the HTML expected for each one.
Three of them are example solutions from the [SQLite track](https://github.com/exercism/sqlite).
After changing the grammar, run `bin/update-expected` and read the diff of the `.expected` files.

To render every example solution in a local clone of the SQLite track with this grammar, highlight.js's `sql` and `pgsql`, run:

```shell
bin/render-track ../sqlite out/
```

## Publish on NPM

To publish the package, run:

```shell
bun publish
```

## Local development

First, install the dependencies:

```shell
bun install
```

Then run:

```shell
bun dev
```

This will start a [Vite dev server](https://vite.dev/) that shows some highlighted SQLite code.
