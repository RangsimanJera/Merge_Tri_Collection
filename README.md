# Collection Merge Project (TypeScript + Vitest)

A TypeScript Project for merges three collections into a single array sorted in ascending without using any built-in `sort` function.

## Given

The input collections are guaranteed to be pre-sorted as follows:

- `collection_1`: sorted in ascending order **"minimum(0) to maximum"**
- `collection_2`: sorted in descending order **"maximum to minimum(0)"**
- `collection_3`: sorted in ascending order **"minimum(0) to maximum"**

## Requirements
- `Node.js >= 20`
- `pnpm`

## Install Dependencies

```bash
pnpm install
```

## Run Application

Execute the sample program.

```bash
pnpm start
```

Expected output:

```text
Merged Result:
[
  1, 2, 3, 4, 5,
  6, 7, 8, 9
]
```

## Run Unit Test

This project uses **Vitest** for unit testing.

### 1. Run All Tests Once

This command executes all test cases and displays the results in the terminal.

```bash
pnpm test
```

### 2. Run Tests in Watch Mode

This command starts Vitest in watch mode and automatically re-runs tests whenever files are modified and saved.

```bash
pnpm test:watch
```

## Project Structure

```text
Merge-Tri-Collection/
├── src/
│ ├── merge.ts        # Core merge implementation
│ └── merge.test.ts   # Unit test cases
├── package.json      # Project dependencies and scripts
├── tsconfig.json     # TypeScript compiler configuration
├── pnpm-lock.yaml    # Dependency lock file
└── README.md         # Project documentation
```