import axios from 'axios';

const baseUrl='https://lifestyleerpapi.up.railway.app'

const Axios=axios.create({
   baseURL: baseUrl,
})

export default Axios;