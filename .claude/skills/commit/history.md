# Rewriting unpushed history

Loaded by the `commit` skill when a change is folded into an earlier commit, or when unpushed commits need cleaning up. Interactive git is unavailable: every recipe below is non-interactive.

## Scope and consent

- Only unpushed commits (`origin/main..HEAD`, local `main` included) are rewritten. Anything on `origin/main` stays as it is: `main` is never force-pushed.
- Every rewrite is proposed with `AskUserQuestion` and done only after approval.
- Before any rebase, note the current tip (`git rev-parse HEAD`) so the old state can be restored with `git reset --hard <tip>` if something goes wrong, and say so in the report.

## Fold a touch-up

Target is `HEAD`:

```bash
git add -- <paths>     # or git apply --cached <patch>
git commit --amend --no-edit
```

Target is older:

```bash
git add -- <paths>
git commit --fixup=<target-sha>
GIT_SEQUENCE_EDITOR=: git rebase --autosquash --autostash <target-sha>~1
```

`GIT_SEQUENCE_EDITOR=:` accepts the autosquash todo list as generated. On conflict: resolve, `git add`, `GIT_EDITOR=true git rebase --continue`; if it cannot be resolved cleanly, `git rebase --abort` and offer a separate commit instead.

## Clean up existing commits

During the survey, look at `origin/main..HEAD` for: non-Conventional messages, vague subjects (`wip`, `fix stuff`), commits mixing concerns, touch-up commits that belong in an earlier one, and an order where a commit depends on a later one. When any is found, propose one cleaned-up history (old list → new list in `preview`) with options "Rewrite as proposed (Recommended)" and "Keep as is".

Recipes, all on top of `base=$(git merge-base origin/main HEAD)`:

- **Reword `HEAD`**: `git commit --amend -F- <<'EOF' ... EOF`.
- **Anything else** (reword an older commit, squash, reorder, split): rebuild the unpushed range.

  ```bash
  tip=$(git rev-parse HEAD)
  git reset --soft "$base"      # all unpushed changes now staged, nothing lost
  git reset                      # unstage, keep the working tree
  ```

  Then commit again following steps 3 to 6 of the skill, in the new order. Compare `git diff "$tip" HEAD` (must be empty) before declaring done.

The rewrite is done when `git diff <old tip> HEAD` is empty and `git log --oneline origin/main..HEAD` matches the approved list.
