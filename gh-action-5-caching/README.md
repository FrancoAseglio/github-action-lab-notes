# GH Action 5 - Caching

## Objective

Understand how GitHub Actions caches dependencies to reduce installation time across workflow runs.

## Topics

- Dependency caching.
- Cache paths and keys.
- Cache hits and misses.
- Cache invalidation.
- Cache restoration and storage.

## Storage System

GitHub Actions uses temporary runner workspaces and remote cache storage to reuse files across workflow runs.

### Runner Workspace

- Each job runs in its own runner environment.
- Dependencies are installed into the project directory, typically `node_modules/`.
- Files in one job's workspace are not automatically available to other jobs or workflow runs.
- GitHub-hosted runners are discarded after execution.

### Cache Storage

- `actions/cache` restores and saves files using GitHub's remote cache storage.
- Each cache is identified by a key.
- Cached data can be reused across workflow runs.
- Cache entries remain available until GitHub's cache eviction policies remove them.

In this lab, the workflow caches npm's local download directory (`~/.npm`), rather than `node_modules/`.

This distinction is important:

- `~/.npm` stores downloaded package data that npm can reuse.
- `node_modules/` contains the installed dependencies required by the project.
- `npm ci` still installs dependencies on every run, but can reuse cached package data and avoid downloading everything again.

**Important:** The cache is stored by GitHub, not on your local computer or permanently on the runner.    
It allows reusable data to survive between temporary runners.

## Cache Lifecycle

The cache lifecycle consists of three main operations:

1. **Restore:** At the beginning of a job, GitHub Actions looks for a cache matching the configured key.
2. **Use:** If a cache is found, its contents are restored into the runner. Otherwise, npm downloads the missing package data.
3. **Save:** If no exact cache match exists, `actions/cache` saves the configured files after a successful job.

```mermaid
flowchart LR
    A["Workflow run starts"] --> B["New GitHub runner"]
    B --> C["Restore npm cache"]
    C --> D{"Matching cache found?"}

    D -->|Yes: Cache hit| E["Restore ~/.npm"]
    D -->|No: Cache miss| F["No cache restored"]

    E --> G["Run npm ci"]
    F --> G

    G --> H["Dependencies installed in node_modules"]
    H --> I{"Was there an exact cache hit?"}

    I -->|Yes| J["Existing cache reused"]
    I -->|No| K["Save ~/.npm to GitHub cache"]

    J --> L["Job completes"]
    K --> L

    L --> M["Runner discarded"]
    M --> N["Cache remains in GitHub storage"]
    N -.->|Next workflow run| A
```

**Important:** A cache hit does not skip `npm ci`.   
It only allows npm to reuse previously downloaded package data.

## Cache Keys

A cache key uniquely identifies the cached content.

This lab uses:

```yaml
key: npm-${{ runner.os }}-${{ hashFiles('gh-action-5-caching/package-lock.json') }}
```

The key contains three parts:

| Component | Purpose |
|---|---|
| `npm` | Identifies the cache as an npm cache. |
| `runner.os` | Separates caches by operating system. |
| `hashFiles(...)` | Generates a hash based on the lockfile contents. |

### Cache Invalidation

When `package-lock.json` changes, its hash changes. Consequently, the generated cache key is different.

For example:

```text
Before:
npm-Linux-HASH_A

After:
npm-Linux-HASH_B
```

The new key causes a cache miss.    
The workflow then downloads missing package data and saves a new cache under the new key.

The previous cache is not immediately overwritten or deleted.    
It may remain available until GitHub's cache eviction policies remove it.

## Experiments

### 1. First Execution (Cache Miss)

Run the workflow for the first time, without an existing cache.

```bash
gh workflow run gh-action-5-caching.yml --ref main
gh run watch
```

- Inspect the cache restoration step.
- Identify the cache miss.
- Observe `npm ci` installing dependencies.
- Inspect the post-job logs to identify the cache save.

**Expected result:** A cache miss followed by a successful cache save.

### 2. Subsequent Execution (Cache Hit)

Run the workflow again without changing dependencies.

```bash
gh workflow run gh-action-5-caching.yml --ref main
gh run watch
```

- Inspect the cache restoration step.
- Identify the cache hit.
- Observe that `npm ci` still runs.
- Compare the execution logs with the first run.

**Expected result:** The existing cache is restored and reused.

### 3. Inspect Cache Keys

Inspect the configured cache key:

```yaml
key: npm-${{ runner.os }}-${{ hashFiles('gh-action-5-caching/package-lock.json') }}
```

- Identify how the operating system contributes to the key.
- Identify how the lockfile hash is generated.
- Compare the cache keys from the first and subsequent executions.

**Expected result:** Understand why unchanged dependencies produce the same cache key.

### 4. Cache Invalidation

Modify the project dependencies and update `package-lock.json`.

For example:

```bash
cd gh-action-5-caching
npm install lodash
cd ..
```

Commit and push the changes, then run the workflow again:

```bash
git add gh-action-5-caching/package.json gh-action-5-caching/package-lock.json
git commit -m "lab 5: update dependencies"
git push
```

```bash
gh run list --workflow=gh-action-5-caching.yml
gh run watch
```

- Observe the new cache key.
- Identify the cache miss.
- Observe the dependency installation.
- Check that a new cache is saved.

**Expected result:** A changed lockfile produces a new cache key and a new cache.

## Useful Commands

```bash
gh workflow run gh-action-5-caching.yml --ref main
gh run list --workflow=gh-action-5-caching.yml
gh run watch
```

## Expected Result

Understand:

- Why GitHub-hosted runners need dependency caching.
- How remote cache storage works.
- The difference between cache hits and misses.
- How cache keys identify reusable content.
- How dependency changes produce new cache keys.
- Why `npm ci` still runs even when a cache is restored.
