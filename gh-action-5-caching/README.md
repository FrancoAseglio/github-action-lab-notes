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

GitHub Actions uses remote cache storage to reuse files between workflow runs.

### Runner Workspace

- Each job runs on a temporary runner.
- Dependencies are installed into the runner workspace.
- The `node_modules/` directory is not automatically shared between jobs or runs.
- GitHub-hosted runners are discarded after execution.

### Cache Storage

- `actions/cache` restores files from GitHub's remote cache storage.
- The workflow caches npm's local download directory (`~/.npm`).
- On a cache miss, the action saves the cache after a successful job.
- Future runs can restore the cached files.

### Cache lifecycle

```text
GitHub runner
     |
     | Restore cache
     v
GitHub cache storage
     |
     v
npm install (npm ci)
     |
     | Cache miss: save after job
     v
GitHub cache storage
     |
     v
Future workflow runs
```

**Important:** The cache is not stored on your local computer.
It is stored by GitHub and restored into temporary runners when needed.

## Experiments

### 1. First execution

Run the workflow for the first time.

- Inspect the cache restoration step.
- Identify the cache miss.
- Observe the dependency installation.
- Check the cache creation at the end of the job.

### 2. Cache hit

Run the workflow again without changing dependencies.

- Observe the cache hit.
- Compare the execution logs.
- Understand how the existing cache is restored.

### 3. Cache keys

Inspect the cache key:

```yaml
key: npm-${{ runner.os }}-${{ hashFiles('gh-action-5-caching/package-lock.json') }}
```

Identify how the operating system and lockfile hash contribute to the key.

### 4. Cache invalidation

Modify the project dependencies and update `package-lock.json`.

Run the workflow again.

- Observe the new cache key.
- Identify the cache miss.
- Understand why a new cache is created.

## Useful commands

```bash
gh workflow run gh-action-5-caching.yml --ref main
gh run list --workflow=gh-action-5-caching.yml
gh run watch
```

## Expected result

Understand how GitHub Actions restores and saves caches, how cache keys work and how dependency changes invalidate existing caches.