window.Quiz.questionData.push({
  "id": "conditional-execution",
  "title": "Conditional execution",
  "short": "Conditional execution",
  "description": "Expressions, job and step conditions, contexts, dependencies, and status checks.",
  "questions": [
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Step Conditions",
      "source": ".github/workflows/gh-action-9-conditional-execution.yml",
      "prompt": "When does the Lab 9 step `Run only for pushes to main` run?",
      "options": [
        "Only when the event is a push and the ref is `refs/heads/main`",
        "For every event targeting the `main` branch",
        "For every push, regardless of branch",
        "Only when the workflow is manually dispatched"
      ],
      "correct": 0,
      "explanation": "Its `if` expression joins the event check and branch check with `&&`, so both must be true.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "mcq",
      "difficulty": "Easy",
      "category": "Job vs Step Conditions",
      "source": "gh-action-9-conditional-execution/README.md",
      "prompt": "What happens when a step-level `if` condition evaluates to false?",
      "options": [
        "That step is skipped, while the rest of the job can continue",
        "The entire workflow is cancelled",
        "All jobs that depend on the current job are automatically skipped",
        "The workflow fails immediately"
      ],
      "correct": 0,
      "explanation": "A step-level condition controls only that step. A job-level condition controls whether the entire job runs.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "tf",
      "difficulty": "Intermediate",
      "category": "Job Conditions",
      "source": ".github/workflows/gh-action-9-conditional-execution.yml",
      "prompt": "The Lab 9 `manual-only` job runs only when the workflow is triggered with `workflow_dispatch`.",
      "correct": true,
      "explanation": "The job-level condition checks whether `github.event_name` equals `workflow_dispatch`.",
      "assessmentArea": "repo-recall"
    },
    {
      "type": "match",
      "difficulty": "Intermediate",
      "category": "Contexts",
      "source": "gh-action-9-conditional-execution/README.md",
      "prompt": "Match each Lab 9 expression to the information it provides:",
      "pairs": [
        {
          "left": "`github.event_name`",
          "right": "The event that triggered the workflow"
        },
        {
          "left": "`github.ref`",
          "right": "The Git reference associated with the event"
        },
        {
          "left": "`needs.prepare.result`",
          "right": "The result of the `prepare` job"
        }
      ],
      "explanation": "The `github` context describes the triggering event and ref, while `needs` exposes the result of a dependent job.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Status Checks",
      "source": ".github/workflows/gh-action-9-conditional-execution.yml",
      "prompt": "Why does the Lab 9 `summary` job use `if: always()`?",
      "options": [
        "So it can run after `prepare` even if `prepare` fails or is skipped",
        "So it runs only when `prepare` succeeds",
        "So it reruns the `prepare` job",
        "So it cancels the workflow after `prepare` finishes"
      ],
      "correct": 0,
      "explanation": "The `always()` status check function lets the dependent summary job run regardless of the result of `prepare`.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "tf",
      "difficulty": "Intermediate",
      "category": "Job Dependencies",
      "source": "gh-action-9-conditional-execution/README.md",
      "prompt": "By default, a job that declares `needs: prepare` runs only when `prepare` succeeds.",
      "correct": true,
      "explanation": "A dependent job normally requires its dependencies to succeed. A status check function such as `always()` can change that behavior.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "command",
      "difficulty": "Easy",
      "category": "GitHub CLI",
      "source": "gh-action-9-conditional-execution/README.md",
      "prompt": "Write the command that manually starts `gh-action-9-conditional-execution.yml` on `main`.",
      "placeholder": "gh workflow run ...",
      "acceptedAnswers": [
        "gh workflow run gh-action-9-conditional-execution.yml --ref main"
      ],
      "canonicalAnswer": "gh workflow run gh-action-9-conditional-execution.yml --ref main",
      "explanation": "The workflow supports `workflow_dispatch`; `--ref main` selects the branch for the run.",
      "assessmentArea": "repo-recall"
    }
  ]
});
