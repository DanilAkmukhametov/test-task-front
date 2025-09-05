import './components.css';
import React, { useState, useEffect } from 'react';
import { createProduct, getCategory } from '../shared/api/api';

function Modal({ setCloseModal, refresh }) {

    const [categories, setCategories] = useState([]);
    const [selectCategory, setSelectCategory] = useState("");
    const [formData, setFormData] = useState({ name: "", description: "", price: "", category: "", status: "enable" });
    const [errors, setErrors] = useState("");
    const [success, setSuccess] = useState("");
    const [selectedImage, setSelectedImage] = useState(null);
    const token = localStorage.getItem("JWT");


    useEffect(() => {
        fetchData(token);
    }, [])


    const hanldeSelect = (e) => {
        setSelectCategory(e.target.value)
        setFormData(prev => ({
            ...prev,
            category: e.target.value
        }));
    }

    async function fetchData(token) {
        const categories = await getCategory(token);
        if (!categories.data) {
            return;
        }
        setCategories(categories.data);
    }

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    }

    const closeModal = () => {
        setCloseModal();
    }

    const handleImageChange = (event) => {
        const file = event.target.files[0];
        console.log(file)
        if (file) {
            setSelectedImage(file);
        }
    };

    async function create(e) {
        e.preventDefault();
        e.stopPropagation();
        setSuccess("");
        setErrors("");
        const product = await createProduct(token, formData, selectedImage);
        if (!product.data) {
            setErrors(product.response.data.message);
            return;
        }
        if (product.data.httpCode >= 400) {
            setErrors(product.data.message);
            return;
        }
        setSuccess(product.data.message);
        setFormData({ name: "", description: "", price: "", category: "", status: "enable" });
        refresh();
        setTimeout(() => {
            closeModal();
        }, 1000);
    }

    return (
        <div id="productModal" class="modal">
            <div class="modal-content">
                <form onSubmit={create}>
                    <h2>Добавить товар</h2>
                    <div class="form-group">
                        <label for="productName">Наименование товара:</label>
                        <input type="text" name="name" onChange={handleChange} value={formData.name} id="productName" required />
                    </div>

                    <div class="form-group">
                        <label for="productDescription">Описание:</label>
                        <textarea id="productDescription" onChange={handleChange} value={formData.description} name="description" rows="3" required></textarea>
                    </div>

                    <div class="form-group">
                        <label for="productPrice">Цена:</label>
                        <input type="number" id="productPrice" onChange={handleChange} name="price" value={formData.price} step="0.01" required />
                    </div>
                    <div class="form-group">
                        <label for="productCategory">Категория:</label>
                        <select onChange={hanldeSelect} id="productCategory" required>
                            <option value="" selected>Выберите категорию</option>
                            {categories.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
                        </select>
                    </div>

                    <div class="form-group">
                        <label for="productImage">Фото товара:</label>
                        <input type="file" onChange={handleImageChange} id="productImage" accept="image/*" required />
                    </div>
                    <div >
                        {success && <div className="success-message">{success}</div>}
                        {errors && <div className="error-message">{errors}</div>}
                        <button type="submit" class="btn" >Создать</button>
                        <button class="btn-close" onClick={closeModal}>Закрыть</button>
                    </div>
                </form>

            </div>
        </div>
    )
}

export default Modal;