window.Quiz.questionData.push({
  "id": "fundamentals",
  "title": "GitHub Actions fundamentals",
  "short": "Fundamentals",
  "description": "Workflows, events, jobs, runners, steps, and actions.",
  "questions": [
    {
      "type": "mcq",
      "difficulty": "Easy",
      "category": "Workflow Basics",
      "source": ".github/workflows/gh-action-0-hello-world.yml",
      "prompt": "Where must workflow definition files be stored for GitHub Actions to discover them?",
      "options": [
        "In the repository's `.github/workflows/` directory",
        "In any folder containing a README",
        "In the repository's `scripts/` directory",
        "In the repository root with a `.workflow` extension"
      ],
      "correct": 0,
      "explanation": "GitHub discovers workflow YAML files in `.github/workflows/`. The lab keeps its workflow definitions there and learning materials under their respective lab directories.",
      "assessmentArea": "repo-recall"
    },
    {
      "type": "match",
      "difficulty": "Easy",
      "category": "Workflow Basics",
      "source": "gh-action-0/README.md",
      "prompt": "Match each GitHub Actions building block with its role:",
      "pairs": [
        {
          "left": "Event",
          "right": "A repository activity that can start a workflow"
        },
        {
          "left": "Job",
          "right": "A group of steps executed on a runner"
        },
        {
          "left": "Runner",
          "right": "The machine or environment that executes a job"
        },
        {
          "left": "Step",
          "right": "An individual action or shell command in a job"
        },
        {
          "left": "Action",
          "right": "A reusable unit of workflow automation"
        }
      ],
      "explanation": "A workflow responds to events and contains jobs; each job runs on a runner and is made up of steps. A step can run a shell command or invoke a reusable action.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "tf",
      "difficulty": "Intermediate",
      "category": "Workflow Basics",
      "source": ".github/workflows/gh-action-0-hello-world.yml",
      "prompt": "The `run` key invokes a reusable action from a repository, while `uses` runs an inline shell command.",
      "correct": false,
      "explanation": "`uses` references an action such as `actions/checkout@v6`. `run` executes shell commands on the runner.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Runner Isolation",
      "source": "gh-action-3-jobs/README.md",
      "prompt": "When two jobs in a workflow run on separate GitHub-hosted runners, what should you assume about their workspaces?",
      "options": [
        "They are separate; files are not automatically shared between jobs",
        "They share one directory because they belong to the same workflow",
        "The second job always receives the first job's complete filesystem",
        "Only files with a `.yml` extension are shared"
      ],
      "correct": 0,
      "explanation": "Each job runs in its own runner environment. To share values, use job outputs; to transfer files, use workflow artifacts.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "command",
      "difficulty": "Easy",
      "category": "GitHub CLI",
      "source": "gh-action-0/README.md",
      "prompt": "Write the GitHub CLI command from Lab 0 that manually queues the hello-world workflow on `main`.",
      "placeholder": "gh workflow run ...",
      "acceptedAnswers": [
        "gh workflow run gh-action-0-hello-world.yml --ref main"
      ],
      "canonicalAnswer": "gh workflow run gh-action-0-hello-world.yml --ref main",
      "explanation": "`gh workflow run` dispatches a workflow that supports `workflow_dispatch`. The `--ref main` option selects the branch to run.",
      "assessmentArea": "repo-recall"
    },
    {
      "type": "artifact",
      "difficulty": "Advanced",
      "category": "Workflow Authoring",
      "source": ".github/workflows/gh-action-0-hello-world.yml",
      "prompt": "Write a minimal workflow named `Hello` that supports manual dispatch and has one Ubuntu job with a step that prints `Hello`.",
      "placeholder": "name: Hello\non:\n  workflow_dispatch:\n...",
      "checks": [
        {
          "label": "Names the workflow",
          "pattern": "^name:\\s*Hello\\s*$"
        },
        {
          "label": "Enables manual dispatch",
          "pattern": "^\\s+workflow_dispatch:\\s*$"
        },
        {
          "label": "Defines a job",
          "pattern": "^jobs:\\s*$"
        },
        {
          "label": "Uses an Ubuntu runner",
          "pattern": "^\\s+runs-on:\\s*ubuntu-latest\\s*$"
        },
        {
          "label": "Runs the Hello command",
          "pattern": "^\\s+run:\\s*echo Hello\\s*$"
        }
      ],
      "canonicalAnswer": "name: Hello\non:\n  workflow_dispatch:\njobs:\n  hello:\n    runs-on: ubuntu-latest\n    steps:\n      - name: Say hello\n        run: echo Hello",
      "explanation": "A workflow has a name, event triggers under `on`, and jobs under `jobs`. The job chooses a runner and defines steps; a `run` step executes a command.",
      "assessmentArea": "artifact-application"
    }
  ]
});
