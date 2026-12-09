# GH Action 8 - Custom Actions

## Objective

Understand how to create custom GitHub Actions and reuse them across workflows.

## Topics

- GitHub Actions.
- Actions vs workflows.
- Reusable workflows.
- Custom actions.
- Composite actions.
- Action metadata (`action.yml`).
- Inputs and outputs.
- Local action references.

## What Are Custom Actions?

GitHub provides existing actions through the GitHub Marketplace and other repositories. For example:

- `actions/checkout`: checks out the repository.
- `actions/setup-node`: configures Node.js.
- `actions/cache`: caches dependencies.

Instead of repeating several steps in every workflow, you can create your own action and package them into a reusable unit.

Custom actions can be implemented in three ways:

- **Composite actions:** combine multiple workflow steps into one action.
- **JavaScript actions:** execute custom JavaScript or TypeScript code.
- **Docker container actions:** execute code inside a Docker container.

This lab focuses on composite actions because they provide a straightforward way to understand action metadata, inputs, outputs and reuse.

## Workflows vs Actions

A **workflow** defines an automated process triggered by repository events or manual execution.
It contains jobs, and each job runs on a runner and consists of steps.

An **action** is a reusable unit of work executed as a step within a job.
Actions encapsulate functionality that can be reused across different workflows.

### When to Use Reusable Workflows vs Custom Actions

Both reusable workflows and custom actions reduce duplication, but they operate at different levels.

| | Reusable Workflow (Lab 7) | Custom Action (Lab 8) |
|---|---|---|
| Reuses | Jobs and pipeline logic | Steps and operations |
| Called at | Job level | Step level |
| Defines runners | Yes | No |
| Main purpose | Reuse automation structure | Reuse functionality |

**Reusable workflows**

Use them when multiple workflows need the same jobs or complete automation processes.

Advantages:
- Reuse entire jobs and multi-job pipelines.
- Centralize CI/CD logic.
- Keep caller workflows simpler.

Limitations:
- Less granular than actions.
- The called workflow defines its own job structure.

**Custom actions**

Use them when multiple workflows need the same operation or sequence of steps.

Advantages:
- Reuse smaller units of functionality.
- Encapsulate repetitive steps.
- Allow workflows to retain control over their job structure.

Limitations:
- Do not define jobs or runners.
- Execute within the caller's job environment.

**Combining both**

Reusable workflows can call custom actions within their jobs.
This allows pipeline orchestration and reusable functionality to be managed independently.

For example, a reusable workflow can define a testing job that invokes a custom action responsible for setting up Node.js and running tests.

### Caller Responsibilities and Dependencies

Reusable workflows and custom actions both receive information from their callers, but their dependencies differ.

**Reusable workflows**

The caller provides:
- Inputs and required secrets.
- Permissions granted to the workflow.
- The invocation and any dependencies between caller jobs.

The reusable workflow defines:
- Its own jobs and runners.
- Its execution steps.
- Its internal job dependencies.

**Custom actions**

The caller provides:
- The job and runner in which the action executes.
- Required inputs and secrets.
- Any prerequisites needed by the action, such as a checked-out repository or installed tools.

The action defines:
- Its internal operations.
- Its inputs and outputs.
- The functionality it encapsulates.

For example, the custom action in this lab assumes that the repository has already been checked out.
It does not perform the checkout itself.

**Key distinction:** A reusable workflow manages job execution, while a custom action operates within a job managed by its caller.

## Experiments

### 1. Define a Composite Action

Inspect `.github/actions/run-node-tests/action.yml`.

- Identify the action metadata.
- Inspect `runs.using: composite`.
- Identify the declared input.
- Inspect how existing actions and shell commands are combined into one action.

A composite action packages multiple steps into a reusable unit.

### 2. Call a Local Action

Inspect `.github/workflows/gh-action-8-custom-actions.yml`.

- Identify the checkout step.
- Identify the local action reference.
- Notice that `uses` is defined at the step level.
- Observe how the input is passed using `with`.

The workflow calls the action using its repository-relative path:

```yaml
uses: ./.github/actions/run-node-tests
```

The checkout step must execute before the custom action because the action runs `npm ci` and `npm test` against files in the repository.

The custom action does not automatically check out the source code.

### 3. Pass Inputs

Modify the caller workflow:

```yaml
with:
  node-version: '24'
```

Run the workflow again.

- Inspect the Node.js setup step.
- Verify that Node.js 24 is installed.
- Change the value back to `22` after the experiment.

The action accesses the input through `${{ inputs.node-version }}`.

### 4. Add a Step to the Composite Action

Extend `action.yml` with another step:

```yaml
- name: Display Node.js version
  shell: bash
  run: node --version
```

Run the workflow.

- Observe that the additional step executes as part of the composite action.
- Notice that the caller workflow does not need to change.

### 5. Return Outputs

Extend the composite action to expose an output.

Declare the output under the action's metadata:

```yaml
outputs:
  node-version:
    description: Node.js version used by the action
    value: ${{ steps.version.outputs.node-version }}
```

Add a step to set it:

```yaml
- name: Get Node.js version
  id: version
  shell: bash
  run: echo "node-version=$(node --version)" >> "$GITHUB_OUTPUT"
```

In the caller workflow, add another step after the action:

```yaml
- name: Display action output
  run: echo "Node.js version: ${{ steps.test.outputs.node-version }}"
```

Give the action step the ID `test`:

```yaml
- name: Run Node.js tests
  id: test
  uses: ./.github/actions/run-node-tests
  with:
    node-version: '22'
```

Run the workflow and inspect the output.

### 6. Reuse the Custom Action

Create another workflow that calls the same local action.

- Use a different workflow trigger.
- Pass a different Node.js version.
- Keep the action implementation unchanged.
- Compare the two workflow executions.

## Useful Commands

```bash
gh workflow list
gh workflow run gh-action-8-custom-actions.yml --ref main
gh run list
gh run watch
```

## Expected Result

Understand how workflows define automation pipelines, reusable workflows share jobs, and custom actions encapsulate reusable operations.

Learn how composite actions package multiple steps, accept inputs, expose outputs and reduce duplication, while relying on the caller's job environment and prerequisites.