
import Product from './Product.jsx';

function ProductTab() {
    let styles = {
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
    };

    return(
        <div style={styles}>
        <Product title="Logitech Mx Master" idx={0}/> 
        <Product title="Apple pencil" idx={1}/>
        <Product title="Samsung Galaxy Tab" idx={2}/>
        <Product title="Sony WH-1000XM4" idx={3}/>
        </div>
    );
}
export default ProductTab;
