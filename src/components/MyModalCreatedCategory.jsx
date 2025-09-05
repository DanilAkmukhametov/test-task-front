import { useState } from "react";
import { createCategory } from "../shared/api/api";


function MyModalCreatedCategory({ closeModal, refresh }) {

    const [formData, setFormData] = useState({ id: "", name: "", description: "" })
    const [errors, setErrors] = useState("");
    const [success, setSuccess] = useState("");
    const token = localStorage.getItem("JWT");
    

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

    async function create(e) {
        e.preventDefault();
        e.stopPropagation();
        setSuccess("");
        setErrors("");
        const product = await createCategory(token, formData);
        if (!product.data) {
            setErrors(product.response.data.message);
            return;
        }
        if (product.data.httpCode >= 400) {
            setErrors(product.data.message);
            return;
        }
        setSuccess(product.data.message);
        setFormData({ id: "", name: "", description: "" })
        refresh();
        setTimeout(() => {
            closeModal();
        }, 1000);
    }

    return (
        <div id="productModal" class="modal">
            <div class="modal-content">
                <form onSubmit={create}>
                    <h2>Добавить категорию</h2>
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
                        <button type="submit" class="btn" >Создать</button>
                        <button class="btn-close" onClick={handleClose}>Закрыть</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default MyModalCreatedCategory;