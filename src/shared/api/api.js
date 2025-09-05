import axios from "axios";
import endpoints from './endpoints.json';

const apiUrl = endpoints.back;

async function signUpUser(login, password) {
    const data = new FormData();
    data.append('username', login);
    data.append('password', password);
    const res = await axios.post(`${apiUrl}/auth/signup`, data,
        {
            headers:
                { 'Content-Type': 'application/json' }
        })
        .then(response => {
            return response;
        })
        .catch(err => {
            return err;
        })
    return res;
}

async function testUser(login, password) {
    const data = new FormData();
    data.append('username', login);
    data.append('password', password);
    const res = await axios.post(`${apiUrl}/auth/test`, data,
        {
            headers:
                { 'Content-Type': 'application/json' }
        })
        .then(response => {

            return response;
        })
        .catch(err => {
            return err;
        })
    return res;
}

async function signInUser(login, password) {
    const data = new FormData();
    data.append('username', login);
    data.append('password', password);
    const res = await axios.post(`${apiUrl}/auth/signin`, data,
        {
            headers:
                { 'Content-Type': 'application/json' }
        })
        .then(response => {
            return response;
        })
        .catch(err => {
            return err;
        })

    return res;
}

async function checkToken(token) {
    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };
    const res = await axios.get(`${apiUrl}/user/token`, config)
        .then(response => {
            return response;
        })
        .catch(err => {
            return err;
        })
    return res;
}

async function getProducts(token) {
    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };
    const res = await axios.get(`${apiUrl}/product`, config)
        .then(response => {
            return response;
        })
        .catch(err => {
            return err;
        })
    return res;
}


async function getProductsByName(token, name) {
    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };
    const res = await axios.get(`${apiUrl}/product/search/name?name=${name}`, config)
        .then(response => {
            return response;
        })
        .catch(err => {
            return err;
        })
    return res;
}

async function getProductsByPrice(token, MinPrice, MaxPrice) {
    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };
    const res = await axios.get(`${apiUrl}/product/search/price?from=${MinPrice}&to=${MaxPrice}`, config)
        .then(response => {
            return response;
        })
        .catch(err => {
            return err;
        })
    return res;
}

async function getCategory(token) {
    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };
    const res = await axios.get(`${apiUrl}/category`, config)
        .then(response => {
            return response;
        })
        .catch(err => {
            return err;
        })
    return res;
}

async function getCategoryByName(token, name) {
    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };
    const res = await axios.get(`${apiUrl}/category/name?name=${name}`, config)
        .then(response => {
            return response;
        })
        .catch(err => {
            return err;
        })
    return res;
}


async function getProductsByCategory(token, name) {
    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };
    const res = await axios.get(`${apiUrl}/product/search/category?name=${name}`, config)
        .then(response => {
            return response;
        })
        .catch(err => {
            return err;
        })
    return res;
}



async function createProduct(token, formData, img) {
    const data = new FormData();
    data.append("name", formData.name);
    data.append("description", formData.description);
    data.append("price", formData.price);
    data.append("category", formData.category);
    data.append("status", formData.status);
    data.append("imgData", img);
    const res = await axios.put(`${apiUrl}/product/create`, data,
        {
            headers:
            {
                'Authorization': `Bearer ${token}`
            }
        })
        .then(response => {
            return response;
        })
        .catch(err => {
            return err;
        })
    return res;
}

async function createCategory(token, formData) {
    const data = new FormData();
    data.append("name", formData.name);
    data.append("description", formData.description);

    const res = await axios.put(`${apiUrl}/category/create`, data,
        {
            headers:
            {
                'Authorization': `Bearer ${token}`
            }
        })
        .then(response => {
            return response;
        })
        .catch(err => {
            return err;
        })
    return res;
}


async function updateProductWithImg(token, formData, img) {
    const data = new FormData();
    const sendingFile = img === null ? new File([], 'empty.txt') : img;
    data.append("id", formData.id);
    data.append("name", formData.name);
    data.append("description", formData.description);
    data.append("price", formData.price);
    data.append("category", formData.category);
    data.append("status", formData.status);
    data.append("imgData", sendingFile);
    const res = await axios.patch(`${apiUrl}/product/update`, data,
        {
            headers:
            {
                'Authorization': `Bearer ${token}`
            }
        })
        .then(response => {
            return response;
        })
        .catch(err => {
            return err;
        })
    return res;
}

async function updateCategory(token, formData) {
    const data = new FormData();
    data.append("id", formData.id);
    data.append("name", formData.name);
    data.append("description", formData.description);
    const res = await axios.patch(`${apiUrl}/category/update`, data,
        {
            headers:
            {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        })
        .then(response => {
            return response;
        })
        .catch(err => {
            return err;
        })
    return res;
}


async function deleteProduct(token, formData) {
    const res = await axios.delete(`${apiUrl}/product/delete`, {
        data: {
            id: formData.id,
            name: formData.name,
            description: formData.description,
            price: formData.price,
            category: formData.category,
            status: formData.status
        },
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        }
    })
    .then(response => {
        return response;
    })
    .catch(err => {
        return err;
    });
    return res;
}

async function deleteCategory(token, formData) {
    const res = await axios.delete(`${apiUrl}/category/delete`, {
        data: {
            id: formData.id,
            name: formData.name,
            description: formData.description,
        },
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        }
    })
    .then(response => {
        return response;
    })
    .catch(err => {
        return err;
    });
    return res;
}



export {
    testUser,
    signUpUser,
    signInUser,
    checkToken,
    getProducts,
    getProductsByName,
    getProductsByPrice,
    getCategory,
    getProductsByCategory,
    createProduct,
    deleteProduct,
    createCategory,
    getCategoryByName,
    updateCategory,
    deleteCategory,
    updateProductWithImg
};