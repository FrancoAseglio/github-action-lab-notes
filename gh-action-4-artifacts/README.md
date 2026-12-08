# GH Action 4 - Artifacts

## Objective

Understand how to upload, store and download files between GitHub Actions jobs.

## Topics

- Creating files during workflow execution.
- Uploading artifacts.
- Downloading artifacts.
- Sharing files between jobs.
- Artifact retention.

## Storage System

GitHub Actions uses temporary runner workspaces and separate artifact storage.

### Runner Workspace

- Each job runs on its own runner.
- The runner workspace contains a checkout of the repository.
- Files generated during execution are stored in this workspace.
- GitHub-hosted runners are temporary and generally discarded after the job finishes.
- Files are not automatically shared between jobs.

### Artifact Storage

- `actions/upload-artifact` uploads files from the runner workspace to GitHub artifact storage.
- Artifacts are associated with their workflow run.
- They remain available for the configured retention period.
- `actions/download-artifact` retrieves them into another runner's workspace.

### File Lifecycle

```text
Prepare job
    |
    v
Runner workspace
    |
    | upload-artifact
    v
GitHub artifact storage
    |
    | download-artifact
    v
Build / Report runner workspaces
```

**Important:** Job workspaces are isolated.    
Artifacts provide a way to transfer files between jobs and preserve them beyond the lifetime of a runner.

## Experiments

### 1. Generate an Artifact

Inspect how the `prepare` job creates `output/report.txt`.

### 2. Upload an Artifact

Inspect the `actions/upload-artifact` step.

- Identify the artifact name.
- Identify the uploaded file.
- Understand the retention period.
- Locate the artifact in the GitHub Actions run interface.

### 3. Download an Artifact

Inspect how `build` and `report` download the artifact.

- Understand why each job needs to download it.
- Identify the download destination.
- Inspect the downloaded file.
- Compare the contents across jobs.

### 4. Validate an Artifact

Inspect the validation performed by `report`.

- Change the expected message.
- Run the workflow again.
- Observe the job result.

## Useful Commands

```bash
gh workflow run gh-action-4-artifacts.yml --ref main
gh run list --workflow=gh-action-4-artifacts.yml
gh run watch
```

## Expected Result

Understand runner workspaces, GitHub artifact storage, file transfer between independent jobs and artifact retention.
