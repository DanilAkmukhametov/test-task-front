import { useEffect, useState } from "react";
import { getCategory, getProductsByCategory } from "../shared/api/api";
import './components.css';
import MyModalCreatedCategory from "./MyModalCreatedCategory";
import MyModalEditableCategory from "./MyModalEditableCategory";


function MyCategoryFilter({ setProduct, refresh}) {

    const [categories, setCategories] = useState([]);
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [modalEditIsOpen, setModalEditIsOpen] = useState(false);
    const token = localStorage.getItem("JWT");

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

    const handleChange = async (e) => {
        const name = e.target.value;
        const categories = await getProductsByCategory(token, name);
        setProduct(categories.data);
    }

    const refreshCategory = () => {
        fetchData(token);
        refresh();
    }

    const modalSwither = () => {
        setModalIsOpen(prev => !prev);
    }

    const modalEditSwither = () => {
        setModalEditIsOpen(prev => !prev);
    }


    return (
        <div class='form-components'>

            {modalIsOpen && <MyModalCreatedCategory closeModal={modalSwither} refresh={refreshCategory} />}

            {modalEditIsOpen && <MyModalEditableCategory closeModal={modalEditSwither} refresh={refreshCategory} />}
            <label for="category">Поиск по категории</label>
            <div class='btns-category'>
                <button class='btn-small' type="button" onClick={modalSwither}>Создать категорию</button>
                <button class='btn-small' onClick={modalEditSwither} >Редактировать/удалить категорию</button>
            </div>
            <select id="category" class='selected-category' onChange={handleChange} name="selected-category">
                <option value="" disabled selected>Выберите категорию</option>
                {categories.map((c) =>
                    <option value={c.name} key={c.id}>{c.name}</option>)}
            </select>

        </div>
    )
}

export default MyCategoryFilter;