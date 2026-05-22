import { sleep } from 'k6';
import { getAccessToken } from '../../../helpers/auth.helper.js';
import { getAllUsersStress } from './getAllUsers.stress.js';
import { getUserByEmailStress } from './getUserByEmail.stress.js';
import { registerUserStress } from './registerUser.stress.js';
import { loginUserStress } from './loginUser.stress.js';

export const options = {
    stages: [
        { duration: '20s', target: 20 },
        { duration: '20s', target: 50 },
        { duration: '20s', target: 100 },
        { duration: '20s', target: 200 },
        { duration: '20s', target: 400 },
        { duration: '20s', target: 0 },
    ],

    thresholds: {
        http_req_failed: ['rate<0.3'],
    },

    tags: {
        service: 'users',
        type: 'stress',
    },
};

export function setup() {
    const token = getAccessToken();
    return { token };
}

export default function (data) {
    const rand = Math.random();

    // 🔵 40% GET ALL USERS
    if (rand < 0.4) {
        getAllUsersStress(data.token);
    }

    // 🟢 30% GET USER BY EMAIL
    else if (rand < 0.7) {
        getUserByEmailStress();
    }

    // 🟡 20% LOGIN
    else if (rand < 0.9) {
        loginUserStress();
    }

    // 🔴 10% REGISTER
    else {
        registerUserStress();
    }

    sleep(0.2);
}
