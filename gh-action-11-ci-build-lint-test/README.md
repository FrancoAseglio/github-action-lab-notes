# GH Action 11 - Continuous Integration: Build, Lint and Test

## Objective

Understand how to build a Continuous Integration (CI) pipeline that automatically checks the quality and correctness of a Python project.

## Topics

- Continuous Integration.
- Python project structure.
- Poetry and dependency management.
- Lockfiles and reproducible installations.
- Linting and code formatting with Ruff.
- Automated testing with pytest.
- Building Python distributions.
- CI workflow execution.

## What Is Continuous Integration?

Continuous Integration (CI) is the practice of automatically validating code changes whenever developers push changes or open pull requests.

A CI workflow helps detect problems early by running automated checks before changes are merged.

In this lab, the pipeline performs four main operations:

1. Lint the Python code.
2. Check code formatting.
3. Run automated tests.
4. Build the Python package.

## Project Structure

```text
gh-action-11-ci-build-lint-test/
├── README.md
├── pyproject.toml
├── poetry.lock
├── src/
│   └── task_manager/
│       ├── __init__.py
│       └── app.py
└── tests/
    └── test_app.py
```

- `pyproject.toml`: project metadata, dependencies and tool configuration.
- `poetry.lock`: exact resolved dependency versions.
- `src/`: application source code.
- `tests/`: automated tests.

## Poetry and Dependency Management

Poetry manages Python dependencies, virtual environments and package building.

The project configuration lives in `pyproject.toml`.

Development dependencies include:

- `pytest`: automated testing.
- `ruff`: linting and formatting.

### Why Commit poetry.lock?

`pyproject.toml` declares the dependencies the project needs. `poetry.lock` records the exact versions resolved by Poetry.

Committing the lockfile allows local development and CI to install consistent dependency versions.

The workflow uses:

```bash
poetry install --no-interaction
```

This installs the project and its dependencies using the lockfile.

## Linting and Formatting

The workflow uses Ruff for two separate checks.

### Linting

```bash
poetry run ruff check .
```

Linting detects problems such as:

- Unused imports.
- Undefined names.
- Common Python errors.
- Import ordering issues.

### Formatting

```bash
poetry run ruff format --check .
```

Formatting checks whether the source code follows Ruff's formatting rules.

Unlike the lint command, `--check` does not modify files. It reports files that need formatting.

To apply formatting locally:

```bash
poetry run ruff format .
```

## Automated Testing

The project uses pytest.

Run the tests locally:

```bash
poetry run pytest
```

The tests verify the task manager functions, including adding tasks, removing tasks and listing tasks.

If a test fails, pytest returns a non-zero exit code. GitHub Actions consequently marks the step and job as failed.

## Building the Package

Poetry can generate distributable Python packages:

```bash
poetry build
```

This produces two artifacts in the `dist/` directory:

- **Wheel (`.whl`)**: a built distribution that can be installed with pip.
- **Source distribution (`.tar.gz`)**: an archive containing the source package.

These files demonstrate that the project can be packaged for distribution.

The generated `dist/` directory is ignored by Git and is not committed in this lab.

## CI Workflow

The workflow is located at:

`.github/workflows/gh-action-11-ci-build-lint-test.yml`

It runs on:

- Pushes to `main` affecting this lab or its workflow.
- Pull requests affecting this lab or its workflow.
- Manual execution through `workflow_dispatch`.

### Pipeline

```mermaid
flowchart LR
    A[Repo checkout] --> B[Set up Python]
    B --> C[Install Poetry]
    C --> D[Install dependencies]
    D --> E[Lint with Ruff]
    E --> F[Check formatting]
    F --> G[Run pytest]
    G --> H[Build package]
    H --> I[CI successful]

    classDef checkout fill:#DBEAFE,stroke:#2563EB,stroke-width:2px,color:#1E3A8A
    classDef python fill:#CFFAFE,stroke:#0891B2,stroke-width:2px,color:#164E63
    classDef poetry fill:#FEF3C7,stroke:#D97706,stroke-width:2px,color:#92400E
    classDef dependencies fill:#F3E8FF,stroke:#9333EA,stroke-width:2px,color:#6B21A8
    classDef lint fill:#FFE4E6,stroke:#E11D48,stroke-width:2px,color:#9F1239
    classDef formatting fill:#CCFBF1,stroke:#0F766E,stroke-width:2px,color:#115E59
    classDef tests fill:#E0E7FF,stroke:#4F46E5,stroke-width:2px,color:#3730A3
    classDef build fill:#FFEDD5,stroke:#EA580C,stroke-width:2px,color:#9A3412
    classDef success fill:#DCFCE7,stroke:#15803D,stroke-width:2px,color:#166534

    class A checkout
    class B python
    class C poetry
    class D dependencies
    class E lint
    class F formatting
    class G tests
    class H build
    class I success
```

Each stage must succeed before the next one runs.

If linting, formatting, testing or building fails, the workflow reports a failure.

## Experiments

### 1. Introduce a Linting Error

Modify `src/task_manager/app.py` and add an unused import.

Run:

```bash
poetry run ruff check .
```

Observe the reported issue.

Remove the unused import and run the check again.

### 2. Introduce a Formatting Issue

Modify the formatting of a function in `app.py`.

Run:

```bash
poetry run ruff format --check .
```

Observe that Ruff reports a file requiring formatting.

Fix it with:

```bash
poetry run ruff format .
```

### 3. Introduce a Test Failure

Modify an expected value in `tests/test_app.py` so that a test fails.

Run:

```bash
poetry run pytest
```

Observe the failure and restore the correct assertion.

### 4. Observe CI Failure

Push a deliberate linting or testing error to a branch and open a pull request.

Observe how GitHub Actions reports the failed job.

Fix the issue and push again. The workflow should run again and pass.

### 5. Inspect the Build Artifacts

Run:

```bash
poetry build
ls -lh dist/
```

Inspect the generated wheel and source distribution.

## Useful Commands

| Command | Purpose |
|---|---|
| `poetry install` | Install project dependencies |
| `poetry lock` | Resolve and update the lockfile |
| `poetry check --lock` | Validate project configuration and lockfile |
| `poetry run pytest` | Run automated tests |
| `poetry run ruff check .` | Lint source code |
| `poetry run ruff format --check .` | Check formatting |
| `poetry run ruff format .` | Apply formatting |
| `poetry build` | Build package distributions |

### GitHub CLI

```bash
gh workflow list
gh workflow run gh-action-11-ci-build-lint-test.yml --ref main
gh run list
gh run watch
gh run view --log
```

## Expected Result

Understand how a CI pipeline automatically validates a Python project through linting, formatting checks, automated tests and package building.

Understand how Poetry manages dependencies and packaging, and how GitHub Actions automates the same checks performed locally.
