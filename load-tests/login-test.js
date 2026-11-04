import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
    vus: 100,
    duration: '1m',
};
export default function () {
    const url = 'http://localhost:8084/api/v1/auth/login';

    const payload = JSON.stringify({
        email: 'testuser@gmail.com',
        password: 'Test@12345',
    });

    const params = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    const response = http.post(url, payload, params);

    check(response, {
        'login successful': (r) => r.status === 200,
        'response contains access token': (r) =>
            r.body && r.body.includes('accessToken'),
    });

    console.log(`Status: ${response.status}`);

    sleep(1);
}