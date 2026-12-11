# GH Action 6 - Matrix Builds

## Objective

Understand how GitHub Actions uses matrix strategies to run jobs with multiple configurations.

## Topics

- Matrix strategies.
- Matrix variables.
- Multiple runtime versions.
- Multiple operating systems.
- Including and excluding configurations.
- Fail-fast behavior.
- Parallel execution.

## How Matrix Builds Work

A matrix defines multiple values for one or more variables.    
GitHub Actions combines these values and generates a separate job for each combination.   

For example, two Node.js versions and two operating systems generate four jobs:

```mermaid
flowchart LR
    A["Matrix Strategy"] --> B["Node.js: 22, 24"]
    A --> C["OS: Ubuntu, Windows"]

    B --> D["Generate combinations"]
    C --> D

    D --> E["Node 22 + Ubuntu"]
    D --> F["Node 22 + Windows"]
    D --> G["Node 24 + Ubuntu"]
    D --> H["Node 24 + Windows"]

    E --> I["Run tests"]
    F --> I
    G --> I
    H --> I
```

Each generated job runs independently using its assigned configuration.

## Experiments

### 1. Basic Matrix

Inspect the configured Node.js versions.

- Identify the matrix variable.
- Observe how GitHub generates separate jobs.
- Compare the execution of Node.js 22 and 24.

### 2. Multiple Dimensions

Extend the matrix to include multiple operating systems.

- Combine operating systems and Node.js versions.
- Count the generated jobs.
- Observe the different configurations.

### 3. Include and Exclude

Modify the matrix in the workflow.

**Exclude a configuration**

Add `exclude` to `strategy`:

```yaml
matrix:
  node-version: [22, 24]
  os: [ubuntu-latest, windows-latest]
  exclude:
    - node-version: 22
      os: windows-latest
```

- Identify which combination is removed.
- Observe how the number of generated jobs changes (4 → 3).

**Include an additional configuration**

Replace the `exclude` block with:

```yaml
include:
  - node-version: 24
    os: macos-latest
```

- Observe how GitHub adds the extra configuration.
- Count the generated jobs (4 → 5).
- Check the operating system and Node.js version of the new job.

### 4. Fail-Fast

By default, GitHub Actions uses `fail-fast: true`.    
If a matrix job fails, GitHub cancels queued or in-progress matrix jobs where possible.

**Introduce a failure**

Temporarily modify the test file:

```javascript
test('intentional failure', () => {
  assert.equal(1, 2);
});
```

**Test fail-fast enabled**

Add to `strategy`:

```yaml
strategy:
  fail-fast: true
  matrix:
    node-version: [22, 24]
    os: [ubuntu-latest, windows-latest]
```

- Run the workflow.
- Observe what happens to the other matrix jobs after a failure.
- Check which jobs were completed, failed or cancelled.

**Test fail-fast disabled**

Change:

```yaml
fail-fast: false
```

- Run the workflow again.
- Observe whether the remaining jobs continue after a failure.
- Compare the results with the previous run.

Remove the intentional failure from the test file afterwards.

### 5. Parallel Execution

Matrix jobs can run concurrently, subject to GitHub Actions concurrency limits.

**Limit parallel jobs**

Add `max-parallel` to `strategy`:

```yaml
strategy:
  max-parallel: 1
  matrix:
    node-version: [22, 24]
    os: [ubuntu-latest, windows-latest]
```

- Run the workflow.
- Observe how the four jobs execute.
- Notice that only one matrix job runs at a time.

**Allow more parallel jobs**

Change:

```yaml
max-parallel: 4
```

- Run the workflow again.
- Observe how many jobs can run concurrently.
- Compare the execution behavior and duration.

Remove `max-parallel` afterwards and observe the default behavior.

## Useful Commands

```bash
gh workflow run gh-action-6-matrix-builds.yml --ref main
gh run list --workflow=gh-action-6-matrix-builds.yml
gh run watch
```

## Expected Result
Understand how matrix strategies generate multiple job configurations,    
execute them in parallel and control their behavior using include, exclude, fail-fast and max-parallel.
