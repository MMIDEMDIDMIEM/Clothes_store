const { default: axiosClient } = require("./axiosClient");




const addToCart = (payload) => axiosClient.post('/carts', payload);

const getUserCartItems=(email)=>axiosClient.get(`/carts?populate[products][populate]=image&filters[email][$eq]=${email}`)
 
const deleteItem=(id)=>axiosClient.delete(`/carts/${id}`)

export default{
    addToCart,
    getUserCartItems,
    deleteItem
}