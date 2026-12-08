window.Quiz.questionData.push({
  "id": "matrix-builds",
  "title": "Matrix builds",
  "short": "Matrix builds",
  "description": "Matrix combinations, include and exclude, fail-fast, and parallel execution.",
  "questions": [
    {
      "type": "mcq",
      "difficulty": "Easy",
      "category": "Matrix Basics",
      "source": ".github/workflows/gh-action-6-matrix-builds.yml",
      "prompt": "How many jobs does the Lab 6 matrix create?",
      "options": [
        "2",
        "4",
        "6",
        "8"
      ],
      "correct": 1,
      "explanation": "The matrix combines 2 Node.js versions with 2 operating systems: 2 x 2 = 4 jobs.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "match",
      "difficulty": "Intermediate",
      "category": "Matrix Variables",
      "source": ".github/workflows/gh-action-6-matrix-builds.yml",
      "prompt": "Match each matrix expression to where it is used in Lab 6:",
      "pairs": [
        {
          "left": "`${{ matrix.node-version }}`",
          "right": "Passes the assigned Node.js version to setup-node"
        },
        {
          "left": "`${{ matrix.os }}`",
          "right": "Selects the runner operating system"
        },
        {
          "left": "`${{ runner.os }}`",
          "right": "Does not represent a matrix variable in Lab 6"
        }
      ],
      "explanation": "`node-version` and `os` are matrix axes in Lab 6. `runner.os` is a runner context value and is not used in this matrix.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Include and Exclude",
      "source": "gh-action-6-matrix-builds/README.md",
      "prompt": "A matrix has Node.js 22 and 24 with Ubuntu and Windows. If Node 22 + Windows is excluded, how many jobs run?",
      "options": [
        "2",
        "3",
        "4",
        "5"
      ],
      "correct": 1,
      "explanation": "The original 4 combinations lose one excluded combination, leaving 3 jobs.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Include and Exclude",
      "source": "gh-action-6-matrix-builds/README.md",
      "prompt": "What does `include` do in a matrix strategy?",
      "options": [
        "Adds or expands configurations in the generated matrix",
        "Replaces every runner with a Windows runner",
        "Disables every matrix job",
        "Deletes matching configurations from the matrix"
      ],
      "correct": 0,
      "explanation": "`include` adds configurations to the matrix; `exclude` removes matching combinations.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "tf",
      "difficulty": "Intermediate",
      "category": "Fail-Fast",
      "source": "gh-action-6-matrix-builds/README.md",
      "prompt": "By default, a matrix strategy uses `fail-fast: true`, so one failed matrix job can cancel other queued or in-progress jobs.",
      "correct": true,
      "explanation": "Matrix strategies enable fail-fast behavior by default. Setting `fail-fast: false` allows the remaining matrix jobs to continue.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "tf",
      "difficulty": "Intermediate",
      "category": "Parallel Execution",
      "source": "gh-action-6-matrix-builds/README.md",
      "prompt": "Setting `max-parallel: 1` allows multiple matrix jobs to run on runners at the same time.",
      "correct": false,
      "explanation": "`max-parallel: 1` limits the strategy to one running matrix job at a time.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "command",
      "difficulty": "Easy",
      "category": "GitHub CLI",
      "source": "gh-action-6-matrix-builds/README.md",
      "prompt": "Write the command that manually starts `gh-action-6-matrix-builds.yml` on `main`.",
      "placeholder": "gh workflow run ...",
      "acceptedAnswers": [
        "gh workflow run gh-action-6-matrix-builds.yml --ref main"
      ],
      "canonicalAnswer": "gh workflow run gh-action-6-matrix-builds.yml --ref main",
      "explanation": "The lab workflow supports manual dispatch, and `--ref main` selects the branch used to run it.",
      "assessmentArea": "repo-recall"
    },
    {
      "type": "artifact",
      "difficulty": "Advanced",
      "category": "Workflow Authoring",
      "source": ".github/workflows/gh-action-6-matrix-builds.yml",
      "prompt": "Write a matrix job that tests Node.js 22 and 24 on Ubuntu and Windows, with Windows as `runs-on`, and label the job using both matrix values.",
      "checks": [
        {
          "label": "Matrix strategy",
          "pattern": "strategy:"
        },
        {
          "label": "Matrix declaration",
          "pattern": "matrix:"
        },
        {
          "label": "Node.js versions",
          "pattern": "node-version:\\s*\\[?[^\\n]*22[^\\n]*24|node-version:"
        },
        {
          "label": "Operating systems",
          "pattern": "os:\\s*\\[?[^\\n]*(ubuntu-latest)[^\\n]*(windows-latest)|os:"
        },
        {
          "label": "Dynamic runner",
          "pattern": "runs-on:\\s*\\$\\{\\{\\s*matrix\\.os\\s*\\}\\}"
        },
        {
          "label": "Dynamic Node.js setup",
          "pattern": "node-version:\\s*\\$\\{\\{\\s*matrix\\.node-version\\s*\\}\\}"
        }
      ],
      "canonicalAnswer": "jobs:\n  test:\n    name: Test (Node ${{ matrix.node-version }} - ${{ matrix.os }})\n    runs-on: ${{ matrix.os }}\n    strategy:\n      matrix:\n        node-version: [22, 24]\n        os: [ubuntu-latest, windows-latest]\n    steps:\n      - uses: actions/checkout@v6\n      - uses: actions/setup-node@v6\n        with:\n          node-version: ${{ matrix.node-version }}\n      - run: npm test",
      "explanation": "A matrix strategy creates a job for every valid combination of `node-version` and `os`; both fields can be referenced through `matrix` expressions.",
      "assessmentArea": "artifact-application"
    }
  ]
});
