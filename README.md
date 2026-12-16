# beginner-joke-line

A beginner-friendly one-liner about a phone on airplane mode that refuses to explain the baggage fees. Running the program validates the line (single sentence, plain ASCII, setup before punchline, no retired joke furniture), writes it to `entry.txt` inside `MAKEFUN_OUTPUT_DIR`, reads it back to verify it is byte-identical, and prints it to stdout.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---
