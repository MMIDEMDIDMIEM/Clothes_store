const { default: axiosClient } = require("./axiosClient");

const getLatestProducts = () => axiosClient.get('/products?populate=*');
const getProductById = (documentId) => axiosClient.get(`/products/${documentId}?populate=*`);
const getProductByCatogry=(catagory)=>axiosClient.get(`/products?filters[catagory][$eq]=${catagory}&populate=*`)

export default {
  getLatestProducts,
  getProductById, 
  getProductByCatogry 
};
