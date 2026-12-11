# ⚙️ GitHub Actions Lab Notes

Hands-on GitHub Actions labs exploring workflow automation, CI/CD and GitHub's automation platform.

Work through workflow triggers, variables, jobs, artifacts, caching, matrix builds,
reusable workflows, custom actions, CI and security using practical examples and source code.

Notes from my own learning path. Not perfect, but hopefully useful.
Issues and PRs welcome!

## Getting started

Want to complete the labs yourself? Create your own copy of this repository.

1. Click **Use this template → Create a new repository**.
2. Choose a repository name and visibility.
3. Clone your new repository:

```bash
git clone https://github.com/<YOUR_USERNAME>/<YOUR_REPOSITORY>.git
cd <YOUR_REPOSITORY>
```

4. Make sure GitHub Actions are enabled in your repository.
5. Start with Lab 0 and follow the numbered sequence.

All experiments run in your own repository, so you can modify workflows and test changes independently.

## The labs

| # | Lab | What you learn |
|---|-----|----------------|
| 0 | [`00-hello-world`](00-hello-world/README.md) | First workflow, events, jobs, runners and steps |
| 1 | [`01-events`](01-events/README.md) | Workflow triggers, events, branches and path filters |
| 2 | [`02-variables`](02-variables/README.md) | Variables, environment variables, secrets and contexts |
| 3 | [`03-jobs`](03-jobs/README.md) | Multiple jobs, dependencies and execution order |
| 4 | [`04-artifacts`](04-artifacts/README.md) | Workflow artifacts, uploading and downloading files |
| 5 | [`05-caching`](05-caching/README.md) | Dependency caching and build optimization |
| 6 | [`06-matrix-builds`](06-matrix-builds/README.md) | Matrix builds and multiple execution environments |
| 7 | [`07-reusable-workflows`](07-reusable-workflows/README.md) | Reusable workflows, inputs, secrets and outputs |
| 8 | [`08-custom-actions`](08-custom-actions/README.md) | Creating composite and JavaScript custom actions |
| 9 | [`09-conditional-execution`](09-conditional-execution/README.md) | Conditional execution, expressions and status checks |
| 10 | [`10-docker-containers`](10-docker-containers/README.md) | Running jobs inside Docker containers |
| 11 | [`11-ci-build-lint-test`](11-ci-build-lint-test/README.md) | Continuous Integration: build, lint and test |
| 12 | [`12-security`](12-security/README.md) | Workflow permissions, secrets and secure authentication |
| 13 | [`13-deployment`](13-deployment/README.md) | Continuous Deployment and GitHub environments |
| Quiz | [`quiz`](quiz/README.md) | Interactive practice for Labs, with quiz and study modes |

Suggested order: follow the numbered labs.
Each lab introduces new concepts and builds on previous examples.
Individual lab READMEs describe their objectives, prerequisites, implementation and experiments.

## Prerequisites

- A [GitHub](https://github.com/) account
- [Git](https://git-scm.com/)
- Basic knowledge of Git and GitHub
- Basic command-line knowledge

Some labs may require additional tools, depending on their subject.

Quick check:

```bash
git --version
```

## Before you start

- **Read the lab README first.** Each lab documents its objectives, implementation, expected results and suggested experiments.
- **Use your own repository.** Experiment in your provisioned copy rather than directly in the original template.
- **Be careful with secrets.** Never commit access tokens, passwords, private keys or other credentials.
- **Understand workflow permissions.** Give workflows only the permissions they actually need.
- **Inspect execution logs.** Understanding why a workflow succeeds or fails is part of the learning process.
- **Clean up after experiments.** Remove temporary branches, artifacts, deployments or resources when they are no longer needed.

## Repository structure

```text
.
├── .github/
│   ├── actions/                    # Local custom actions (Labs 8 and 13)
│   ├── workflows/
│   │   ├── gh-action-0-hello-world.yml
│   │   ├── gh-action-N-<topic>.yml
│   │   └── ...
│   └── dependabot.yml              # Keeps action versions updated (Lab 12)
│
├── 00-hello-world/
│   ├── README.md
│   └── scripts/
│       └── hello.sh
│
├── 01-events/
│   └── README.md
├── NN-<topic>/
│   └── README.md
│
├── quiz/                           # Interactive quiz (open quiz/index.html)
│
├── .gitignore
├── LICENSE
└── README.md
```

Each numbered directory contains its own README, source code and supporting files used by the lab.

Workflow definitions are stored in `.github/workflows/`, as required by GitHub Actions.
This keeps executable workflows separate from their corresponding learning material.
Each lab folder `NN-<topic>/` has a matching workflow `gh-action-N-<topic>.yml`
(Lab 0's is `gh-action-0-hello-world.yml`).

## References

- [GitHub Actions documentation](https://docs.github.com/en/actions)
- [Understanding GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions)
- [Workflow syntax reference](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax)
- [GitHub Actions Marketplace](https://github.com/marketplace?type=actions)
- [GitHub Actions community examples](https://github.com/actions)

## License

[MIT](LICENSE)
