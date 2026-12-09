# GH Action 10 - Docker Containers

## Objective

Understand how a GitHub Actions job can run its steps inside a Docker container, and how that job can use a separate service container.

## Topics

- Runners and job containers.
- Docker images and tags.
- Job environment and workspace.
- Service containers and networking.
- Container health checks.

## Why Use a Job Container?

`runs-on` chooses the runner machine that GitHub Actions uses to orchestrate a job.   
By default, the job's `run` steps execute in that runner's environment.    
Adding `container` selects a Docker image for the job's step environment:

```yaml
jobs:
  container-job:
    runs-on: ubuntu-latest
    container:
      image: node:22
```

The runner is still an Ubuntu machine; the job's steps now execute inside the `node:22` container.    
The image supplies its own user-space tools and Node.js runtime, but shares the runner host's Linux kernel.    
A container is isolated from the host, but is not a separate virtual machine.

The image tag is part of the environment choice. `node:22` selects the Node.js 22 image line;    
a different tag can provide another runtime or operating-system base.    
Tags such as `22` can be updated by their publisher, so they don't necessarily pin an exact patch release.

## Compare the Two Jobs

This workflow runs the same project in two environments:

| Job | Step environment | What to notice |
|---|---|---|
| `default-runner` | Ubuntu runner | Uses Node.js and npm available on the runner. |
| `container-job` | `node:22` image on an Ubuntu runner | Uses the runtime and tools provided by that image. |

Each job checks out the repository, prints environment information, installs the project dependencies, and runs its tests.    
The `LAB_EXECUTION_ENVIRONMENT` variable labels the two paths in the logs.     
The Node.js version output shows which runtime each path actually uses;     
runner-provided versions can change over time, so don't assume the two versions will always differ.

The checkout step makes the repository workspace available to subsequent steps, including steps in the job container.    
Each job has its own workspace;    
files are not shared between these two jobs unless you explicitly pass them between jobs, for example with artifacts.

## How the Redis Service Works

`container-job` also declares a service:

```yaml
services:
  redis:
    image: redis:7-alpine
```

This asks GitHub Actions to pull the `redis:7-alpine` image when needed and start a separate Redis container for the job.     
You don't install Redis on the runner, add it to `package.json`, or start it with a shell command.    
The service container runs alongside the job container and is removed when the job finishes.

Because the job itself runs in a container, GitHub Actions connects the job and service containers to a shared Docker network.    
The service label `redis` becomes a hostname on that network, so the job can reach Redis at `redis:6379`.    
No `ports` mapping is needed for communication between these two containers.

The workflow configures a health check under `services.redis.options`:

```yaml
--health-cmd "redis-cli ping"
--health-interval 10s
--health-timeout 5s
--health-retries 5
```

Docker runs `redis-cli ping` inside the Redis service container.    
GitHub Actions waits for the service to become healthy before starting the job steps.   
This avoids trying to connect while Redis is still starting.

### The Connection Step

The `Connect to Redis service` step uses Node.js's built-in `net` module, so it needs no Redis client package:

```javascript
const net = require('node:net');

const socket = net.createConnection({ host: 'redis', port: 6379 });
socket.on('connect', () => socket.write('PING\r\n'));
```

The code opens a TCP connection using the service hostname and default Redis port, then sends the Redis `PING` command.    
Redis responds with `+PONG`; the step prints the response and closes the connection.    
If the connection fails, the error handler marks the step as failed.

For a job that runs directly on the runner instead of in a job container,    
service containers are reached through `localhost` and a port published with `services.<service>.ports`.    
That is a different networking setup from this lab's container-to-container hostname.

## Experiments

### 1. Compare Runner and Container Environments

Inspect `.github/workflows/gh-action-10-docker-containers.yml`.

- Find the `runs-on` and `container` settings for each job.
- Compare `LAB_EXECUTION_ENVIRONMENT`, Node.js and npm output.
- Notice that both jobs run the same tests, but their Node.js runtime is provided differently.
- Check the workflow logs to see which job ran each step.

### 2. Change the Container Image

Change the `container-job` image from `node:22` to another Node image tag, then run the workflow again.

- Observe the Node.js and npm versions.
- Notice that `default-runner` is unchanged.
- Restore `node:22` when finished.

### 3. Observe Service Startup and Networking

- Find `services.redis` and identify its image, hostname and health-check options.
- In the run logs, confirm the Redis connection step prints `Redis response: +PONG`.
- Change the connection hostname from `redis` to an invalid name and rerun the workflow.
- Observe the connection failure, then restore `redis`.

The hostname experiment demonstrates that the service label is how the job container locates Redis on the shared network.

### 4. Try a Host-Runner Service Connection

As a separate experiment, add a Redis service to `default-runner` and publish its port:

```yaml
services:
  redis:
    image: redis:7-alpine
    ports:
      - 6379:6379
```

Copy the connection step into `default-runner` and change its hostname to `localhost`.    
Compare this with the container job, which uses the service label and does not need a published port.    
Remove the temporary service configuration and step when finished.

## Run the Workflow

The workflow runs on pushes to `main` and pull requests that change this lab or its workflow.    
It can also be started manually:

```bash
gh workflow run gh-action-10-docker-containers.yml --ref main
gh run list
gh run watch
```

## Expected Result

Understand that the runner orchestrates the job, while `container.image` provides the environment for its steps.    
Know how service containers are started from images, made ready with health checks, and reached over the job's network.
