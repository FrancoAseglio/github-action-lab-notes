window.Quiz.questionData.push({
  "id": "docker-containers",
  "title": "Docker containers",
  "short": "Docker containers",
  "description": "Job containers, runner environments, service containers, health checks, and container networking.",
  "questions": [
    {
      "type": "mcq",
      "difficulty": "Easy",
      "category": "Runners and Containers",
      "source": ".github/workflows/gh-action-10-docker-containers.yml",
      "prompt": "In Lab 10, what does `runs-on: ubuntu-latest` select for `container-job`?",
      "options": [
        "The runner machine that orchestrates the job and starts its containers",
        "The Docker image used by the job's steps",
        "The Redis service container",
        "The Node.js version installed by npm"
      ],
      "correct": 0,
      "explanation": "`runs-on` selects the runner machine. The separate `container.image` setting chooses the environment where the job's steps execute.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "tf",
      "difficulty": "Intermediate",
      "category": "Runners and Containers",
      "source": "gh-action-10-docker-containers/README.md",
      "prompt": "Adding `container: image: node:22` means the job no longer uses a GitHub-hosted runner.",
      "correct": false,
      "explanation": "The runner still orchestrates the job. The container supplies the job's step environment and shares the host's Linux kernel.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "mcq",
      "difficulty": "Easy",
      "category": "Service Containers",
      "source": ".github/workflows/gh-action-10-docker-containers.yml",
      "prompt": "How does Lab 10 provide Redis to `container-job`?",
      "options": [
        "GitHub Actions starts a service container from the `redis:7-alpine` image",
        "The workflow installs Redis into the `node:22` image with npm",
        "The runner starts Redis with a shell command in the job",
        "The Redis service is included in the repository checkout"
      ],
      "correct": 0,
      "explanation": "The `services.redis.image` setting tells GitHub Actions to start a separate Redis service container. The lab doesn't install Redis as a project dependency.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "match",
      "difficulty": "Intermediate",
      "category": "Workflow Configuration",
      "source": ".github/workflows/gh-action-10-docker-containers.yml",
      "prompt": "Match each Lab 10 setting or label to its role:",
      "pairs": [
        {
          "left": "`runs-on`",
          "right": "Selects the runner machine"
        },
        {
          "left": "`container.image`",
          "right": "Selects the job's step environment"
        },
        {
          "left": "`services.redis`",
          "right": "Starts a Redis service container"
        },
        {
          "left": "Service label `redis`",
          "right": "Hostname used by the job container"
        }
      ],
      "explanation": "The runner, job container and service container have distinct roles. For a container job, the service label is available as a hostname on the shared Docker network.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Service Networking",
      "source": "gh-action-10-docker-containers/README.md",
      "prompt": "Why can the Lab 10 job connect to Redis at `redis:6379` without publishing a port?",
      "options": [
        "The job and service containers share a Docker network, where `redis` resolves to the service",
        "All GitHub-hosted runners expose port 6379 publicly",
        "The Redis image installs a client into the job container",
        "The `container` setting automatically maps every service port"
      ],
      "correct": 0,
      "explanation": "Container jobs and their service containers share a Docker network. The service label provides DNS discovery between them, so a host port mapping isn't needed.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Service Readiness",
      "source": ".github/workflows/gh-action-10-docker-containers.yml",
      "prompt": "What is the purpose of the Redis health-check options in the workflow?",
      "options": [
        "To let GitHub Actions wait until Redis reports healthy before starting job steps",
        "To install `redis-cli` into the Node.js job container",
        "To expose Redis to the public internet",
        "To run the project's Node.js tests inside Redis"
      ],
      "correct": 0,
      "explanation": "Docker runs `redis-cli ping` as the service health check. GitHub Actions waits for the service to become healthy before the job's steps run.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "mcq",
      "difficulty": "Easy",
      "category": "Redis Connection",
      "source": ".github/workflows/gh-action-10-docker-containers.yml",
      "prompt": "What response does the `Connect to Redis service` step expect after sending `PING`?",
      "options": [
        "`+PONG`",
        "`200 OK`",
        "`true`",
        "No response; `PING` only checks DNS"
      ],
      "correct": 0,
      "explanation": "The step opens a TCP connection using Node's built-in `net` module, sends Redis the `PING` command and prints its `+PONG` response.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "tf",
      "difficulty": "Intermediate",
      "category": "Service Networking",
      "source": "gh-action-10-docker-containers/README.md",
      "prompt": "A job running directly on the runner can reach a service container through `localhost` when the service port is published.",
      "correct": true,
      "explanation": "Host-runner jobs use a published service port and connect through `localhost`; container jobs can use the service label on their shared Docker network.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "command",
      "difficulty": "Easy",
      "category": "GitHub CLI",
      "source": "gh-action-10-docker-containers/README.md",
      "prompt": "Write the command that manually starts `gh-action-10-docker-containers.yml` on `main`.",
      "placeholder": "gh workflow run ...",
      "acceptedAnswers": [
        "gh workflow run gh-action-10-docker-containers.yml --ref main"
      ],
      "canonicalAnswer": "gh workflow run gh-action-10-docker-containers.yml --ref main",
      "explanation": "The workflow supports `workflow_dispatch`; `--ref main` selects the branch for the run.",
      "assessmentArea": "repo-recall"
    }
  ]
});
