# GH Action 13 - Continuous Deployment

## Objective

Understand how to build a Continuous Deployment (CD) pipeline that automatically deploys an application to different environments after successful validation.

Explore GitHub Environments, environment-specific variables, deployment protection rules and manual approval before production deployment.

## Topics

- Continuous Deployment.
- GitHub Environments.
- Deployment protection rules.
- Required reviewers and manual approvals.
- Job dependencies with `needs`.
- Workflow artifacts and artifact promotion.
- Composite actions.
- Deployment concurrency and job timeouts.
- Deployment workflow execution.

## What Is Continuous Deployment?

Continuous Deployment (CD) is the practice of automatically deploying validated code to an environment after the required checks have succeeded.

While Continuous Integration (CI) focuses on building and testing code, CD extends the pipeline to include deployment.

A typical deployment pipeline performs these operations:

1. Build the application.
2. Run automated tests.
3. Deploy the application to staging.
4. Obtain approval for production deployment.
5. Deploy the application to production.

In this lab, deployments are simulated using GitHub Actions jobs. No external hosting provider or cloud infrastructure is required.

## GitHub Environments

GitHub Environments allow workflows to associate jobs with specific deployment environments.

Examples include:

- `development`
- `staging`
- `production`

An environment can define:

- Environment-specific variables.
- Environment-specific secrets.
- Deployment protection rules.
- Required reviewers.
- Deployment branch restrictions.

A job references an environment using the `environment` property:

```yaml
deploy-staging:
  runs-on: ubuntu-latest
  environment: staging
```

When a job references an environment, GitHub makes its configuration available to that job.

### Environment-specific Variables

Variables can be defined separately for each environment.

For example:

| Environment | Variable | Value |
|---|---|---|
| staging | `DEPLOY_TARGET` | `staging` |
| production | `DEPLOY_TARGET` | `production` |

The workflow accesses environment variables through the `vars` context:

```yaml
env:
  DEPLOY_TARGET: ${{ vars.DEPLOY_TARGET }}
```

The same variable name can have different values depending on the environment associated with the job.

### Deployment Protection Rules

GitHub Environments can enforce conditions before a deployment job starts.

For example, production can require approval from designated reviewers.

When a job references an environment with required reviewers, GitHub pauses the job until approval is granted.

This allows staging deployments to happen automatically while keeping production deployments under manual control.

## Workflow Artifacts and Deployment

The pipeline builds the application once and uploads the result as a workflow artifact.

The artifact is then downloaded by both deployment jobs.

This demonstrates an important CI/CD principle:

**Build once, deploy the same artifact to multiple environments.**

The staging and production jobs do not independently rebuild the application.

GitHub Actions artifacts allow files to be shared between jobs within the same workflow run.

The artifact in this lab is retained for one day.

## Composite Actions

The lab also introduces a local composite action:

`.github/actions/verify-deployment-target/action.yml`

Composite actions package multiple workflow steps into a reusable action.

The action created in this lab:

- Accepts a deployment target as an input.
- Checks that the target is not empty.
- Fails if the target is missing.
- Prints the configured target when validation succeeds.

Both staging and production use the same action:

```yaml
- name: Verify deployment target
  uses: ./.github/actions/verify-deployment-target
  with:
    target: ${{ vars.DEPLOY_TARGET }}
```

The caller passes the environment-specific variable as an input.

This avoids duplicating the validation logic in multiple jobs.

A local composite action must be available in the runner's workspace.
Therefore, the deployment jobs check out the repository before referencing the action.

## Project Structure

```text
.
├── .github/
│   ├── actions/
│   │   └── verify-deployment-target/
│   │       └── action.yml
│   └── workflows/
│       └── gh-action-13-deployment.yml
│
└── gh-action-13-deployment/
    └── README.md
```

## CD Workflow

The workflow is located at:

`.github/workflows/gh-action-13-deployment.yml`

It runs on:

- Pushes to `main` affecting this lab, its composite action or its workflow.
- Pull requests affecting these files.
- Manual execution through `workflow_dispatch`.

Deployment jobs are restricted to `main`:

```yaml
if: github.ref == 'refs/heads/main'
```

This allows pull requests to execute validation without triggering deployments.

### Pipeline

