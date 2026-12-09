window.Quiz.questionData.push({
  "id": "reusable-workflows",
  "title": "Reusable workflows",
  "short": "Reusable workflows",
  "description": "Calling workflows, workflow_call inputs, secrets, outputs, and reuse across callers.",
  "questions": [
    {
      "type": "mcq",
      "difficulty": "Easy",
      "category": "Reusable Workflow Basics",
      "source": ".github/workflows/gh-action-7-reusable-tests.yml",
      "prompt": "Which trigger makes the Lab 7 test workflow callable by another workflow?",
      "options": [
        "`workflow_call`",
        "`workflow_dispatch`",
        "`repository_dispatch`",
        "`schedule`"
      ],
      "correct": 0,
      "explanation": "A reusable workflow declares the `workflow_call` trigger so another workflow can invoke it.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Calling Workflows",
      "source": ".github/workflows/gh-action-7-reusable-workflows.yml",
      "prompt": "How does the Lab 7 caller invoke the reusable test workflow?",
      "options": [
        "With a job-level `uses` pointing to the reusable workflow file",
        "With a step-level `run` command that executes the YAML file",
        "With a `uses` property inside `steps`",
        "By copying the reusable workflow's jobs into the caller"
      ],
      "correct": 0,
      "explanation": "Reusable workflows are called with `uses` at the job level; the caller references `./.github/workflows/gh-action-7-reusable-tests.yml`.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "match",
      "difficulty": "Intermediate",
      "category": "Inputs and Outputs",
      "source": "gh-action-7-reusable-workflows/README.md",
      "prompt": "Match each reusable-workflow value to where it is declared or read:",
      "pairs": [
        {
          "left": "Caller `with.node-version`",
          "right": "Passes the input value to the reusable workflow"
        },
        {
          "left": "`workflow_call.inputs.node-version`",
          "right": "Declares the input and its type and required status"
        },
        {
          "left": "`inputs.node-version`",
          "right": "Reads the input inside the reusable workflow"
        }
      ],
      "explanation": "The caller supplies the value with `with`, the reusable workflow declares it under `workflow_call.inputs`, and its jobs read it through the `inputs` context.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "tf",
      "difficulty": "Intermediate",
      "category": "Secrets",
      "source": "gh-action-7-reusable-workflows/README.md",
      "prompt": "A caller can pass a secret to a reusable workflow, but the secret value should never be printed in workflow logs.",
      "correct": true,
      "explanation": "The Lab 7 instructions show passing secrets through the caller and explicitly warn not to print secret values in logs.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "match",
      "difficulty": "Advanced",
      "category": "Workflow Outputs",
      "source": "gh-action-7-reusable-workflows/README.md",
      "prompt": "Match each output expression to its level in the Lab 7 output chain:",
      "pairs": [
        {
          "left": "`steps.result.outputs.test-result`",
          "right": "Step output"
        },
        {
          "left": "`jobs.test.outputs.test-result`",
          "right": "Reusable job output"
        },
        {
          "left": "`on.workflow_call.outputs.test-result`",
          "right": "Reusable workflow output"
        },
        {
          "left": "`needs.test.outputs.test-result`",
          "right": "Caller job output"
        }
      ],
      "explanation": "The output is exposed successively from a step to its job, from the reusable workflow to its caller, and then read by a dependent caller job.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Workflow Reuse",
      "source": "gh-action-7-reusable-workflows/README.md",
      "prompt": "What is the main benefit of having multiple caller workflows use the same reusable workflow?",
      "options": [
        "They share one implementation while each caller can provide different inputs",
        "Each caller gets a separate copy of the reusable workflow automatically",
        "Callers no longer need to declare permissions",
        "The reusable workflow runs without a caller"
      ],
      "correct": 0,
      "explanation": "Multiple callers can share the same job implementation and provide different values, such as different Node.js versions.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "command",
      "difficulty": "Easy",
      "category": "GitHub CLI",
      "source": "gh-action-7-reusable-workflows/README.md",
      "prompt": "Write the command that manually starts `gh-action-7-reusable-workflows.yml` on `main`.",
      "placeholder": "gh workflow run ...",
      "acceptedAnswers": [
        "gh workflow run gh-action-7-reusable-workflows.yml --ref main"
      ],
      "canonicalAnswer": "gh workflow run gh-action-7-reusable-workflows.yml --ref main",
      "explanation": "The caller workflow supports manual dispatch; `--ref main` selects the branch used for the run.",
      "assessmentArea": "repo-recall"
    }
  ]
});
