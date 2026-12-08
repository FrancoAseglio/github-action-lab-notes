# GH Action 1 - Events and Triggers

## Objective

Understand how GitHub Actions workflows are triggered by repository activity 
and how to control their execution.

## Concepts

| Concept | Description |
|---|---|
| Event | Activity that triggers a workflow |
| `push` | Triggered when commits are pushed |
| `pull_request` | Triggered by pull request activity |
| `workflow_dispatch` | Allows manual execution |
| Activity types | Specify which pull request activities trigger a workflow |
| Branch filters | Restrict execution to selected branches |
| Path filters | Restrict execution to changes in selected files |

## Project structure

```text
.github/workflows/
└── gh-action-1-events.yml

gh-action-1/
└── README.md
```

## Experiments

### 1. Push event

Configure the workflow to trigger only when commits are pushed to `main`.

```yaml
on:
  push:
    branches:
      - main
```

Make a change and push it:

```bash
echo "Push event experiment" >> test.txt
git add test.txt
git commit -m "test: explore push event"
git push origin main
```

Inspect the execution:

```bash
gh run list --workflow="gh-action-1-events.yml"
```

**Observe:** the triggering event, branch, and execution result.

### 2. Manual execution

Configure the workflow to support manual execution:

```yaml
on:
  workflow_dispatch:
```

Trigger it from the terminal:

```bash
gh workflow run gh-action-1-events.yml --ref main
gh run watch
```

Inspect the execution logs:

```bash
gh run list --workflow="gh-action-1-events.yml"
gh run view <run-id> --log
```

**Observe:** how `GITHUB_EVENT_NAME` identifies the manual trigger.

### 3. Pull request events

Configure the workflow to react to selected pull request activities:

```yaml
on:
  pull_request:
    types:
      - opened
      - synchronize
      - reopened
```

Create a feature branch:

```bash
git switch -c feature/pr-experiment

echo "Pull request experiment" >> pr-test.txt
git add pr-test.txt
git commit -m "test: explore pull request events"
git push -u origin feature/pr-experiment
```

Create a pull request:

```bash
gh pr create --base main --head feature/pr-experiment \
  --title "Test pull request events" \
  --body "Exploring GitHub Actions triggers."
```

Push another commit to the same branch:

```bash
echo "Another commit" >> pr-test.txt
git add pr-test.txt
git commit -m "test: update pull request"
git push
```

**Observe:**

- `opened`: a pull request is created.
- `synchronize`: new commits are pushed to its source branch.
- `reopened`: a closed pull request is reopened.

Inspect the workflow executions:

```bash
gh run list --workflow="gh-action-1-events.yml"
```

### 4. Optional: Filters

Experiment with path filters to trigger workflows only when specific files change.

```yaml
on:
  push:
    branches:
      - main
    paths:
      - 'gh-action-1/**'
```

Make changes both inside and outside the selected directory and compare the results.

**Note:** branch and path filters are evaluated together. Both conditions must match for the workflow to run.

## Important observations

- A workflow can subscribe to multiple events.
- Activity types determine which pull request actions trigger execution.
- `GITHUB_EVENT_NAME` identifies the triggering event.
- `GITHUB_REF` and `GITHUB_SHA` depend on the triggering event.
- For `pull_request`, `GITHUB_REF` generally points to a generated merge reference.

## Cleanup

```bash
gh pr close
git switch main
git push origin --delete feature/pr-experiment
git branch -d feature/pr-experiment
```

Remove temporary test files when finished.

## References

- [GitHub Actions documentation](https://docs.github.com/en/actions)
- [Events that trigger workflows](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows)
- [Workflow syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax)
- [GitHub CLI](https://cli.github.com/manual/)
