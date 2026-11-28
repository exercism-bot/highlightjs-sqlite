/*
Language: SQLite
Description: The dialect of SQL understood by SQLite and its sqlite3 command-line shell
Category: database
Author: @iHiD
Website: https://www.sqlite.org/lang.html
*/

import { type HLJSApi, type Language, type Mode } from "highlight.js";

// The 147 keywords listed at https://www.sqlite.org/lang_keywords.html.
// NULL is listed under LITERALS instead, alongside TRUE and FALSE. CURRENT,
// KEY and ROW are often column names (json_each has a "key" column), so they
// are only highlighted in the phrases listed in KEYWORD_PHRASES.
const KEYWORDS = [
  "abort", "action", "add", "after", "all", "alter", "always", "analyze",
  "and", "as", "asc", "attach", "autoincrement", "before", "begin", "between",
  "by", "cascade", "case", "cast", "check", "collate", "column", "commit",
  "conflict", "constraint", "create", "cross", "current_date",
  "current_time", "current_timestamp", "database", "default", "deferrable",
  "deferred", "delete", "desc", "detach", "distinct", "do", "drop", "each",
  "else", "end", "escape", "except", "exclude", "exclusive", "exists",
  "explain", "fail", "filter", "first", "following", "for", "foreign", "from",
  "full", "generated", "glob", "group", "groups", "having", "if", "ignore",
  "immediate", "in", "index", "indexed", "initially", "inner", "insert",
  "instead", "intersect", "into", "is", "isnull", "join", "last",
  "left", "like", "limit", "match", "materialized", "natural", "no", "not",
  "nothing", "notnull", "nulls", "of", "offset", "on", "or", "order",
  "others", "outer", "over", "partition", "plan", "pragma|10", "preceding",
  "primary", "query", "raise", "range", "recursive", "references", "regexp",
  "reindex", "release", "rename", "replace", "restrict", "returning",
  "right", "rollback", "rows", "savepoint", "select", "set", "table",
  "temp", "temporary", "then", "ties", "to", "transaction", "trigger",
  "unbounded", "union", "unique", "update", "using", "vacuum", "values",
  "view", "virtual", "when", "where", "window", "with", "without",
  // Not a keyword, but it marks a table as strict in CREATE TABLE.
  "strict",
];

const LITERALS = ["null", "true", "false"];

// The column types allowed in a STRICT table (https://www.sqlite.org/stricttables.html),
// plus NUMERIC, the one type affinity that has no STRICT type.
const TYPES = ["int", "integer", "real", "text", "blob", "any", "numeric"];

// The functions documented at https://www.sqlite.org/lang_corefunc.html,
// lang_aggfunc.html, lang_datefunc.html, windowfunctions.html,
// lang_mathfunc.html and json1.html, plus the functions that the sqlite3
// shell (and so the Exercism test runner) loads: generate_series and the
// percentile family.
const FUNCTIONS = [
  // Core
  "abs", "changes", "char", "coalesce", "concat", "concat_ws", "format",
  "glob", "hex", "if", "ifnull", "iif", "instr", "last_insert_rowid",
  "length", "like", "likelihood", "likely", "load_extension", "lower",
  "ltrim", "max", "min", "nullif", "octet_length", "printf", "quote",
  "random", "randomblob", "replace", "round", "rtrim", "sign", "soundex",
  "sqlite_compileoption_get", "sqlite_compileoption_used", "sqlite_offset",
  "sqlite_source_id", "sqlite_version", "substr", "substring",
  "total_changes", "trim", "typeof", "unhex", "unicode", "unistr",
  "unistr_quote", "unlikely", "upper", "zeroblob",
  // Aggregate
  "avg", "count", "group_concat", "string_agg", "sum", "total", "median",
  "percentile", "percentile_cont", "percentile_disc",
  // Date and time
  "date", "time", "datetime", "julianday", "unixepoch", "strftime",
  "timediff",
  // Window
  "row_number", "rank", "dense_rank", "percent_rank", "cume_dist", "ntile",
  "lag", "lead", "first_value", "last_value", "nth_value",
  // Maths
  "acos", "acosh", "asin", "asinh", "atan", "atan2", "atanh", "ceil",
  "ceiling", "cos", "cosh", "degrees", "exp", "floor", "ln", "log", "log10",
  "log2", "mod", "pi", "pow", "power", "radians", "sin", "sinh", "sqrt",
  "tan", "tanh", "trunc",
  // JSON
  "json", "jsonb", "json_array", "jsonb_array", "json_array_length",
  "json_error_position", "json_extract", "jsonb_extract", "json_insert",
  "jsonb_insert", "json_object", "jsonb_object", "json_patch", "jsonb_patch",
  "json_pretty", "json_remove", "jsonb_remove", "json_replace",
  "jsonb_replace", "json_set", "jsonb_set", "json_type", "json_valid",
  "json_quote", "json_group_array", "jsonb_group_array", "json_group_object",
  "jsonb_group_object", "json_each", "jsonb_each", "json_tree", "jsonb_tree",
  // Table-valued functions in the sqlite3 shell
  "generate_series",
];

