function MyImg({ base64ImageData }) {
    return <img width={"50%"} src={`data:image/png;base64,${base64ImageData}`} alt="Описание изображения" aria-required/>;
}
export default MyImg;