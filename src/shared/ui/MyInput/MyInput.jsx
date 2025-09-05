import './MyInput.css';

function MyInput({typeInput = 'text', style, value, onChange, disabled}) {
    const onChangeHandler = (e) => {
        onChange?.(e.target.value);
    };

    return (
        <input
            className={style}
            type={typeInput}
            value={value}
            onChange={(e) => onChangeHandler(e)}
            disabled={disabled}
        />
    );
};

export default MyInput;