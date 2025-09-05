import './MyButton.css';

function MyButton({ disabled, children, type="submit", styles = "btn"}) {

    return (
        <button
            type={type}
            disabled={disabled}
            className={styles}
        >
            {children}
        </button>
    )
}

export default MyButton;