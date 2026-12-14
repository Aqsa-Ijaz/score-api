# Score API

A small JavaScript API with a GitLab CI/CD pipeline that tests the code,
builds a Docker image, and verifies the API in Kubernetes.

## What the API does

`POST /results` accepts `{"passed":8,"total":10}` and returns `{"percentage":80}`.
`GET /health` lets Kubernetes check when the API is ready to receive traffic.

## How the pipeline works

| GitLab job | What it verifies |
| --- | --- |
| `test` | Runs Node.js unit tests for a valid score and an invalid score. |
| `docker_build` | Builds the image, runs the tests inside it, checks `/health`, and publishes the image to the GitLab Container Registry with the commit ID as its tag. |
| `kubernetes_test` | Creates a temporary Kubernetes cluster, deploys that commit’s image, and sends a request through the Kubernetes Service. The job passes when 8 out of 10 returns 80. |

[View pipeline runs](https://gitlab.com/aq-group4365750/score1-api/-/pipelines)

## A deployment issue I fixed

The Kubernetes job reported `services "score-api" not found`.
The job log showed that the health check started before the pipeline created
the Service. I moved Service creation ahead of the check, waited for the
Deployment to become ready, and verified the fix with a successful API request.

## Run locally

Run `node --test` to execute the tests.
Run `node server.js` to start the API, then open http://127.0.0.1:3000/health.