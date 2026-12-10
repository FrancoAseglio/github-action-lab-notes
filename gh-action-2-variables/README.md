# GH Action 2 - Variables and Contexts

## Objective

Understand how to define, access and share data in GitHub Actions workflows.

## Topics

- Environment variables and their scopes.
- GitHub contexts.
- Repository variables and secrets.
- Passing outputs between steps.

## Experiments

### 1. Environment variables

Inspect the `APP_NAME`, `TARGET_ENV` and `LOG_LEVEL` variables.

- Identify where each variable is defined.
- Understand its scope.
- Move a variable to another scope and observe the result.

#### Variable scope hierarchy

```text
Workflow
│
├── env: APP_NAME
│
└── Job: inspect-context
    │
    ├── env: TARGET_ENV
    │
    └── Step: Display environment variables
        │
        └── env: LOG_LEVEL
```

| Scope | Availability |
|---|---|
| Workflow | All jobs and steps |
| Job | All steps within that job |
| Step | Only that step |

When the same variable is defined at multiple levels, the most specific value takes precedence:

**Step > Job > Workflow**

### 2. GitHub contexts

Inspect the `github` context values:

- `github.repository`
- `github.ref`
- `github.event_name`

Compare their values when running the workflow through different events.

The workflow passes these values to the shell through `env` rather than writing `${{ github.ref }}` directly inside `run`:

```yaml
env:
  REF: ${{ github.ref }}
run: echo "Branch/Ref: $REF"
```

`${{ }}` expressions are substituted into the script text before the shell runs it.
If a value comes from user-controlled input, such as a branch name or pull request title, it could inject shell commands.
An environment variable is always treated as data. Lab 12 covers this in detail.

### 3. Repository variables

Create a repository variable:

```bash
gh variable set DEPLOY_REGION --body "eu-west-1"
```

Run the workflow and inspect its value through `vars.DEPLOY_REGION`.

### 4. Repository secrets

Create a repository secret:

```bash
gh secret set DEMO_TOKEN
```

Provide a test value when prompted.

Run the workflow and verify that it detects the secret without printing its value.

### 5. Step outputs

Inspect how the `generate` step exposes an output through `$GITHUB_OUTPUT`.

Access it from the next step using:

```yaml
${{ steps.generate.outputs.message }}
```

The next step maps it to an environment variable (`MESSAGE`) before printing it, following the same rule as above.

## Useful commands

```bash
gh variable list
gh secret list
gh workflow run gh-action-2-variables.yml --ref main
gh run list --workflow=gh-action-2-variables.yml
```

## Expected result

Understand the difference between environment variables, contexts, repository variables, secrets and step outputs.
