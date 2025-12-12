import "./Product.css";
import Price from "./Price";


function Product({ title, idx }) {

    let oldPrices = ["12,345", "23,456", "34,567", "45,678"];
    let newPrices = ["11,000", "22,000", "33,000", "44,000"];
    let descriptions = [
        ["8,000 DPI", "RGB"],
        ["2nd Gen", "Wireless"],
        ["128GB", "SSD"],
        ["Noise Cancelling", "Bluetooth"],
    ];

    return(
        <div className="Product">
            <h4>{title}</h4>
            <p>{descriptions[idx][0]}</p>
            <p>{descriptions[idx][1]}</p>
            <Price oldPrice={oldPrices[idx]} newPrice={newPrices[idx]} />
        </div>
    );
}

export default Product;