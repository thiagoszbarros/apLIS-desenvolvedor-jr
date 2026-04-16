import axios from 'axios';

const phpApi = axios.create({ baseURL: 'http://localhost:8080/api/v1' });
const nodeApi = axios.create({ baseURL: 'http://localhost:3001/api/v1' });

export { phpApi, nodeApi };
