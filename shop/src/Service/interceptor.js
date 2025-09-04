import axios from 'axios'




export const axiosInstance = axios.create({
    baseUrl: 'http://localhost:8000',
    headers: {
        "content-type": "application/json"
    }
})