```mermaid
%%{init: {"flowchart": {"nodeSpacing": 35, "rankSpacing": 80}}}%%
flowchart LR

    subgraph VALIDATION["VALIDATE"]
        direction TB
        V1["Checkout repository"] --> V2["Build application"]
        V2 --> V3["Run tests"]
        V3 --> V4["Upload build artifact"]
    end

    subgraph STAGING["STAGING ENVIRONMENT"]
        direction TB
        S1["Job: deploy-staging<br/>Environment: staging"]
        S2["Checkout repository"]
        S3["Download build artifact"]
        S4["DEPLOY_TARGET: staging"]
        S5["Verify deployment target"]
        S6["Deploy to staging"]

        S1 --> S2 --> S3 --> S4 --> S5 --> S6
    end

    subgraph PRODUCTION["PRODUCTION ENVIRONMENT"]
        direction TB
        P1["Job: deploy-production<br/>Environment: production"]
        P2["Required reviewer approval"]
        P3["Checkout repository"]
        P4["Download same build artifact"]
        P5["DEPLOY_TARGET: production"]
        P6["Verify deployment target"]
        P7["Deploy to production"]

        P1 --> P2 --> P3 --> P4 --> P5 --> P6 --> P7
    end

    VALIDATION -->|needs: validate| STAGING
    STAGING -->|needs: deploy-staging| PRODUCTION
    PRODUCTION --> Z["CD successful"]

    classDef checkout fill:#DBEAFE,stroke:#2563EB,stroke-width:2px,color:#1E3A8A
    classDef build fill:#FFEDD5,stroke:#EA580C,stroke-width:2px,color:#9A3412
    classDef tests fill:#E0E7FF,stroke:#4F46E5,stroke-width:2px,color:#3730A3
    classDef artifact fill:#F3E8FF,stroke:#9333EA,stroke-width:2px,color:#6B21A8
    classDef environment fill:#DBEAFE,stroke:#2563EB,stroke-width:2px,color:#1E3A8A
    classDef variable fill:#CCFBF1,stroke:#0F766E,stroke-width:2px,color:#115E59
    classDef approval fill:#FEF3C7,stroke:#D97706,stroke-width:2px,color:#92400E
    classDef deployment fill:#E0E7FF,stroke:#4F46E5,stroke-width:2px,color:#3730A3
    classDef success fill:#DCFCE7,stroke:#15803D,stroke-width:2px,color:#166534

    class V1,S2,P3 checkout
    class V2 build
    class V3 tests
    class V4,S3,P4 artifact
    class S1,P1 environment
    class S4,P5 variable
    class S5,S6,P6,P7 deployment
    class P2 approval
    class Z success

    style VALIDATION stroke:#EA580C,stroke-width:2px
    style STAGING stroke:#2563EB,stroke-width:2px
    style PRODUCTION stroke:#0F766E,stroke-width:2px

```

### Workflow Jobs

The pipeline contains three jobs.

#### 1. validate

- Checks out the repository.
- Simulates building the application.
- Runs a simple validation test.
- Uploads the build artifact.

#### 2. deploy-staging

- Waits for successful validation.
- Associates the job with the `staging` environment.
- Downloads the build artifact.
- Validates the environment-specific deployment target using the composite action.
- Simulates deployment to staging.

This job runs automatically after validation on `main`.

#### 3. deploy-production

- Waits for successful staging deployment.
- Associates the job with the `production` environment.
- Waits for the required environment approval.
- Downloads the same build artifact.
- Validates the production deployment target using the composite action.
- Simulates deployment to production.

Production deployment cannot proceed until its environment protection requirements are satisfied.

### Deployment Concurrency

Two pushes to `main` in quick succession start two workflow runs.
Without coordination, both could deploy to the same environment at the same time.

Each deployment job declares a `concurrency` group:

```yaml
concurrency:
  group: deploy-production
  cancel-in-progress: false
```

- Jobs in the same group never run at the same time, even across different workflow runs.
- `cancel-in-progress: false` lets a running deployment finish rather than being interrupted halfway.
- While one job runs, a newer job in the same group waits. If another run arrives, it replaces the waiting one, so only the latest pending deployment is kept.

For deployments, interrupting a job can leave an environment half updated, so `cancel-in-progress: false` is usually the safer choice.
For CI checks on pull requests, `cancel-in-progress: true` is common, because only the latest commit matters.

### Job Timeouts

Each job sets `timeout-minutes: 10`.

The default timeout is 6 hours. A hung deployment script would otherwise hold the concurrency group and block every later deployment.
Time spent waiting for environment approval does not count toward the job timeout.

## Experiments

### 1. Configure GitHub Environments

Open the repository on GitHub.

Navigate to:

**Settings → Environments**

Create two environments:

1. Select **New environment**.
2. Enter `staging` and create it.
3. Repeat the process for `production`.

For `staging`:

- Leave required reviewers disabled.
- No deployment approval is required.

For `production`:

- Enable required reviewers.
- Add an authorized reviewer.
- Disable administrator bypass of configured protection rules.

