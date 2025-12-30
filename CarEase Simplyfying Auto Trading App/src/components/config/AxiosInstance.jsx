import axios from 'axios'
import React from 'react'

const AxiosInstance = axios.create({
    baseURL: "http://localhost:8090/api/v1/users",
    timeout: 5000,
    withCredentials: true
})
export default AxiosInstance