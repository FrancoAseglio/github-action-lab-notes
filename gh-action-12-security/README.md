# GH Action 12 - Security

## Objective

Understand how to secure GitHub Actions workflows by controlling token permissions, handling secrets and using secure authentication mechanisms.

## Topics

- `GITHUB_TOKEN` and workflow permissions.
- Principle of least privilege.
- Repository secrets.
- Untrusted input and pull request security.
- OpenID Connect (OIDC).
- Short-lived credentials.

## GITHUB_TOKEN

GitHub automatically creates a `GITHUB_TOKEN` for each workflow run.

This temporary token allows workflows to interact with the repository and GitHub APIs without requiring a personal access token.

Its permissions can be controlled at the workflow or job level using the `permissions` keyword.

### Principle of Least Privilege

A workflow should receive only the permissions it needs to perform its tasks.

The workflow starts by disabling all token permissions:

```yaml
permissions: {}
```

Individual jobs can then request the permissions they need:

```yaml
jobs:
  token-permissions:
    permissions:
      contents: read
```

Workflow-level permissions establish the default permission set for jobs.

A job can define its own permissions to request a more specific set of access rights.

When a job declares its own permissions, unspecified permissions are set to `none`.

This follows the principle of least privilege: grant the minimum access necessary for each job.

### Understanding contents Permissions

The `contents` permission controls access to repository contents.

- `read`: allows retrieving repository contents.
- `write`: also allows modifying repository contents.

In this lab, `contents: read` is sufficient because the job retrieves the repository README through the GitHub API.

### Using GITHUB_TOKEN with GitHub CLI

The workflow exposes the token to GitHub CLI through the `GH_TOKEN` environment variable:

```yaml
- name: Read repository README
  env:
    GH_TOKEN: ${{ github.token }}
  run: |
    gh api "repos/$GITHUB_REPOSITORY/contents/README.md" \
      --jq '.name'
```

`GITHUB_TOKEN` and `GH_TOKEN` are not two different credentials:

- `GITHUB_TOKEN` is the temporary token provided by GitHub Actions.
- `GH_TOKEN` is the environment variable through which GitHub CLI receives that token.

GitHub CLI automatically uses `GH_TOKEN` to authenticate API requests.

Passing the token through an environment variable avoids placing its value directly into the command.

## Repository Secrets

Repository secrets allow sensitive values to be stored securely in GitHub and used by workflows.

Examples include:

- API keys.
- Deployment credentials.
- Access tokens.
- External service credentials.

Secrets are configured in the repository under:

**Settings → Secrets and variables → Actions**

A workflow accesses a secret through the `secrets` context:

```yaml
env:
  LAB_DEMO_SECRET: ${{ secrets.LAB_DEMO_SECRET }}
```

The secret is passed to the step as an environment variable.

This allows commands in that step to use the value without hardcoding it into the workflow.

### Handling Secrets Safely

Secrets should never be printed in workflow logs.

GitHub attempts to mask secret values in logs, but masking should not be treated as a security mechanism.

Instead, check whether a secret is available without displaying its value:

```yaml
- name: Check repository secret
  env:
    LAB_DEMO_SECRET: ${{ secrets.LAB_DEMO_SECRET }}
  run: |
    if [[ -n "$LAB_DEMO_SECRET" ]]; then
      echo "Repository secret is available."
    else
      echo "::error::Repository secret is missing."
      exit 1
    fi
```

Workflows triggered by pull requests from forks do not receive repository secrets by default.

This prevents untrusted pull request code from accessing sensitive repository credentials.

## Experiments

### 1. Verify Read Access

Inspect `.github/workflows/gh-action-12-security.yml`.

- Find the workflow-level `permissions: {}` declaration.
- Find the job-level `contents: read` permission.
- Run the workflow.
- Verify that the GitHub API request succeeds and prints `README.md`.

### 2. Verify Restricted Permissions

The `token-permissions` job also attempts to create an issue using the GitHub API.

The request requires the `issues: write` permission, which the job does not have.

Run the workflow and inspect the logs.

Expected result:

- `Resource not accessible by integration (HTTP 403)`.
- The workflow handles this expected rejection.
- The job completes successfully.
- No issue is created.

The step captures the API error instead of allowing the command failure to terminate the script.    
It checks for HTTP 403 and treats that response as the expected result. Any other response causes the step to fail.

This demonstrates that a job cannot perform an operation for which its token lacks permission.

### 3. Compare Workflow and Job Permissions

Move `contents: read` from the job-level `permissions` block to the workflow-level `permissions` block.

Remove the job-level `permissions` block entirely, then run the workflow again.

Observe that the job inherits the workflow-level permissions.

This demonstrates the difference between workflow defaults and job-specific permissions.

Remember: when a job declares its own permissions, unspecified permissions are set to `none`.

### 4. Use a Repository Secret

Create a repository secret named `LAB_DEMO_SECRET`.

- Open repository Settings.
- Navigate to Secrets and variables → Actions.
- Add the secret with a harmless dummy value.
- Inspect the `repository-secrets` job in the workflow.
- Run the workflow.

Expected result:

- The job receives the repository secret.
- The step checks whether the secret is available.
- The logs display `Repository secret is available.`
- The actual secret value is never printed.

### 5. Observe Secret Availability

The workflow skips the secrets job for pull requests originating from forks.

Understand why GitHub restricts access to repository secrets in these workflows.

Do not attempt to expose secrets to untrusted pull request code.

## Run the Workflow

The workflow runs on pushes to `main` and pull requests that change this lab or its workflow. It can also be started manually:

```bash
gh workflow run gh-action-12-security.yml --ref main
gh run list
gh run watch
gh run view --log
```

## Expected Result

Understand how GitHub creates `GITHUB_TOKEN`, how workflow and job permissions control its access,    
how repository secrets are passed safely to workflow steps,    
and why granting only the permissions and credentials a job needs is an important security practice.

Further experiments in this lab will cover untrusted input and OIDC.
