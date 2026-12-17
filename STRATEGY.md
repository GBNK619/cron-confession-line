# Strategy

- Keep the confession to a single vivid scheduling mistake with a concrete,
  countable consequence, so the joke lands without setup.
- Use a familiar autocorrect mishap as the cause: instantly relatable, and it
  frames the narrator as the culprit rather than blaming the tooling.
- Stay comfortably inside the 140-character gate while leaving room for the
  punchline, and validate the length in code before writing output.
- Ship the smallest deterministic program possible: Node-only APIs, one fixed
  string, recursive output-directory creation, UTF-8 output, no dependencies
  and no randomness, so every run produces identical bytes.

Validation: output length checked against the gate before writing.
