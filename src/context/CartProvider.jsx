import { CartContext } from "./CartContext";
import { useState } from "react";
import toast from "react-hot-toast";

function CartProvider ({ children }) {
    const [cart,setCart] = useState([])

    const addToCart = item => {
        if (cart.some(prod => prod.id === item.id)) {
            toast.error("El producto ya se encuentra en el carrito");
            return
        }
        setCart([...cart, item])
        toast.success("Producto agregado al carrito");
    }

    const deleteItem = (id) => {
        const updatedCart = cart.filter(item => item.id !== id)
        setCart(updatedCart)
    }

    const getQuantity = () => {
        const quantities = cart.map(item => item.count)
        const total = quantities.reduce((acc, current) => acc + current,0)

        return total
    }

    const getTotal = () => {
        const precios = cart.map(item => item.count*item.price)
        const total = precios.reduce((acc, current) => acc + current,0)

        return total
    }

    const clearCart = () => setCart([])

    const aumentarCantidad = (id) => {
        const carritoActualizado = cart.map(item => {
            if (item.id === id) {
                return {...item, count: item.count + 1}
            }
            return item
        })
        setCart(carritoActualizado)
    }

    const disminuirCantidad = (id) => {
        const carritoActualizado = cart.map(item => {
            if (item.id === id && item.count > 1) {
                return { ...item, count: item.count - 1 };
            }
            return item;
        });
        setCart(carritoActualizado);
    };

    return(
        <CartContext.Provider value={{ addToCart, deleteItem, getQuantity, cart, getTotal, clearCart, aumentarCantidad, disminuirCantidad}}>
            {children}
        </CartContext.Provider>
    )
}

export default CartProvider