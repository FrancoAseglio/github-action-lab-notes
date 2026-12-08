window.Quiz.questionData.push({
  "id": "variables",
  "title": "Variables and contexts",
  "short": "Variables",
  "description": "Environment scopes, contexts, repository settings, and outputs.",
  "questions": [
    {
      "type": "match",
      "difficulty": "Easy",
      "category": "Environment Scope",
      "source": ".github/workflows/gh-action-2-variables.yml",
      "prompt": "Match each environment variable with the scope where Lab 2 defines it:",
      "pairs": [
        {
          "left": "`APP_NAME`",
          "right": "Workflow scope"
        },
        {
          "left": "`TARGET_ENV`",
          "right": "Job scope"
        },
        {
          "left": "`LOG_LEVEL`",
          "right": "Step scope"
        }
      ],
      "explanation": "The workflow defines `APP_NAME` at the top level, `TARGET_ENV` under the job, and `LOG_LEVEL` on one step.",
      "assessmentArea": "repo-recall"
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Environment Scope",
      "source": "gh-action-2-variables/README.md",
      "prompt": "If the same environment variable is defined at workflow, job, and step scopes, which value takes precedence in that step?",
      "options": [
        "The step-level value",
        "The workflow-level value",
        "The job-level value",
        "GitHub combines all three values"
      ],
      "correct": 0,
      "explanation": "The most specific definition wins: step scope overrides job scope, which overrides workflow scope.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "tf",
      "difficulty": "Intermediate",
      "category": "Secrets",
      "source": ".github/workflows/gh-action-2-variables.yml",
      "prompt": "The Lab 2 secret check prints the value of `DEMO_TOKEN` to confirm that the secret is configured.",
      "correct": false,
      "explanation": "The workflow checks whether the secret is non-empty and prints only whether it is configured. Secret values should not be printed to workflow logs.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Step Outputs",
      "source": ".github/workflows/gh-action-2-variables.yml",
      "prompt": "How does the `Generate step output` step publish its `message` value?",
      "options": [
        "It writes `message=...` to the file named by `$GITHUB_OUTPUT`",
        "It exports the value to every later workflow run",
        "It saves the value in the repository's secret store",
        "It writes the value to `$GITHUB_PATH`"
      ],
      "correct": 0,
      "explanation": "Writing `name=value` to `$GITHUB_OUTPUT` creates a step output. A later step in the same job reads it through `steps.generate.outputs.message`.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "mcq",
      "difficulty": "Easy",
      "category": "Contexts",
      "source": "gh-action-2-variables/README.md",
      "prompt": "Which context does the lab use to read a repository variable named `DEPLOY_REGION`?",
      "options": [
        "`vars.DEPLOY_REGION`",
        "`secrets.DEPLOY_REGION`",
        "`env.DEPLOY_REGION`",
        "`steps.DEPLOY_REGION`"
      ],
      "correct": 0,
      "explanation": "Repository variables are available through the `vars` context. The workflow maps `vars.DEPLOY_REGION` to a step environment variable.",
      "assessmentArea": "repo-recall"
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Contexts",
      "source": ".github/workflows/gh-action-2-variables.yml",
      "prompt": "Which expression reads the event name from the GitHub context?",
      "options": [
        "`${{ github.event_name }}`",
        "`${{ vars.event_name }}`",
        "`${{ runner.event_name }}`",
        "`${{ env.github.event_name }}`"
      ],
      "correct": 0,
      "explanation": "The `github` context exposes event metadata, including `github.event_name`, `github.repository`, and `github.ref`.",
      "assessmentArea": "fundamentals"
    }
  ]
});
