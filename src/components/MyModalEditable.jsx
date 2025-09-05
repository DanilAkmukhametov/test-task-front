import React, { useState, useEffect } from "react";
import { getCategory, updateProductWithImg } from "../shared/api/api";
import './components.css';

const options = [
  { value: "enable", name: "Активен" },
  { value: "disable", name: "Не активен" },
];
    


function MyModalEditable({id, name, description, price, category, status, setCloseModal, refresh }) {
    const [formData, setFormData] = useState({id: id, 
        name: name, 
        description: 
        description, 
        price: price, 
        category: category, 
        status: status });
    const [errors, setErrors] = useState("");
    const [success, setSuccess] = useState("");
    const token = localStorage.getItem("JWT");
    const [categories, setCategories] = useState([]);
 const [selectedImage, setSelectedImage] = useState(null);


    const hanldeSelect = (e) => {
        setFormData(prev => ({
            ...prev,
            category: e.target.value
        }));
    }

    const hanldeStatus = (e) => {
         setFormData(prev => ({
            ...prev,
            status: e.target.value
        }));

    }

    const handleImageChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setSelectedImage(file);
        }
    };


    useEffect(() => {
        fetchData(token);
    }, [])


    const closeModal = () => {
        setCloseModal();
    }

    async function fetchData(token) {
        const categories = await getCategory(token);
        if (!categories.data) {
            return;
        }
        setCategories(categories.data);
    }

    async function create(e) {
        e.preventDefault();
        e.stopPropagation();
        setSuccess("");
        setErrors("");
        const product = await updateProductWithImg(token, formData, selectedImage);
        if (!product.data) {
            setErrors(product.response.data.message);
            return;
        }
        if (product.data.httpCode >= 400) {
            setErrors(product.data.message);
            return;
        }
        setSuccess(product.data.message);
        refresh();
        setTimeout(() => {
            closeModal();
        }, 1000);
    }

    const isSelected = (c, f) => {
        return c === f;
    }

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    }

    return(
        <div id="productModal" class="modal">
            <div class="modal-content">
                <form onSubmit={create}>
                    <h2>Редактировать товар</h2>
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
                            <option value="" disabled selected>Выберите категорию</option>
                            {categories.map((c) => <option key={c.name} 
                            selected={isSelected(c.name, formData.category)} 
                            value={c.name}>{c.name}</option>)}
                        </select>
                    </div>

                    <div class="form-group">
                        <label for="productCategory">Доступностость товара:</label>
                        <select onChange={hanldeStatus} id="productCategory" required>
                            <option value="" disabled selected>Выберите категорию</option>
                            {options.map((o) => 
                            <option 
                            key={o.value}
                            value={o.value} 
                            selected={isSelected(o.value, formData.status)}>{o.name}</option>)}
                        </select>
                    </div>

                    <div class="form-group">
                        <label for="productImage">Фото товара:</label>
                        <input type="file" onChange={handleImageChange} id="productImage" accept="image/*" />
                    </div>
                    <div >
                        {success && <div className="success-message">{success}</div>}
                        {errors && <div className="error-message">{errors}</div>}
                        <button type="submit" class="btn" >Сохранить</button>
                        <button class="btn-close" onClick={closeModal}>Закрыть</button>
                    </div>
                </form>

            </div>
        </div>
    )
}

export default MyModalEditable;