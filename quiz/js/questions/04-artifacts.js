window.Quiz.questionData.push({
  "id": "artifacts",
  "title": "Workflow artifacts",
  "short": "Artifacts",
  "description": "Upload, retain, download, and validate files across jobs.",
  "questions": [
    {
      "type": "mcq",
      "difficulty": "Easy",
      "category": "Artifact Basics",
      "source": ".github/workflows/gh-action-4-artifacts.yml",
      "prompt": "Which action uploads the `output/report.txt` file in Lab 4?",
      "options": [
        "`actions/upload-artifact`",
        "`actions/cache`",
        "`actions/checkout`",
        "`actions/download-artifact`"
      ],
      "correct": 0,
      "explanation": "`actions/upload-artifact` saves files from a job's runner workspace as a workflow artifact.",
      "assessmentArea": "repo-recall"
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Artifact Basics",
      "source": "gh-action-4-artifacts/README.md",
      "prompt": "Why do the `build` and `report` jobs each download `build-report`?",
      "options": [
        "Each job has its own runner workspace and needs the artifact copied into it",
        "Artifacts are automatically deleted as soon as one job starts",
        "The artifact can be used by only one job",
        "The download action is required to make `needs` work"
      ],
      "correct": 0,
      "explanation": "Jobs use separate runner workspaces. Uploading stores the file in GitHub artifact storage; each consumer job downloads it into its own workspace.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "match",
      "difficulty": "Intermediate",
      "category": "Artifact Lifecycle",
      "source": ".github/workflows/gh-action-4-artifacts.yml",
      "prompt": "Match each action with its role in the artifact lifecycle:",
      "pairs": [
        {
          "left": "`actions/upload-artifact`",
          "right": "Sends files from a runner workspace to workflow artifact storage"
        },
        {
          "left": "`actions/download-artifact`",
          "right": "Retrieves a workflow artifact into a runner workspace"
        },
        {
          "left": "`actions/checkout`",
          "right": "Checks out repository source code onto a runner"
        }
      ],
      "explanation": "Artifacts are for transferring or retaining generated files; checkout retrieves source code from the repository.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "tf",
      "difficulty": "Intermediate",
      "category": "Retention",
      "source": ".github/workflows/gh-action-4-artifacts.yml",
      "prompt": "The Lab 4 artifact is configured to be retained for five days.",
      "correct": true,
      "explanation": "The upload step sets `retention-days: 5` for the artifact named `build-report`.",
      "assessmentArea": "repo-recall"
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Artifacts vs Caches",
      "source": "gh-action-4-artifacts/README.md",
      "prompt": "Which use case best fits a workflow artifact rather than a dependency cache?",
      "options": [
        "Passing a generated report from one job to another",
        "Reusing downloaded npm package data in later runs",
        "Selecting a runner operating system",
        "Setting a repository variable"
      ],
      "correct": 0,
      "explanation": "Artifacts store and pass files produced by a workflow run. Caches speed up future runs by reusing data such as downloaded dependencies.",
      "assessmentArea": "fundamentals"
    }
  ]
});
