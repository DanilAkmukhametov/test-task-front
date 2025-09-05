import './MainPage.css';
import react, { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { checkToken, deleteProduct, getProducts } from '../../shared/api/api';
import GlobalStateAuthContext from '../../context/GlobalStateAuthContext';
import { FormatPrice } from '../../shared/formatter/FormatPrice';
import MyPriceFilter from '../../components/MyPriceFilter';
import MyNameFilter from '../../components/MyNameFilter';
import MyCategoryFilter from '../../components/MyCategoryFilter';
import Modal from '../../components/MyModalCreated';
import MyModalEditable from '../../components/MyModalEditable';
import MyImg from '../../shared/ui/MyImg/MyImg';

function MainPage() {
    const { globalState, setGlobalState } = useContext(GlobalStateAuthContext);
    const [username, setUsername] = useState(" ");
    const [userRole, setUserRole] = useState(" ");
    const [products, setProducts] = useState([]);
    const [modaliIsOpen, setModalIsOpen] = useState(false);
    const [modalEditiIsOpen, setmodalEditIsOpen] = useState(false);
    const [formData, setFormData] = useState({id:"", name: "", description: "", price: "", category: "", status: "" });
    const token = localStorage.getItem("JWT");

    const [imgData, setImgData] = useState("");

    const nav = useNavigate();

    useEffect(() => {
        async function fetchData() {
            const auth = await checkToken(token);
            if (!auth.data) {
                setGlobalState(false);
                nav("/sign-in");
                return;
            }
            setGlobalState(true);
            fetchProducts(token);
            setUserRole(auth.data.userRole);
            setUsername(auth.data.username);
            nav("/");
        }
        fetchData();

    }, [])

    async function fetchProducts(token) {
        const product = await getProducts(token);
        if (!product.data) {
            return;
        }
        setProducts(product.data);
    }

    const refreshProduct = () => {
        fetchProducts(token);
    }

    const modalSwither = () => {
        setModalIsOpen(prev => !prev);        
    }

     const modalEditSwither = (product) => {
        setmodalEditIsOpen(prev => !prev);
        if(product) {
            const {id, name, description, price, category, status, imgData } = product;

            setImgData(imgData);
            setFormData({
                id, name, description, price, category, status
            });
        }
    }

    const logout = () => {
        setGlobalState(false);
        localStorage.clear("JWT");
        nav("/sign-in");
    }

    const priceSearch = (product) => {
        setProducts(product);
    }

    const categorySearch = (product) => {
        setProducts(product);
    }

    const nameSearch = (product) => {
        setProducts(product);
    }

    async function fetchDelete(formData) {
        const product = await deleteProduct(token, formData);
        if (!product.data) {
            alert(product.response.data.message);
            return;
        }
        const updatedItems = products.filter(item => item.id !== formData.id);
        setProducts(updatedItems);
        alert(product.data.message);
    }


    return (
        <div class="container">
         
            <header class="header">
                <h1>Список товаров</h1>
                
                <div class="user-info">
                    <span class="username">{username} {userRole}</span>
                    <button type="button" onClick={logout} className="logout-btn" >Выйти</button>
                </div>
            </header>
           
            {modaliIsOpen && <Modal refresh={refreshProduct} setCloseModal={modalSwither}/>}
            
            {modalEditiIsOpen && <MyModalEditable
            id={formData.id}
            name={formData.name}
            description={formData.description}
            price={formData.price}
            category={formData.category}
            status={formData.status}
             refresh={refreshProduct} 
             setCloseModal={modalEditSwither}
             />}
            <MyCategoryFilter refresh={refreshProduct} setProduct={categorySearch} />
            <MyNameFilter setProducts={nameSearch} />
            <MyPriceFilter setProducts={priceSearch} />
            <div class='menu-product'>
                <button class='btn-small' onClick={refreshProduct}>Сбросить фильтры</button>
                <button class='btn-small' onClick={modalSwither}>Создать товар</button>
            </div>
 
            <div class="products-grid">
                {products.length != 0 ? products.map((p) =>
                    <div key={p.id} class={p.status === "ENABLE" ? `product-card ` : `product-card-disabled`}>
                        <h3 class="product-name">{p.name} {p.status === "ENABLE"} </h3>
                        <MyImg base64ImageData={p.imgData}/>
                        <div class="product-price">{FormatPrice(p.price)}</div>
                        <div class="product-description">{p.description}</div>
                        <div class="product-category">{p.category}</div>
                        <button class='btn-del' onClick={() => fetchDelete(p)}>Удалить</button>
                        <button class='btn' onClick={() => modalEditSwither(p)}>Редактировать</button>
                    </div>)
                    :
                    <div>Товары не найдены</div>}
            </div>
        </div>
    )
}

export default MainPage;