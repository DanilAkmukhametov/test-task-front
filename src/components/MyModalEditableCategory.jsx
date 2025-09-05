import React, { useState, useEffect } from "react";
import { deleteCategory, getCategory, getCategoryByName, updateCategory } from "../shared/api/api";

function MyModalEditableCategory({ refresh, closeModal }) {

    const [formData, setFormData] = useState({ id: "", name: "", description: "" })
    const [errors, setErrors] = useState("");
    const [success, setSuccess] = useState("");
    const token = localStorage.getItem("JWT");
    const [categories, setCategories] = useState([]);

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    }

    const handleClose = () => {
        closeModal();
    }

    useEffect(() => {
        fetchData(token);
    }, [])


    async function fetchData(token) {
        const categories = await getCategory(token);
        if (!categories.data) {
            return;
        }
        setCategories(categories.data);
    }

    async function getCategoryName(e) {
        const categories = await getCategoryByName(token, e.target.value);
        if (!categories.data) {
            setErrors(categories.response.data.message);
            return;
        }
        const { id, name, description } = categories.data[0];
        setFormData({id, name, description});
    }

    const handleDelete = async () => {
        setSuccess("");
        setErrors("");
         const categories = await deleteCategory(token, formData);
        if (!categories.data) {
            setErrors(categories.response.data.message);
            return;
        }
        if (categories.data.httpCode >= 400) {
            setErrors(categories.data.message);
            return;
        }
        setSuccess(categories.data.message);
        setFormData({id: "", name: "", description: ""});
       fetchData(token);
       refresh();
         setTimeout(() => {
            closeModal();
        }, 1000);
    }

    async function create(e) {
        e.preventDefault();
        e.stopPropagation();
        setSuccess("");
        setErrors("");
        const categories = await updateCategory(token, formData);
        if (!categories.data) {
            setErrors(categories.response.data.message);
            return;
        }
        if (categories.data.httpCode >= 400) {
            setErrors(categories.data.message);
            return;
        }
        setSuccess(categories.data.message);
        fetchData(token);
        setFormData({id: "", name: "", description: ""});
        refresh();
         setTimeout(() => {
            closeModal();
        }, 1000);
    }

    return (
        <div id="productModal" class="modal">
            <div class="modal-content">
                <form onSubmit={create}>
                    <h2>Выберите категорию для изменения</h2>
                    <label for="productCategory">Категория</label>
                    <select onChange={getCategoryName} id="productCategory" required>
                        <option value="" disabled selected>Выберите категорию</option>
                        {categories.map((c) => <option key={c.id}
                            value={c.name}>{c.name}</option>)}
                    </select>
                    <div class="form-group">
                        <label for="productName">Наименование:</label>
                        <input type="text" name="name" onChange={handleChange} value={formData.name} id="productName" required />
                    </div>
                    <div class="form-group">
                        <label for="productDescription">Описание:</label>
                        <textarea id="productDescription" onChange={handleChange} value={formData.description} name="description" rows="3" required></textarea>
                    </div>

                    <div >
                        {success && <div className="success-message">{success}</div>}
                        {errors && <div className="error-message">{errors}</div>}
                        <button type="submit" class="btn" >Обновить</button>
                        <button type="button" onClick={handleDelete} class="btn-del">Удалить</button>
                        <button class="btn-close" onClick={handleClose}>Закрыть</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default MyModalEditableCategory;