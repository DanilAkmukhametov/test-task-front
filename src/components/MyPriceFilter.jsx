import React, { useState } from "react";
import { getProductsByPrice } from "../shared/api/api";

function MyPriceFilter({ setProducts }) {
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const token = localStorage.getItem("JWT");

    const handleSearch = async () => {
        const product = await getProductsByPrice(token, minPrice, maxPrice);
        if (!product.data) {
            return;
        }
        setProducts(product.data);
    }

    return (
        <div class='form-components'>
            <div class='form-price'>
                <span>Соритровка по цене</span>
                <input
                    type="number"
                    value={minPrice}
                    class='input-price'
                    onChange={(e) => setMinPrice(e.target.value)}
                    placeholder="Мин. цена"
                />
                <input
                    type="number"
                    value={maxPrice}
                    class='input-price'
                    onChange={(e) => setMaxPrice(e.target.value)}
                    placeholder="Макс. цена"
                />
                <button onClick={handleSearch} class='btn-small' type="button">Применить</button>
            </div>

        </div>

    )
}

export default MyPriceFilter;