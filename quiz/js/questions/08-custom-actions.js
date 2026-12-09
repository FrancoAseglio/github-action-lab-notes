window.Quiz.questionData.push({
  "id": "custom-actions",
  "title": "Custom actions",
  "short": "Custom actions",
  "description": "Composite and JavaScript actions, metadata, inputs, local references, and reuse.",
  "questions": [
    {
      "type": "mcq",
      "difficulty": "Easy",
      "category": "Workflows and Actions",
      "source": "gh-action-8-custom-actions/README.md",
      "prompt": "What does a workflow define, compared with an action?",
      "options": [
        "A workflow defines an automated process; an action is a reusable unit executed as a job step",
        "A workflow is a reusable step; an action defines repository event triggers",
        "Workflows and actions both define runners and jobs",
        "An action starts workflows, but cannot run inside a workflow"
      ],
      "correct": 0,
      "explanation": "A workflow describes the event-triggered automation, including jobs and steps. An action packages reusable functionality that a workflow step can invoke.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Reuse Boundaries",
      "source": "gh-action-8-custom-actions/README.md",
      "prompt": "Which is the key difference between a reusable workflow and a custom action?",
      "options": [
        "A reusable workflow reuses jobs and pipeline logic; a custom action reuses steps and operations",
        "A reusable workflow runs at step level; a custom action runs at job level",
        "A custom action defines runners, while a reusable workflow cannot",
        "Reusable workflows cannot accept inputs"
      ],
      "correct": 0,
      "explanation": "Reusable workflows operate at the job level and can define jobs and runners. Custom actions run as steps within a job managed by their caller.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "mcq",
      "difficulty": "Easy",
      "category": "Composite Actions",
      "source": ".github/actions/run-node-tests/action.yml",
      "prompt": "Which metadata value identifies the Lab 8 action as a composite action?",
      "options": [
        "`runs.using: composite`",
        "`on: workflow_call`",
        "`jobs.test: composite`",
        "`steps.using: composite`"
      ],
      "correct": 0,
      "explanation": "The action metadata declares `runs.using: composite`, indicating that it packages workflow steps into a composite action.",
      "assessmentArea": "repo-recall"
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Local Actions",
      "source": ".github/workflows/gh-action-8-custom-actions.yml",
      "prompt": "How does the Lab 8 workflow call its local composite action?",
      "options": [
        "A step uses `./.github/actions/run-node-tests`",
        "A job uses `./.github/actions/run-node-tests`",
        "A step runs `npm run ./.github/actions/run-node-tests`",
        "The workflow declares `workflow_call` with the action path"
      ],
      "correct": 0,
      "explanation": "Custom actions are used at step level. The workflow references the repository-local action with `uses: ./.github/actions/run-node-tests`.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "tf",
      "difficulty": "Intermediate",
      "category": "Caller Prerequisites",
      "source": "gh-action-8-custom-actions/README.md",
      "prompt": "The Lab 8 composite action checks out the repository source code automatically before running tests.",
      "correct": false,
      "explanation": "The caller workflow must check out the repository first. The composite action assumes the source files are already available and does not perform checkout.",
      "assessmentArea": "repo-recall"
    },
    {
      "type": "match",
      "difficulty": "Intermediate",
      "category": "Action Inputs",
      "source": ".github/actions/run-node-tests/action.yml",
      "prompt": "Match each Lab 8 input configuration to its role:",
      "pairs": [
        {
          "left": "`inputs.node-version`",
          "right": "Declares the input accepted by the action"
        },
        {
          "left": "`required: true`",
          "right": "Marks the input as required"
        },
        {
          "left": "`${{ inputs.node-version }}`",
          "right": "Reads the supplied version in the action's setup step"
        }
      ],
      "explanation": "The action declares `node-version` under `inputs` and reads the caller-provided value from the `inputs` context in its setup-node step.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Caller Inputs",
      "source": ".github/workflows/gh-action-8-custom-actions.yml",
      "prompt": "How does the Lab 8 caller provide the Node.js version to the composite action?",
      "options": [
        "With a `with.node-version` value on the action step",
        "With a job-level `workflow_call.inputs` declaration",
        "By setting the action's `runs.using` value",
        "By adding `node-version` to the workflow trigger"
      ],
      "correct": 0,
      "explanation": "The caller passes action inputs through `with` on the step that uses the action. Lab 8 passes `node-version: '22'`.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "JavaScript Actions",
      "source": ".github/actions/greet/action.yml",
      "prompt": "What does `runs.using: node24` specify for the JavaScript action?",
      "options": [
        "The Node.js runtime used to execute the action",
        "The Node.js version installed for every later workflow step",
        "The version of the JavaScript action metadata format",
        "The Node.js version required by the caller's repository"
      ],
      "correct": 0,
      "explanation": "`runs.using` selects the runtime that executes the JavaScript action; it does not set the Node.js version for the caller's other steps.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "command",
      "difficulty": "Easy",
      "category": "GitHub CLI",
      "source": "gh-action-8-custom-actions/README.md",
      "prompt": "Write the command that manually starts `gh-action-8-custom-actions.yml` on `main`.",
      "placeholder": "gh workflow run ...",
      "acceptedAnswers": [
        "gh workflow run gh-action-8-custom-actions.yml --ref main"
      ],
      "canonicalAnswer": "gh workflow run gh-action-8-custom-actions.yml --ref main",
      "explanation": "The Lab 8 workflow supports manual dispatch; `--ref main` selects the branch used for the run.",
      "assessmentArea": "repo-recall"
    }
  ]
});
