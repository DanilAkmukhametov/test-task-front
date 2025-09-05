import MyForm from '../../shared/ui/MyForm/MyForm';
import './SignInPage.css';
import react, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signInUser } from '../../shared/api/api';
import GlobalStateAuthContext from '../../context/GlobalStateAuthContext';

function SignInPage() {

    const [errors, setErrors] = useState("");
    const { globalState, setGlobalState } = useContext(GlobalStateAuthContext);
    const navigate = useNavigate();

    const onAuthUser = async ({ formData }) => {
        let auth = await signInUser(formData.username, formData.password);
        if (!auth.data) {
            setErrors(auth.response.data.message);
            setGlobalState(false);
            return
        }
        setErrors(auth.message);
        if (auth.data.token) {
            const token = auth.data.token;
            localStorage.setItem("JWT", token);
            setGlobalState(true);
            navigate("/");
        }
    }

    return (
        <div class="login-container">
            <MyForm title={"Вход в систему"} errorsOut={errors} onSubmit={onAuthUser} titleBtn={"Войти"} />
            <div class="login-footer">
                Нет аккаунта? <Link to="/sign-up">Зарегистрироваться</Link><br />
            </div>
        </div>
    )
}

export default SignInPage;