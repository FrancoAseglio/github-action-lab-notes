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

In this lab, `contents: read` is sufficient because the job only retrieves the repository README through the GitHub API.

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

## Experiments

### 1. Grant Read Access

Inspect `.github/workflows/gh-action-12-security.yml`.

- Find the workflow-level `permissions: {}` declaration.
- Find the job-level `contents: read` permission.
- Run the workflow and verify that the GitHub API request succeeds.

### 2. Remove Read Access

Change the job permission:

```yaml
permissions:
  contents: none
```

Run the workflow again.

Observe that the GitHub API request fails because the job no longer has permission to read repository contents.

Restore `contents: read` afterwards.

### 3. Compare Workflow and Job Permissions

Experiment with moving `contents: read` from the job level to the workflow level.

Observe how permissions are applied and why job-level permissions allow different jobs to have different access.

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
and why granting only the permissions a job needs is an important security practice.

Further experiments in this lab will cover secrets, untrusted input and OIDC.
