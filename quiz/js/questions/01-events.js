window.Quiz.questionData.push({
  "id": "events",
  "title": "Events and triggers",
  "short": "Events",
  "description": "Event types, activity filters, branches, and paths.",
  "questions": [
    {
      "type": "mcq",
      "difficulty": "Easy",
      "category": "Trigger Types",
      "source": ".github/workflows/gh-action-1-events.yml",
      "prompt": "Which event lets a user start this workflow manually from GitHub or the CLI?",
      "options": [
        "`workflow_dispatch`",
        "`workflow_manual`",
        "`push_dispatch`",
        "`repository_run`"
      ],
      "correct": 0,
      "explanation": "A workflow needs the `workflow_dispatch` trigger to support manual runs, including `gh workflow run`.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "tf",
      "difficulty": "Intermediate",
      "category": "Filters",
      "source": ".github/workflows/gh-action-1-events.yml",
      "prompt": "For a `push` event configured with both `branches: [main]` and a `paths` filter, matching either filter is enough to start the workflow.",
      "correct": false,
      "explanation": "When both branch and path filters are configured, both must match. In this lab, a push must target `main` and change a listed path.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "match",
      "difficulty": "Intermediate",
      "category": "Pull Request Activity",
      "source": ".github/workflows/gh-action-1-events.yml",
      "prompt": "Match each pull request activity type used in the lab with when it occurs:",
      "pairs": [
        {
          "left": "`opened`",
          "right": "A pull request is created"
        },
        {
          "left": "`synchronize`",
          "right": "New commits are pushed to the pull request branch"
        },
        {
          "left": "`reopened`",
          "right": "A previously closed pull request is opened again"
        }
      ],
      "explanation": "The workflow explicitly subscribes to these pull request activity types, so it runs when one of the specified activities occurs and the path filter also matches.",
      "assessmentArea": "repo-recall"
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Filters",
      "source": ".github/workflows/gh-action-1-events.yml",
      "prompt": "The Lab 1 workflow has a `paths` filter for `gh-action-1-events/**`. What happens if a push changes only an unrelated directory?",
      "options": [
        "The push does not match that workflow's path filter",
        "The workflow runs because every push matches every path filter",
        "GitHub converts the push into a manual dispatch",
        "The workflow runs only if the changed file is YAML"
      ],
      "correct": 0,
      "explanation": "The paths filter limits triggering changes to the listed files and directories. A change only outside those paths does not match the push filter.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "tf",
      "difficulty": "Intermediate",
      "category": "Event Context",
      "source": "gh-action-1-events/README.md",
      "prompt": "The values of `GITHUB_REF` and `GITHUB_SHA` are always identical regardless of which event triggered a workflow.",
      "correct": false,
      "explanation": "The lab calls out that `GITHUB_REF` and `GITHUB_SHA` depend on the triggering event. Compare their values across pushes, pull requests, and manual runs.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "command",
      "difficulty": "Easy",
      "category": "GitHub CLI",
      "source": "gh-action-1-events/README.md",
      "prompt": "Write the command from Lab 1 that manually runs `gh-action-1-events.yml` using the `main` ref.",
      "placeholder": "gh workflow run ...",
      "acceptedAnswers": [
        "gh workflow run gh-action-1-events.yml --ref main"
      ],
      "canonicalAnswer": "gh workflow run gh-action-1-events.yml --ref main",
      "explanation": "This command queues the workflow on `main`. The workflow must include `workflow_dispatch` to be started manually.",
      "assessmentArea": "repo-recall"
    }
  ]
});
