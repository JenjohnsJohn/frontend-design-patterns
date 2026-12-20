# frontend-design-patterns

Undo and redo history for immutable frontend state.

**Developer preview · MIT**

Use snapshots for small serializable editors. A new edit after undo discards the old future. Large documents may need patch-based history.

Use Node 22 or newer. The test file doubles as a runnable example.

## Check locally

```sh
node --test test.mjs
```

See [next steps](ROADMAP.md) and [contribution guidance](CONTRIBUTING.md).
