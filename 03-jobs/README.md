# GH Action 3 - Jobs and Dependencies

## Objective

Understand how GitHub Actions executes multiple jobs, manages dependencies and shares data between jobs.

## Topics

- Multiple jobs and parallel execution.
- Job dependencies using `needs`.
- Job outputs.
- Dependency failure propagation.

## Experiments

### 1. Multiple jobs

Run the workflow and inspect how the three jobs execute.

- Identify independent jobs.
- Observe which jobs can run in parallel.
- Compare their execution times.

### 2. Job dependencies

Inspect the `needs` keyword.

- `build` depends on `prepare`.
- `report` depends on `prepare`.
- Both can execute in parallel after `prepare` succeeds.

### 3. Job outputs

Inspect how `prepare` exposes its output:

```yaml
outputs:
  message: ${{ steps.generate.outputs.message }}
```

Read it from dependent jobs:

```yaml
${{ needs.prepare.outputs.message }}
```

### 4. Failure propagation

Experiment with making `prepare` fail.

- Observe what happens to dependent jobs.
- Inspect their execution status.

## Useful commands

```bash
gh workflow run gh-action-3-jobs.yml --ref main
gh run list --workflow=gh-action-3-jobs.yml
gh run watch
```

## Expected result

Understand job execution, dependencies, parallelism and data sharing between jobs.
