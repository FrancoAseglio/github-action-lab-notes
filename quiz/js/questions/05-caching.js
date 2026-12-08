window.Quiz.questionData.push({
  "id": "caching",
  "title": "Dependency caching",
  "short": "Caching",
  "description": "Cache paths, keys, hits, misses, and npm installation.",
  "questions": [
    {
      "type": "mcq",
      "difficulty": "Easy",
      "category": "Cache Basics",
      "source": ".github/workflows/gh-action-5-caching.yml",
      "prompt": "Which directory does the Lab 5 workflow cache?",
      "options": [
        "`~/.npm`",
        "`node_modules/`",
        "`/usr/local/bin`",
        "The entire runner workspace"
      ],
      "correct": 0,
      "explanation": "The workflow caches npm's local download directory, `~/.npm`. It does not cache `node_modules/`.",
      "assessmentArea": "repo-recall"
    },
    {
      "type": "tf",
      "difficulty": "Intermediate",
      "category": "Cache Basics",
      "source": "gh-action-5-caching/README.md",
      "prompt": "When the cache is restored, the Lab 5 workflow skips `npm ci` because `node_modules/` is already cached.",
      "correct": false,
      "explanation": "The cache contains npm's downloaded package data, not the installed `node_modules/` tree. `npm ci` still installs dependencies on each run and can reuse cached downloads.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "match",
      "difficulty": "Intermediate",
      "category": "Cache Keys",
      "source": ".github/workflows/gh-action-5-caching.yml",
      "prompt": "Match each part of the Lab 5 cache key to its purpose:",
      "pairs": [
        {
          "left": "`npm`",
          "right": "Identifies the cache as related to npm"
        },
        {
          "left": "`${{ runner.os }}`",
          "right": "Separates cache entries by operating system"
        },
        {
          "left": "`${{ hashFiles('gh-action-5-caching/package-lock.json') }}`",
          "right": "Changes the key when the lockfile content changes"
        }
      ],
      "explanation": "The combined key scopes cache entries to npm, the runner operating system, and the dependency lockfile contents.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Cache Invalidation",
      "source": "gh-action-5-caching/README.md",
      "prompt": "What normally happens after `package-lock.json` changes?",
      "options": [
        "Its hash changes, producing a different cache key and typically a cache miss",
        "GitHub edits the lockfile back to its previous contents",
        "The existing cache is updated in place regardless of its key",
        "The workflow skips dependency installation"
      ],
      "correct": 0,
      "explanation": "The lockfile hash is part of the key. A changed lockfile produces a new key, so GitHub cannot restore the old exact cache; a new cache can be saved after a successful job.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Cache Lifecycle",
      "source": ".github/workflows/gh-action-5-caching.yml",
      "prompt": "What is the expected outcome on the first successful run when no matching cache exists?",
      "options": [
        "A cache miss, dependency installation, and then a cache save",
        "A cache hit because GitHub preloads every project's dependencies",
        "The job fails before `npm ci` can run",
        "The workflow automatically commits a new lockfile"
      ],
      "correct": 0,
      "explanation": "With no matching key, no cache is restored. The workflow runs `npm ci`; after a successful job, `actions/cache` can save the configured path for future runs.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "command",
      "difficulty": "Easy",
      "category": "GitHub CLI",
      "source": "gh-action-5-caching/README.md",
      "prompt": "Write the Lab 5 command that manually starts `gh-action-5-caching.yml` on `main`.",
      "placeholder": "gh workflow run ...",
      "acceptedAnswers": [
        "gh workflow run gh-action-5-caching.yml --ref main"
      ],
      "canonicalAnswer": "gh workflow run gh-action-5-caching.yml --ref main",
      "explanation": "The lab workflow supports manual dispatch. This command queues it against the `main` ref.",
      "assessmentArea": "repo-recall"
    }
  ]
});
