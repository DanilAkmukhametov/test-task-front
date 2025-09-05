import MyButton from '../MyButton/MyButton';
import MyInput from '../MyInput/MyInput';
import './MyForm.css';
import react, { useState, useEffect } from 'react';

function MyForm({ title, titleBtn, errorsOut = "", onSubmit }) {

    const [errors, setErrors] = useState("");
    const [formData, setFormData] = useState({ username: "", password: "" });

    const handleSubmit = (e) => {
        e.preventDefault();
        e.stopPropagation();
        onSubmit({formData});
    }

    useEffect(() => {
        setErrors(errorsOut);
    }, [errorsOut])


    function handleChange(e) {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    }

    return (
        <div>
            <div class="login-header">
                <h1>{title}</h1>
            </div>

            <form className="form" onSubmit={handleSubmit}>
                <div class="form-group">
                    <input
                        type="text"
                        id="username"
                        name='username'
                        class="form-input"
                        value={formData.username}
                        onChange={handleChange}
                        placeholder="Введите имя пользователя"
                        required />
                </div>
                <div class="form-group">
                    {/* <MyInput 
                    typeInput={"password"} 
                    id={"password"} 
                    name={"password"} 
                    value={formData.password} 
                    onChange={handleChange} 
                    style={"form-input"}/> */}
                    <input
                        type="password"
                        id="password"
                        name='password'
                        class="form-input"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Введите пароль" required />
                </div>
                {errors && <div className="error-message">{errors}</div>}
                <MyButton children={titleBtn} />
            </form>
        </div>
    )
}

export default MyForm;