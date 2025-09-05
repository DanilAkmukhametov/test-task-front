import { Link } from "react-router-dom";
import MyForm from "../../shared/ui/MyForm/MyForm";
import './SignUpPage.css';
import { signUpUser } from "../../shared/api/api";
import React, {useState, useContext} from "react";
import { useNavigate } from "react-router-dom";
import GlobalStateAuthContext from "../../context/GlobalStateAuthContext";

function SignUpPage() {

    const [errors, setErrors] = useState("");
    const { globalState, setGlobalState } = useContext(GlobalStateAuthContext);
    const navigate = useNavigate();

    const onRegUser = async ({ formData }) => {
        let auth = await signUpUser(formData.username, formData.password);
        if (!auth.data) {
            setErrors(auth.response.data.message);
            setGlobalState(false);
            return
        }
        setErrors(auth.message);
        if (auth.data.token) {
            const token = auth.data.token;
            setGlobalState(true);
            navigate("/");
            localStorage.setItem("JWT", token);
        }
    }

    return (
        <div class="login-container">
            <MyForm title={"Регистрация в системе"} errorsOut={errors} onSubmit={onRegUser} titleBtn={"Зарегестироваться"}/>
            <div class="login-footer">
                <Link to="/sign-in">Войти</Link><br />
            </div>
        </div>
    )
}

export default SignUpPage;