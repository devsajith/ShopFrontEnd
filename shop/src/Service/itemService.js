import axios from 'axios'

export async function addItem(datas) {
    const response = await axios.post('http://localhost:8000/item/addItem',datas);
    return response.data;
}
export async function getItems() {
    const response = await axios.get('http://localhost:8000/item/viewAllItem');
    return response.data;
}
export async function updateItem(datas) {
    const response = await axios.post(`http://localhost:8000/item/updateItem/${datas._id}`,datas);
    return response.data;
}
export async function deleteItem(id) {
    const response = await axios.delete(`http://localhost:8000/item/deleteItem/${id}`);
    return response.data;
}