# Content spec for site/data/n{N}.js (Programación en Python)

Each unit file pushes exactly ONE unit object:

```js
window.COURSE_UNITS = window.COURSE_UNITS || [];
window.COURSE_UNITS.push({
  id: "n1",                       // n1..n8
  number: 1,
  title: "Fundamentos y Paradigmas",
  source: "Clases 1 y 2",        // main classes for the node (short label)
  sections: [
    {
      id: "n1-c",                  // n{N}-c = Sub-rama Conceptual, n{N}-p = Sub-rama Práctica
      number: "A",                 // "A" conceptual, "B" práctica
      title: "Sub-rama Conceptual",
      topics: [
        {
          id: "n1-c1",                  // unique, kebab, prefixed with unit id
          code: "C1",                   // C1, C2… conceptual; P1, P2… práctica
          title: "Características del lenguaje",              // short label for the node button (<= 40 chars)
          summary: "1–3 sentences, the core idea.",
          keyPoints: [                  // >= 2, ideally 3–6
            { term: "Definición", text: "..." }
          ],
          formulas: [                   // optional; tex WITHOUT delimiters, rendered display-mode
            { label: "Suma de grados", tex: "\\sum_{v \\in V} d(v) = 2|A|" }
          ],
          table: {                      // optional comparison table
            title: "Grafo vs Digrafo",
            headers: ["Concepto", "Grafo", "Digrafo"],
            rows: [["Aristas", "pares no ordenados", "pares ordenados"]]
          },
          example: {                    // strongly recommended: worked exercise, exam style
            title: "Ejemplo resuelto",
            statement: "optional enunciado",
            steps: ["Paso 1 ...", "Paso 2 ..."],
            result: "optional final answer"
          },
          examTip: "Trampa típica / clave de final (1–3 sentences).",
          sources: ["Clase 1.pdf", "Guia PY"],
          quiz: [                       // >= 2, ideally 3; multiple choice, 3–4 options
            { q: "...", options: ["A", "B", "C", "D"], answer: 1, explain: "Why B is right." }
          ]
        }
      ]
    }
  ]
});
```

## Rules

- Language: Spanish, neutral/professional register (no voseo, no slang). Content is for a university final exam.
- Strings are trusted HTML. Allowed tags: `<strong>`, `<em>`, `<code>`, `<br>`, `<sub>`, `<sup>`, `<pre><code>…</code></pre>`. Nothing else.
- Code: inline identifiers in `<code>`. Multi-line Python goes in `<pre><code>…</code></pre>` inside summary, keyPoint text,
  example.statement / steps / result, quiz q / options / explain. HTML-escape `<`, `>` and `&` inside code (`&lt;`, `&gt;`, `&amp;`).
  Use `\n` for newlines inside JS strings and keep 4-space indentation. Prefer template literals only if you are careful with `${`.
- Every code snippet and every "¿Qué imprime?" answer must be checked by actually running it with `python3` (use a temp dir from
  `mktemp -d` outside the project, delete nothing in the project). Paste exact output, including the exception name for errors.
- Math (rare here; e.g. perceptrón): inline `\\( ... \\)`, display `\\[ ... \\]` (KaTeX). Inside JS strings EVERY backslash must be doubled
  (`"\\(a_n = c\\,a_{n-1}\\)"`). `formulas[].tex` has no delimiters. Overline for complement: `\\overline{x}`.
- Práctica topics: the `example` is a full exam-style exercise (enunciado + solution code + explanation); quizzes are mostly
  "¿Qué imprime?" and "¿Qué está mal y cómo se arregla?" with code. Justifications follow the cátedra rule: prose, max 60 words.
- Ground every claim in the sources (the Clase PDFs first; Guia PY, parciales and Flask slides as support).
  Use the cátedra's terminology. Write your own explanations; do not paste long passages.
  If the sources are silent on a detail, prefer omitting it over inventing it.
- `sources` lists source titles exactly as in `_sources/ids.tsv` (column 3).
- Quiz: test understanding and exam-style computation, not trivia. Distractors must be plausible. `answer` is the
  0-based index. Double-check every numeric answer by hand.
- Use the canonical tree (scripts/ARBOL.md) for the node: every bullet of each sub-rama becomes a topic (or the split given
  in the task), in order. Do not add or drop items.
- Validate: `node scripts/validate.mjs n{N}` must print OK (warnings are fine only if justified).