### 2. Configure Environment Variables

Configure a variable separately in each environment.

For `staging`:

1. Open **Settings → Environments → staging**.
2. Find the **Environment variables** section.
3. Select **Add variable**.
4. Set the name to `DEPLOY_TARGET`.
5. Set the value to `staging`.
6. Save the variable.

Repeat the same steps for `production`, using:

```text
Name: DEPLOY_TARGET
Value: production
```

Both environments use the same variable name but have different values.

The workflow accesses the environment variable through the `vars` context:

```yaml
deploy-staging:
  runs-on: ubuntu-latest
  environment: staging

  steps:
    - name: Deploy to staging
      env:
        DEPLOY_TARGET: ${{ vars.DEPLOY_TARGET }}
      run: echo "Environment: $DEPLOY_TARGET"
```

The `environment` property associates the job with the corresponding GitHub Environment. GitHub makes that environment's variables available through `vars`.

The `${{ vars.DEPLOY_TARGET }}` expression reads the configured value, while `env` exposes it to the shell as `$DEPLOY_TARGET`.

### 3. Observe Automatic Staging Deployment

Push a change to the Lab 13 files on `main`.

Observe the workflow execution:

- `validate` should complete successfully.
- `deploy-staging` should start automatically.
- The deployment target should be `staging`.

Inspect the logs and verify that the build artifact was downloaded successfully.

### 4. Observe Production Approval

After staging succeeds, inspect the `deploy-production` job.

Because the `production` environment requires reviewer approval, GitHub pauses the job before executing its deployment steps.

To approve the deployment:

1. Open the workflow run in the repository's **Actions** tab.
2. Select the pending `deploy-production` job.
3. Click **Review deployments**.
4. Select the `production` environment.
5. Click **Approve and deploy**.

An authorized reviewer must perform this approval through GitHub's web interface. The workflow cannot approve its own deployment.

After approval:

- The production job resumes.
- The artifact is downloaded.
- The deployment target is validated.
- The simulated production deployment completes.

Verify that the deployment target is `production`.

### 5. Verify Artifact Reuse

Inspect the logs of both deployment jobs.

Both should display the contents of:

```text
Application build successful.
```

The artifact was created once in the validation job and downloaded by both deployment jobs.

### 6. Test the Composite Action

Temporarily modify the workflow to pass an empty target to the composite action.

Run the workflow again.

Observe that:

- The composite action detects the missing target.
- It reports an error.
- The corresponding deployment job fails.

Restore the correct configuration afterward.

### 7. Test Pull Request Behavior

Create a pull request containing a change to the Lab 13 files.

Expected result:

- `validate` runs.
- `deploy-staging` is skipped.
- `deploy-production` is skipped.

This verifies that pull requests can validate changes without triggering deployments.

### 8. Observe Deployment Concurrency

The staging deployment finishes in seconds, so first make it slow enough to observe.
Temporarily add a line to the `Deploy to staging` step:

```yaml
sleep 90
```

Then push three small commits to `main` that change this lab, about 30 seconds apart.

- The first run's `deploy-staging` job starts and keeps running.
- The second run's `deploy-staging` job shows as pending, waiting for the group `deploy-staging`.
- When the third run arrives, the second run's pending job is cancelled and the third one waits instead.
- When the first deployment finishes, the third one runs.

Then change `cancel-in-progress` to `true` for `deploy-staging` and repeat.
Observe that the running staging deployment is now cancelled as soon as a newer one arrives.

Remove the `sleep` and change `cancel-in-progress` back to `false` after the experiment.

## Useful Commands

### GitHub CLI

| Command | Purpose |
|---|---|
| `gh workflow list` | List available workflows |
| `gh workflow run gh-action-13-deployment.yml --ref main` | Manually trigger the workflow |
| `gh run list --workflow gh-action-13-deployment.yml` | List recent workflow runs |
| `gh run watch` | Watch a workflow run |
| `gh run view` | Inspect a workflow run |
| `gh run view --log` | Inspect workflow logs |

## Expected Result

Understand how a CD pipeline automates deployment after successful validation.

Understand how GitHub Environments provide environment-specific configuration and deployment protection,
how artifacts are promoted between environments, and how composite actions help reuse deployment logic.

## References

- [GitHub Actions: Deploying with GitHub Actions](https://docs.github.com/en/actions/how-tos/deploy)
- [GitHub Actions: Managing environments](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments)
- [GitHub Actions: Using environments for deployment](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments)
- [GitHub Actions: Creating a composite action](https://docs.github.com/en/actions/tutorials/create-actions/create-a-composite-action)
