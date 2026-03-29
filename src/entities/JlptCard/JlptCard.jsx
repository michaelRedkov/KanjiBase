import styles from "../../shared/ui/Button/Button.module.scss";

const JlptCard = (props) => {
    const {
        className = '',
        type = 'button',
        children,
        onClick,
    } = props

    return (
        <button
            className={`${styles.button} ${className}`}
            type={type}
            onClick={onClick}
        >
            {children}
        </button>
    )
}

export default JlptCard;