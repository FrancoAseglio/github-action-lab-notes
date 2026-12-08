window.Quiz.questionData.push({
  "id": "jobs",
  "title": "Jobs and dependencies",
  "short": "Jobs",
  "description": "Job ordering, parallel execution, outputs, and failures.",
  "questions": [
    {
      "type": "mcq",
      "difficulty": "Easy",
      "category": "Execution Order",
      "source": ".github/workflows/gh-action-3-jobs.yml",
      "prompt": "In Lab 3, what does `needs: prepare` on the `build` job mean?",
      "options": [
        "The `build` job waits for `prepare` to complete successfully",
        "The `prepare` job waits for `build` to complete",
        "The two jobs share one runner",
        "The `build` job runs only when manually dispatched"
      ],
      "correct": 0,
      "explanation": "`needs` declares job dependencies. The `build` and `report` jobs both depend on `prepare`, so they wait for it and can then run in parallel.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "tf",
      "difficulty": "Intermediate",
      "category": "Parallelism",
      "source": "gh-action-3-jobs/README.md",
      "prompt": "After `prepare` succeeds, the `build` and `report` jobs can run at the same time because both depend only on `prepare`.",
      "correct": true,
      "explanation": "Neither `build` nor `report` depends on the other. Once their shared prerequisite `prepare` succeeds, GitHub can schedule them in parallel.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "match",
      "difficulty": "Intermediate",
      "category": "Job Outputs",
      "source": ".github/workflows/gh-action-3-jobs.yml",
      "prompt": "Match each output expression to where it is used:",
      "pairs": [
        {
          "left": "`steps.generate.outputs.message`",
          "right": "Reads the value produced by a step in the same job"
        },
        {
          "left": "`outputs.message`",
          "right": "Declares a job output mapped from a step output"
        },
        {
          "left": "`needs.prepare.outputs.message`",
          "right": "Reads the prepare job output from a dependent job"
        }
      ],
      "explanation": "A step output is first exposed as a job output. Jobs that list `prepare` in `needs` can access it through `needs.prepare.outputs.message`.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Job Outputs",
      "source": "gh-action-3-jobs/README.md",
      "prompt": "The `prepare` job writes a value to `$GITHUB_OUTPUT`. How can `build` read that value?",
      "options": [
        "Expose it through `jobs.prepare.outputs`, then read `needs.prepare.outputs.message`",
        "Read `steps.prepare.outputs.message` directly from any job",
        "Use `github.prepare.message`",
        "Read the previous job's environment variables automatically"
      ],
      "correct": 0,
      "explanation": "Step outputs do not automatically cross job boundaries. The producer job must map a step output under `jobs.<job>.outputs`, and a dependent job reads it through `needs.<job>.outputs`.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "tf",
      "difficulty": "Intermediate",
      "category": "Failure Propagation",
      "source": "gh-action-3-jobs/README.md",
      "prompt": "If the `prepare` job fails, the dependent `build` job normally proceeds as though the dependency had succeeded.",
      "correct": false,
      "explanation": "A failed dependency normally prevents dependent jobs from running; they are marked as skipped unless conditions such as `always()` change the behavior.",
      "assessmentArea": "fundamentals"
    }
  ]
});
