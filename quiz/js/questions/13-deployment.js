window.Quiz.questionData.push({
  "id": "deployment",
  "title": "Continuous deployment",
  "short": "Deployment",
  "description": "GitHub Environments, deployment protection, artifact promotion, and deployment dependencies.",
  "questions": [
    {
      "type": "tf",
      "difficulty": "Easy",
      "category": "Continuous Deployment",
      "source": "gh-action-13-deployment/README.md",
      "prompt": "Continuous Deployment in Lab 13 means automatically deploying validated code after the required checks succeed.",
      "correct": true,
      "explanation": "CD extends the CI pipeline by deploying a successful build to staging and, after approval, production.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "mcq",
      "difficulty": "Easy",
      "category": "GitHub Environments",
      "source": ".github/workflows/gh-action-13-deployment.yml",
      "prompt": "Which workflow property associates a deployment job with a GitHub Environment?",
      "options": [
        "`environment`",
        "`env`",
        "`vars`",
        "`needs`"
      ],
      "correct": 0,
      "explanation": "`environment: staging` or `environment: production` associates the job with the named GitHub Environment.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "match",
      "difficulty": "Intermediate",
      "category": "Deployment Configuration",
      "source": "gh-action-13-deployment/README.md",
      "prompt": "Match each Lab 13 deployment concept to its purpose:",
      "pairs": [
        {
          "left": "Environment variable",
          "right": "Provides environment-specific values through `vars`"
        },
        {
          "left": "Required reviewers",
          "right": "Pause production until authorized approval"
        },
        {
          "left": "Workflow artifact",
          "right": "Shares the same build between deployment jobs"
        },
        {
          "left": "Composite action",
          "right": "Reuses deployment target validation logic"
        }
      ],
      "explanation": "GitHub Environments control configuration and protections, artifacts promote one build across environments, and composite actions package reusable steps.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Job Dependencies",
      "source": ".github/workflows/gh-action-13-deployment.yml",
      "prompt": "Which job dependency and condition ensure that production deploys only after staging succeeds on `main`?",
      "options": [
        "`needs: deploy-staging` with `if: github.ref == 'refs/heads/main'`",
        "`needs: validate` with `if: github.event_name == 'pull_request'`",
        "`needs: deploy-production` with no branch condition",
        "`needs: []` with `if: github.ref == 'refs/heads/staging'`"
      ],
      "correct": 0,
      "explanation": "The production job waits for `deploy-staging`, and the Lab 13 branch condition permits deployment jobs only on `main`.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "tf",
      "difficulty": "Intermediate",
      "category": "Artifact Promotion",
      "source": ".github/workflows/gh-action-13-deployment.yml",
      "prompt": "Lab 13 rebuilds the application separately in the staging and production jobs.",
      "correct": false,
      "explanation": "`validate` builds once and uploads `application-build`; both deployment jobs download that same artifact.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Environment Variables",
      "source": ".github/workflows/gh-action-13-deployment.yml",
      "prompt": "How does the workflow read the `DEPLOY_TARGET` value configured in a GitHub Environment?",
      "options": [
        "Through `${{ vars.DEPLOY_TARGET }}`",
        "Through `${{ secrets.DEPLOY_TARGET }}`",
        "Through `${{ github.env.DEPLOY_TARGET }}`",
        "Through `${{ runner.env.DEPLOY_TARGET }}`"
      ],
      "correct": 0,
      "explanation": "Environment variables are accessed through the `vars` context. The workflow also assigns the value to shell `env` when needed.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "mcq",
      "difficulty": "Advanced",
      "category": "Composite Actions",
      "source": ".github/actions/verify-deployment-target/action.yml",
      "prompt": "Why must each deployment job check out the repository before using `./.github/actions/verify-deployment-target`?",
      "options": [
        "The local composite action must exist in the runner's checked-out workspace",
        "Composite actions can only read files from the repository, never workflow inputs",
        "GitHub downloads local actions only after an environment approval",
        "The `checkout` step converts the action into a Docker container"
      ],
      "correct": 0,
      "explanation": "A local action reference is resolved from the runner workspace, so the repository containing `action.yml` must be checked out first.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "tf",
      "difficulty": "Intermediate",
      "category": "Pull Request Behavior",
      "source": ".github/workflows/gh-action-13-deployment.yml",
      "prompt": "On a pull request, Lab 13 runs the validation job but skips both deployment jobs.",
      "correct": true,
      "explanation": "Both deployment jobs use `if: github.ref == 'refs/heads/main'`, which is false for pull request runs.",
      "assessmentArea": "repo-recall"
    },
    {
      "type": "command",
      "difficulty": "Easy",
      "category": "GitHub CLI",
      "source": "gh-action-13-deployment/README.md",
      "prompt": "Write the command that manually starts `gh-action-13-deployment.yml` on `main`.",
      "placeholder": "gh workflow run ...",
      "acceptedAnswers": [
        "gh workflow run gh-action-13-deployment.yml --ref main"
      ],
      "canonicalAnswer": "gh workflow run gh-action-13-deployment.yml --ref main",
      "explanation": "The workflow supports `workflow_dispatch`; `--ref main` selects the branch for the run.",
      "assessmentArea": "repo-recall"
    },
    {
      "type": "artifact",
      "difficulty": "Advanced",
      "category": "CD Workflow",
      "source": ".github/workflows/gh-action-13-deployment.yml",
      "prompt": "Write a job-level Lab 13 deployment setup that waits for validation, associates itself with `staging`, downloads the shared artifact, and verifies the environment target.",
      "checks": [
        {
          "label": "Waits for validation",
          "pattern": "needs:\\s*validate"
        },
        {
          "label": "Uses staging environment",
          "pattern": "environment:\\s*staging"
        },
        {
          "label": "Downloads the shared artifact",
          "pattern": "actions/download-artifact@v\\d+"
        },
        {
          "label": "Uses the expected artifact name",
          "pattern": "name:\\s*application-build"
        },
        {
          "label": "Uses the local composite action",
          "pattern": "uses:\\s*\\./\\.github/actions/verify-deployment-target"
        },
        {
          "label": "Passes the environment variable",
          "pattern": "\\$\\{\\{\\s*vars\\.DEPLOY_TARGET\\s*\\}\\}"
        }
      ],
      "canonicalAnswer": "deploy-staging:\n  runs-on: ubuntu-latest\n  needs: validate\n  if: github.ref == 'refs/heads/main'\n  environment: staging\n  steps:\n    - uses: actions/checkout@v6\n    - uses: actions/download-artifact@v8\n      with:\n        name: application-build\n        path: deployment\n    - uses: ./.github/actions/verify-deployment-target\n      with:\n        target: ${{ vars.DEPLOY_TARGET }}",
      "explanation": "The staging job waits for validation, uses the environment association, downloads the existing build artifact, and calls the local composite action with the environment variable.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Deployment Concurrency",
      "source": ".github/workflows/gh-action-13-deployment.yml",
      "prompt": "In Lab 13, a staging deployment is running when two newer workflow runs reach `deploy-staging`. With `concurrency.group: deploy-staging` and `cancel-in-progress: false`, what happens?",
      "options": [
        "The running deployment finishes; the older pending run is cancelled and only the newest one waits",
        "All three deployments run in parallel",
        "The running deployment is cancelled immediately",
        "Both newer runs wait and then deploy one after the other"
      ],
      "correct": 0,
      "explanation": "A concurrency group allows one running job and at most one pending job. `cancel-in-progress: false` protects the running deployment, and a newer pending job replaces an older pending one.",
      "assessmentArea": "artifact-application"
    }
  ]
});
