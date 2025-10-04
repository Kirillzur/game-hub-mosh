import axios from "axios";

export default axios.create({
    baseURL: 'https://api.rawg.io/api',
    params: {
        key: 'f0e4f9535b8c47558fe34b38c62ac678'
    }
})