export default function (hljs: HLJSApi): Language {
  const KEYWORD_PHRASES: Mode = {
    scope: "keyword",
    match:
      /\b(?:(?:primary|foreign)\s+key|for\s+each\s+row|current\s+row|without\s+rowid)\b/,
  };

  const STRING: Mode = {
    scope: "string",
    begin: /'/,
    end: /'/,
    contains: [{ match: /''/ }],
  };

  // SQLite reads "x", `x` and [x] as names, so keywords inside them stay plain.
  const QUOTED_IDENTIFIER: Mode = {
    variants: [
      { match: /"(?:[^"]|"")*"/ },
      { match: /`(?:[^`]|``)*`/ },
      { match: /\[[^\]]*\]/ },
    ],
  };

  // In j.key or t.value, the part after the dot is a column name.
  const QUALIFIED_NAME: Mode = {
    match: /\.[A-Za-z_][A-Za-z0-9_]*/,
  };

  const BLOB: Mode = {
    scope: "number",
    match: /\b[xX]'[0-9a-fA-F]*'/,
  };

  const NUMBER: Mode = {
    scope: "number",
    relevance: 0,
    variants: [
      { match: /\b0[xX][0-9a-fA-F](?:_?[0-9a-fA-F])*\b/ },
      {
        match:
          /(?:\b\d(?:_?\d)*(?:\.(?:\d(?:_?\d)*)?)?|\.\d(?:_?\d)*)(?:[eE][+-]?\d(?:_?\d)*)?\b/,
      },
    ],
  };

  const PARAMETER: Mode = {
    scope: "variable",
    variants: [{ match: /\?\d*/ }, { match: /[:@$][A-Za-z_][A-Za-z0-9_]*/ }],
  };

  const FUNCTION: Mode = {
    scope: "built_in",
    match: new RegExp(`\\b(?:${FUNCTIONS.join("|")})(?=[ \\t]*\\()`),
  };

  const OPERATOR: Mode = {
    scope: "operator",
    relevance: 0,
    match: /\|\||->>|->|<<|>>|<=|>=|==|!=|<>|[-+*\/%&|~<>=]/,
  };

  return {
    name: "SQLite",
    aliases: ["sqlite3"],
    case_insensitive: true,
    keywords: {
      $pattern: /\b[A-Za-z_][A-Za-z0-9_]*\b/,
      keyword: KEYWORDS,
      literal: LITERALS,
      type: TYPES,
    },
    contains: [
      hljs.COMMENT("--", "$"),
      hljs.C_BLOCK_COMMENT_MODE,
      BLOB,
      STRING,
      KEYWORD_PHRASES,
      QUOTED_IDENTIFIER,
      QUALIFIED_NAME,
      FUNCTION,
      NUMBER,
      PARAMETER,
      OPERATOR,
    ],
  };
}
