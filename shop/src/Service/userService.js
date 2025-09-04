import axios from 'axios'




export async function addUser(datas) {
    console.log("in the axios");
    
    const response = await axios.post('http://localhost:8000/user/addUser',datas);
    console.log(response.data);
    return response.data;    
}
export async function getUsers() {
    const response = await axios.get('http://localhost:8000/user');
    return response.data;
}
export async function updateUser(datas) {
    console.log("datas",datas);
    
    const response = await axios.post(`http://localhost:8000/user/${datas._id}`,datas);
    return response.data;
}