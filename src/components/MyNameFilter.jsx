import { getProductsByName } from "../shared/api/api";
import { useState } from "react";

function MyNameFilter({ setProducts }) {
    const [search, setSearch] = useState('');
    const token = localStorage.getItem("JWT");


    const handleSearch = async () => {
        if (search == '') return;
        const product = await getProductsByName(token, search);
        if (!product.data) {
            return;
        }
        setProducts(product.data);
    }
    return (
        <div class='form-components'>
            <div class="controls">
                <input type="text"
                    value={search}
                    placeholder="Поиск по наименованию"
                    class="search-input"
                    onChange={(e) => setSearch(e.target.value)}

                />
                <button onClick={handleSearch} class='btn-small' type="button">Найти</button>
            </div>

        </div>

    )
}

export default MyNameFilter;