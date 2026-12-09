# GH Action 9 - Conditional Execution

## Objective

Understand how GitHub Actions controls job and step execution using conditional expressions.

## Topics

- Conditional execution.
- The `if` keyword.
- Job-level vs step-level conditions.
- GitHub context (`github`).
- Job dependencies (`needs`).
- Job results.
- Status check functions (`always()`).

## Conditional Execution

GitHub Actions allows jobs and steps to execute only when specific conditions are met.

Conditions are defined using `if` and can evaluate information such as:

- The event that triggered the workflow.
- The current branch or Git reference.
- The result of previous jobs.
- The status of previous steps.

### Job-Level vs Step-Level Conditions

Conditions can be applied at two different levels.

**Step-level condition**

```yaml
- name: Run only for pushes to main
  if: github.event_name == 'push' && github.ref == 'refs/heads/main'
  run: echo "This step runs for pushes to main."
```

Only the individual step is skipped when the condition is false. Other steps in the job can still execute.

**Job-level condition**

```yaml
manual-only:
  if: github.event_name == 'workflow_dispatch'
  runs-on: ubuntu-latest
```

The entire job is skipped when the condition is false.

### GitHub Context

GitHub provides built-in contexts containing information about the workflow execution.

This lab uses:

| Expression | Description |
|---|---|
| `github.event_name` | Event that triggered the workflow. |
| `github.ref` | Git reference associated with the event. |
| `needs.prepare.result` | Result of the `prepare` job. |

Conditions can combine expressions using logical operators:

- `&&`: both conditions must be true.
- `||`: at least one condition must be true.
- `!`: negates a condition.

### Job Dependencies and Results

The `needs` keyword establishes dependencies between jobs.

```yaml
summary:
  needs: prepare
```

By default, a dependent job runs only if its required jobs succeed.

GitHub provides status check functions to control this behaviour:

| Function | Behaviour |
|---|---|
| `success()` | Previous steps or dependent jobs succeeded. |
| `failure()` | A previous step or dependent job failed. |
| `always()` | Runs regardless of the previous result, including failure or cancellation. |
| `cancelled()` | The workflow run was cancelled. |

The result of a dependent job can be accessed through the `needs` context:

```yaml
${{ needs.prepare.result }}
```

Possible results include `success`, `failure`, `cancelled` and `skipped`.

## Experiments

### 1. Observe Event Information

Inspect `.github/workflows/gh-action-9-conditional-execution.yml`.

Run the workflow using different triggers:

- Push a change to the lab directory.
- Open or update a pull request.
- Start the workflow manually.

Observe the value of `GITHUB_EVENT_NAME`.

### 2. Compare Step-Level Conditions

Inspect the `prepare` job.

- Identify the step-level `if` condition.
- Observe how `github.event_name` and `github.ref` are combined.
- Compare the step's execution across different events.

The job always runs, but the conditional step only runs for pushes to `main`.

### 3. Test Job-Level Conditions

Inspect the `manual-only` job.

- Identify its job-level `if` condition.
- Trigger the workflow with a push or pull request.
- Trigger it manually using `workflow_dispatch`.

Observe when the entire job is skipped or executed.

### 4. Inspect Job Dependencies

Inspect the `summary` job.

- Identify the `needs: prepare` dependency.
- Remove `if: always()` temporarily.
- Compare its behaviour with and without the status check function.

Restore `if: always()` after the experiment.

### 5. Inspect Job Results

Inspect the final step in `summary`.

- Identify how `needs.prepare.result` is accessed.
- Observe the result after successful execution.
- Modify the `prepare` job temporarily to force a failure.
- Observe how `summary` reports the result.

Restore the original workflow after the experiment.

## Useful Commands

```bash
gh workflow list
gh workflow run gh-action-9-conditional-execution.yml --ref main
gh run list
gh run watch
```

## Expected Result

Understand how conditional expressions control job and step execution.

Learn how to use GitHub contexts, logical operators, job dependencies and status check functions to build workflows that respond differently depending on events and execution results.