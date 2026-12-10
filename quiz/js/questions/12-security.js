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
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Untrusted Input",
      "source": ".github/workflows/gh-action-12-security.yml",
      "prompt": "Why is `run: echo \"${{ github.event.pull_request.title }}\"` vulnerable to script injection?",
      "options": [
        "`${{ }}` is substituted into the script text before the shell runs it, so a title containing shell syntax becomes code",
        "Pull request titles are secrets and must never be printed",
        "`echo` cannot print values that come from the `github` context",
        "The `GITHUB_TOKEN` is appended to every expression"
      ],
      "correct": 0,
      "explanation": "Expressions are expanded before the script reaches bash. A title like `$(curl ... | bash)` is then executed. Passing the value through `env` makes the shell treat it as data.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "artifact",
      "difficulty": "Advanced",
      "category": "Untrusted Input",
      "source": ".github/workflows/gh-action-12-security.yml",
      "prompt": "Write a step that safely prints the pull request title, following the Lab 12 `untrusted-input` pattern.",
      "checks": [
        {
          "label": "Defines a step-level env block",
          "pattern": "^\\s*-?\\s*env:\\s*$"
        },
        {
          "label": "Maps the pull request title to an environment variable",
          "pattern": "\\w+:\\s*\\$\\{\\{\\s*github\\.event\\.pull_request\\.title\\s*\\}\\}"
        },
        {
          "label": "Reads the value as a shell variable",
          "pattern": "run:[\\s\\S]*\"\\$\\{?\\w+\\}?\""
        },
        {
          "label": "Does not place the expression inside run",
          "pattern": "(?<![\\s\\S])(?![\\s\\S]*^(?!\\s*-?\\s*[\\w-]+:\\s*\\$\\{\\{)[^\\n]*\\$\\{\\{)"
        }
      ],
      "canonicalAnswer": "- name: Print pull request title\n  env:\n    PR_TITLE: ${{ github.event.pull_request.title }}\n  run: printf 'Title: %s\\n' \"$PR_TITLE\"",
      "explanation": "The untrusted value is mapped to an environment variable, and the script references `\"$PR_TITLE\"`. Bash expands it as data, so shell syntax inside the title is never executed.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "tf",
      "difficulty": "Intermediate",
      "category": "Pull Request Security",
      "source": "gh-action-12-security/README.md",
      "prompt": "A `pull_request_target` workflow that checks out the pull request's head commit and runs `npm install` is safe, because the workflow file comes from the base branch.",
      "correct": false,
      "explanation": "The workflow definition is trusted, but `npm install` and the test scripts come from the pull request. They run with repository secrets and a write-capable token, so the attacker controls code running with elevated access.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "match",
      "difficulty": "Intermediate",
      "category": "Action Pinning",
      "source": "gh-action-12-security/README.md",
      "prompt": "Match each action reference to how it behaves:",
      "pairs": [
        {
          "left": "`actions/checkout@v6`",
          "right": "Moves to every new v6 release"
        },
        {
          "left": "`actions/checkout@v6.0.0`",
          "right": "Fixed release name, but the tag can be force-pushed"
        },
        {
          "left": "`actions/checkout@<40-character SHA>`",
          "right": "Cannot change: always the same code"
        },
        {
          "left": "`.github/dependabot.yml`",
          "right": "Opens pull requests when new action versions are released"
        }
      ],
      "explanation": "Tags can be moved by whoever controls the action's repository. A full commit SHA is immutable, and Dependabot keeps pinned references up to date.",
      "assessmentArea": "fundamentals"
    }
  ]
});
