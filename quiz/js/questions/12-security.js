window.Quiz.questionData.push({
  "id": "security",
  "title": "Workflow security",
  "short": "Security",
  "description": "Least-privilege token permissions, repository secrets, and safe authentication in GitHub Actions.",
  "questions": [
    {
      "type": "mcq",
      "difficulty": "Easy",
      "category": "Token Permissions",
      "source": ".github/workflows/gh-action-12-security.yml",
      "prompt": "What is the effect of the Lab 12 workflow-level `permissions: {}` declaration?",
      "options": [
        "It disables all `GITHUB_TOKEN` permissions by default",
        "It grants every permission as read-only",
        "It disables the workflow's ability to access repository secrets",
        "It prevents the workflow from running on pull requests"
      ],
      "correct": 0,
      "explanation": "The workflow starts with no token permissions. Jobs can then request only the permissions they need.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "match",
      "difficulty": "Intermediate",
      "category": "Token Permissions",
      "source": "gh-action-12-security/README.md",
      "prompt": "Match each Lab 12 permission or token setting to its purpose:",
      "pairs": [
        {
          "left": "`contents: read`",
          "right": "Allows retrieving repository contents"
        },
        {
          "left": "`issues: write`",
          "right": "Allows creating or modifying issues"
        },
        {
          "left": "`permissions: {}`",
          "right": "Disables all token permissions"
        },
        {
          "left": "`GH_TOKEN: ${{ github.token }}`",
          "right": "Supplies the Actions token to GitHub CLI"
        }
      ],
      "explanation": "Token permissions limit what API operations a job can perform, while `GH_TOKEN` is how the GitHub CLI receives the workflow's temporary token.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Least Privilege",
      "source": ".github/workflows/gh-action-12-security.yml",
      "prompt": "Why does the Lab 12 issue-creation request receive HTTP 403?",
      "options": [
        "The job only has `contents: read`, not the required `issues: write` permission",
        "The workflow is not allowed to use `GITHUB_TOKEN`",
        "GitHub CLI cannot authenticate from a GitHub-hosted runner",
        "The repository README is missing"
      ],
      "correct": 0,
      "explanation": "The job's token is limited to reading repository contents. Creating issues requires `issues: write`, so GitHub rejects the request. The workflow treats that expected denial as success.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "tf",
      "difficulty": "Easy",
      "category": "GitHub CLI",
      "source": "gh-action-12-security/README.md",
      "prompt": "`GITHUB_TOKEN` and `GH_TOKEN` are separate credentials in the Lab 12 workflow.",
      "correct": false,
      "explanation": "`GITHUB_TOKEN` is the temporary credential generated for the workflow run. `GH_TOKEN` is the environment variable GitHub CLI reads to use that same token.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "tf",
      "difficulty": "Intermediate",
      "category": "Secrets",
      "source": ".github/workflows/gh-action-12-security.yml",
      "prompt": "The Lab 12 workflow checks whether `LAB_DEMO_SECRET` is available without printing its value.",
      "correct": true,
      "explanation": "The step only tests whether the environment variable is non-empty and prints a status message. It never echoes the secret itself.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Secrets",
      "source": ".github/workflows/gh-action-12-security.yml",
      "prompt": "Why does the Lab 12 `repository-secrets` job skip pull requests from forks?",
      "options": [
        "Fork-triggered workflows do not receive repository secrets by default, protecting them from untrusted code",
        "Pull requests from forks cannot run any GitHub Actions workflows",
        "Secrets are available only on manually dispatched workflow runs",
        "The job requires `contents: write` permission"
      ],
      "correct": 0,
      "explanation": "GitHub withholds repository secrets from workflows triggered by fork pull requests. The job condition also skips those runs explicitly.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "command",
      "difficulty": "Easy",
      "category": "GitHub CLI",
      "source": "gh-action-12-security/README.md",
      "prompt": "Write the command that manually starts `gh-action-12-security.yml` on `main`.",
      "placeholder": "gh workflow run ...",
      "acceptedAnswers": [
        "gh workflow run gh-action-12-security.yml --ref main"
      ],
      "canonicalAnswer": "gh workflow run gh-action-12-security.yml --ref main",
      "explanation": "The workflow supports `workflow_dispatch`; `--ref main` selects the branch for the run.",
      "assessmentArea": "repo-recall"
    }
  ]
});
