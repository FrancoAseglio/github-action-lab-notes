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
- The workflow can restore a matching cache at the beginning of a run.
- When no matching cache exists, a new cache can be saved after a successful job.
- Cached data remains available until GitHub's cache eviction policies remove it.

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
2. **Use:** If a cache is found, its contents are restored into the runner. Otherwise, npm uses its available local data and downloads any missing package data.
3. **Save:** If no exact cache match exists, `actions/cache` saves the configured files after a successful job.

```mermaid
flowchart TD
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

### Cache Miss

A cache miss occurs when GitHub cannot find a cache matching the requested key.

- No matching cached files are restored.
- npm uses any available local data and downloads missing package data.
- The job installs dependencies using `npm ci`.
- After a successful job, the cache is saved for future runs.

This is normally what happens during the first execution.

### Cache Hit

A cache hit occurs when GitHub finds an existing cache matching the requested key.

- Cached files are restored into the new runner.
- `npm ci` still runs and installs the dependencies.
- npm can reuse previously downloaded package data.
- The existing cache does not need to be saved again.

This is normally what happens during subsequent executions with unchanged dependencies.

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

The lockfile hash is particularly important because it allows GitHub Actions to distinguish between different dependency configurations.

### Cache Invalidation

When `package-lock.json` changes, its hash changes. Consequently, the generated cache key is different.

For example:

```text
Before:
npm-Linux-HASH_A

After:
npm-Linux-HASH_B
```

Since the new key does not match the previous cache, GitHub reports a cache miss.   
The workflow then downloads any missing package data and saves a new cache under the new key.   
The previous cache is not immediately overwritten or deleted.     
It may remain available until GitHub's cache eviction policies remove it.

## Experiments

### 1. First Execution

Run the workflow for the first time, without an existing cache.

- Inspect the cache restoration step.
- Identify the cache miss.
- Observe `npm ci` installing dependencies.
- Find the cache save step at the end of the job.

**Expected result:** A cache miss followed by a successful cache save.

### 2. Cache Hit

Run the workflow again without changing dependencies.

- Inspect the cache restoration step.
- Identify the cache hit.
- Observe that `npm ci` still runs.
- Compare the execution logs with the first run.

**Expected result:** The existing cache is restored and reused.

### 3. Cache Keys

Inspect the configured cache key:

```yaml
key: npm-${{ runner.os }}-${{ hashFiles('gh-action-5-caching/package-lock.json') }}
```

Identify how the operating system and lockfile hash contribute to the key.

**Expected result:** Understand why unchanged dependencies produce the same cache key.

### 4. Cache Invalidation

Modify the project dependencies and update `package-lock.json`.

For example:

```bash
cd gh-action-5-caching
npm install lodash
```

Commit and push the changes, then run the workflow again.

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

Understand the complete GitHub Actions caching lifecycle:

- Why GitHub-hosted runners need dependency caching.
- How remote cache storage works.
- The difference between cache hits and misses.
- How cache keys identify reusable content.
- How dependency changes produce new cache keys.
- Why `npm ci` still runs even when a cache is restored.
