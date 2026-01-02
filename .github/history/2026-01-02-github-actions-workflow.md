# 2026-01-02 - GitHub Actions CI/CD Workflow

**What was done:**

1. **Created GitHub Actions workflow** (`.github/workflows/test-coverage.yml`):
   - Triggers on PRs to `main` and pushes to `main`
   - Runs linting and tests with coverage
   - Generates JSON coverage report for machine parsing

2. **PR Coverage Comments**:
   - Posts a formatted coverage report as a PR comment
   - Updates existing comment on subsequent pushes (doesn't spam)
   - Shows coverage percentages with visual indicators (🟢/🟡/🔴)
   - Displays covered vs total for each metric

3. **Coverage Comparison**:
   - Caches `main` branch coverage after each merge
   - Compares PR coverage against cached `main` baseline
   - Shows diff with directional indicators (📈/📉/➡️)
   - Gracefully handles missing baseline (first-time setup)

4. **Coverage Thresholds**:
   - Fails the workflow if line coverage drops below 80%
   - Uploads coverage artifacts for historical tracking (90-day retention)

5. **Updated `test:coverage` script**:
   - Added `--reporter=json-summary` to generate `coverage/coverage-summary.json`
   - Enables machine-readable coverage data for CI/CD

**New files:**
- `.github/workflows/test-coverage.yml` - GitHub Actions workflow

**Modified files:**
- `package.json` - Updated `test:coverage` script to include JSON reporter

**Workflow triggers:**
- `pull_request` to `main` branch - Runs tests, posts coverage comment
- `push` to `main` branch - Runs tests, caches coverage as baseline

**Coverage comment format:**
```
## 📊 Code Coverage Report

| Metric | Coverage | vs Main |
|--------|----------|---------|
| 🟢 Statements | 100.00% | ±0.00% ➡️ |
| 🟢 Branches | 100.00% | +2.50% 📈 |
| 🟢 Functions | 100.00% | ±0.00% ➡️ |
| 🟢 Lines | 100.00% | ±0.00% ➡️ |
```

**Why:**
- Provides visibility into code coverage changes for every PR
- Encourages maintaining high test coverage
- Makes coverage regressions immediately obvious
- Tracks coverage progress over time via cached baselines

