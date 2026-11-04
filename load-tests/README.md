# Authentication login load test

This k6 scenario posts to `POST /api/v1/auth/login` and ramps through 10, 50, and 100 virtual users. It records k6's `http_reqs` (total requests), `http_reqs` rate (requests/second), `http_req_duration` (average, p95, p99), `http_req_failed` (HTTP failure rate), and the custom `login_success_rate` (successful login checks).

Credentials are supplied only through environment variables; do not put them in this file or a committed command file. In PowerShell, after confirming the backend is running:

```powershell
$env:TEST_EMAIL = 'your-test-account-email'
$env:TEST_PASSWORD = 'your-test-account-password'
k6 run --summary-export load-tests/results/login-summary.json load-tests/login-test.js
Remove-Item Env:TEST_EMAIL, Env:TEST_PASSWORD
```

The script defaults to `http://localhost:8084`; override with `BASE_URL` if needed. Results are written to the ignored `results` folder. The thresholds are under 1% HTTP failures, p95 under 1 second, p99 under 2 seconds, and over 99% successful logins. Adjust them to your service's agreed SLO before treating a threshold failure as a release decision.

The full staged run lasts 10 minutes. Confirm the backend and its database are healthy before running; this scenario repeatedly creates refresh-token records for the test account.
