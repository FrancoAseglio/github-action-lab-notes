# GH Action 1 - Events and Triggers

## Objective

Understand workflow triggers and how to control execution using: 
_events, branch filters and path filters_.

## Concepts

| Concept | Description |
|---|---|
| `push` | Triggered when commits are pushed |
| `pull_request` | Triggered by pull request activity |
| `workflow_dispatch` | Allows manual execution |
| Activity types | Select pull request activities |
| Branch filters | Restrict execution to selected branches |
| Path filters | Restrict execution to selected files or directories |

## Project structure

```text
.github/workflows/
└── gh-action-1-events.yml

gh-action-1-events/
└── README.md
```

## Experiments

### 1. Push event

Modify a file inside the Lab 1 directory and push to `main`:

```bash
echo "Push event experiment" >> gh-action-1-events/test.txt

git add gh-action-1-events/test.txt

git commit -m "test: explore push event"

git push origin main
```

Inspect the execution:

```bash
gh run list --workflow="gh-action-1-events.yml"
```

### 2. Manual execution

Trigger the workflow manually:

```bash
gh workflow run gh-action-1-events.yml --ref main

gh run watch
```

**Observe:** `GITHUB_EVENT_NAME` identifies the triggering event.

### 3. Pull request events

Create a feature branch and push a change:

```bash
git switch -c feature/pr-experiment

echo "Pull request experiment" >> gh-action-1-events/pr-test.txt

git add gh-action-1-events/pr-test.txt

git commit -m "test: explore pull request events"

git push -u origin feature/pr-experiment
```

Create a pull request:

```bash
gh pr create --base main --head feature/pr-experiment \
  --title "Test pull request events" \
  --body "Exploring GitHub Actions triggers."
```

Push another commit to trigger `synchronize`:

```bash
echo "Another commit" >> gh-action-1-events/pr-test.txt

git add gh-action-1-events/pr-test.txt

git commit -m "test: update pull request"

git push
```

**Observe:**
- `opened`: pull request created.
- `synchronize`: new commits pushed.
- `reopened`: closed pull request reopened.

### 4. Branch and path filters

The workflow combines:

- `branches`: only pushes to `main` trigger execution.
- `paths`: only changes inside `gh-action-1-events/` or its workflow file trigger execution.

Try modifying a file outside the Lab 1 directory and compare the results.

**Note:** branch and path filters must both match. Manual execution is not restricted by path filters.

## Important observations

- A workflow can subscribe to multiple events.
- Multiple workflows can react to the same event.
- `GITHUB_EVENT_NAME` identifies the triggering event.
- `GITHUB_REF` and `GITHUB_SHA` depend on the triggering event.

## Cleanup

```bash
gh pr close <PR_NUMBER> --delete-branch

git switch main

git branch -D feature/pr-experiment
```

Remove temporary test files when finished.

## References

- [GitHub Actions documentation](https://docs.github.com/en/actions)
- [Events that trigger workflows](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows)
- [Workflow syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax)
- [GitHub CLI](https://cli.github.com/manual/)
