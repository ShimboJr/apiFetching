import axios from "axios";

const apiURL = axios.create({
    baseURL: 'https://nodeclasstwo.onrender.com/student'
})

export default apiURL