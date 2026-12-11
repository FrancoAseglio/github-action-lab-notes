# GH Action 7 - Reusable Workflows

## Objective

Understand how GitHub Actions allows workflows to reuse jobs defined in other workflows.

## Topics

- Reusable workflows.
- `workflow_call` trigger.
- Calling workflows with `uses`.
- Passing inputs.
- Passing secrets.
- Returning outputs.
- Reusing workflows across callers.

## Experiments

### 1. Define a Reusable Workflow

Inspect `.github/workflows/gh-action-7-reusable-tests.yml`.

- Identify the `workflow_call` trigger.
- Inspect how inputs are declared.
- Notice that `node-version` is required and has type `string`.
- Identify the job that performs the tests.

A reusable workflow must declare `workflow_call` to be callable by another workflow.

### 2. Call a Reusable Workflow

Inspect `.github/workflows/gh-action-7-reusable-workflows.yml`.

- Identify the `uses` property at the job level.
- Notice that it references the reusable workflow using its repository-relative path.
- Identify how `with` passes the Node.js version.

The relationship between the two workflows:

```mermaid
flowchart LR
    A["Caller Workflow<br/>gh-action-7-reusable-workflows.yml"]
    B["Reusable Workflow<br/>gh-action-7-reusable-tests.yml"]
    C["Checkout repository"]
    D["Set up Node.js"]
    E["Install dependencies"]
    F["Run tests"]

    A -->|"uses + with: node-version"| B
    B --> C --> D --> E --> F
```

Run the caller:

```bash
gh workflow run gh-action-7-reusable-workflows.yml --ref main
gh run watch
```

Observe that the caller delegates its test job to the reusable workflow.

### 3. Pass Inputs

Modify the caller workflow:

```yaml
with:
  node-version: '24'
```

Run the workflow again.

- Inspect the `Set up Node.js` step.
- Verify that Node.js 24 is installed.
- Change the value back to `22` after the experiment.

The reusable workflow accesses the value through `${{ inputs.node-version }}`.

### 4. Pass Secrets

Extend the reusable workflow to accept a secret.

Under `workflow_call`, add:

```yaml
secrets:
  API_TOKEN:
    description: Example secret passed by the caller
    required: true
```

In the caller workflow, pass the secret:

```yaml
jobs:
  test:
    uses: ./.github/workflows/gh-action-7-reusable-tests.yml
    with:
      node-version: '22'
    secrets:
      API_TOKEN: ${{ secrets.API_TOKEN }}
```

Create a repository secret named `API_TOKEN` under:

**Settings → Secrets and variables → Actions → New repository secret**

In the reusable workflow, add a step to check that the secret is available:

```yaml
- name: Check secret availability
  env:
    API_TOKEN: ${{ secrets.API_TOKEN }}
  run: |
    if [ -z "$API_TOKEN" ]; then
      echo "Secret is missing"
      exit 1
    fi

    echo "Secret is available"
```

Run the caller and verify that the check succeeds.

Never print the secret value in workflow logs.

### 5. Return Outputs

Extend the reusable workflow to expose a result to its caller.

First, declare an output under `workflow_call`:

```yaml
outputs:
  test-result:
    description: Result returned by the reusable workflow
    value: ${{ jobs.test.outputs.test-result }}
```

Expose a job output:

```yaml
jobs:
  test:
    runs-on: ubuntu-latest
    outputs:
      test-result: ${{ steps.result.outputs.test-result }}
```

Add a step to set the output:

```yaml
- name: Set workflow output
  id: result
  run: echo "test-result=tests-completed" >> "$GITHUB_OUTPUT"
```

In the caller workflow, add another job:

```yaml
report:
  needs: test
  runs-on: ubuntu-latest
  steps:
    - name: Display reusable workflow output
      run: echo "Reusable workflow result: ${{ needs.test.outputs.test-result }}"
```

The output travels through three levels:

```mermaid
flowchart LR
    A["Step output<br/>steps.result.outputs.test-result"]
    B["Reusable job output<br/>jobs.test.outputs.test-result"]
    C["Reusable workflow output<br/>on.workflow_call.outputs.test-result"]
    D["Caller job output<br/>needs.test.outputs.test-result"]

    A --> B --> C --> D
```

Run the caller and inspect the `report` job.

### 6. Reuse Across Workflows

Create another caller at:

`.github/workflows/gh-action-7-reusable-second-caller.yml`

Use this workflow:

```yaml
name: GH Action 7 - Reusable Workflow (Second Caller)

on:
  workflow_dispatch:

permissions:
  contents: read

jobs:
  test:
    uses: ./.github/workflows/gh-action-7-reusable-tests.yml
    with:
      node-version: '24'
```

Run it manually:

```bash
gh workflow run gh-action-7-reusable-second-caller.yml --ref main
gh run watch
```

Compare the two caller workflows.

- Both use the same reusable workflow.
- Each caller can pass different inputs.
- The implementation of the test job remains in one place.

```mermaid
flowchart LR
    A["First Caller<br/>Node.js 22"]
    B["Second Caller<br/>Node.js 24"]
    C["Reusable Workflow<br/>gh-action-7-reusable-tests.yml"]

    A --> C
    B --> C
```

## Useful Commands

```bash
gh workflow list
gh workflow run gh-action-7-reusable-workflows.yml --ref main
gh workflow run gh-action-7-reusable-second-caller.yml --ref main
gh run list
gh run watch
```

## Expected Result

Understand how reusable workflows encapsulate job logic, accept inputs and secrets,    
expose outputs and allow multiple caller workflows to share the same implementation.
