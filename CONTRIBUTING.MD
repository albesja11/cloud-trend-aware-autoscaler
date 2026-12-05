# Contributing

`main` is protected. Nobody pushes to it directly. Every change goes through a pull request, and CI must pass before it can be merged.

## Workflow

1. **One branch per item.** Start from an up-to-date `main` and name the branch after the item:
   ```
   git checkout main
   git pull
   git checkout -b CORE-2-controller-loop
   ```
2. **Commit and push** your branch:
   ```
   git push -u origin CORE-2-controller-loop
   ```
3. **Open a pull request** into `main`. The title must start with the item ID:
   `CORE-2: controller loop`
4. **Wait for CI** (the `test` and `build` checks) to go green. If it fails, fix it on the same branch and push again.
5. **Merge**, then delete the branch.

## Rules

- Keep each pull request to one item. If you find something unrelated, give it its own item and branch.
- Run `pytest -v` locally before pushing.
- Never commit secrets (AWS keys, `.env` files, kubeconfigs).
