import { useState, useEffect, useContext } from "react";
import { WithLoading } from "../hoc/WithLoading";
import { getItems,getItemsByCategory } from "../firebase/db"
import ItemList from "./ItemList";
import { CartContext } from "../context/CartContext";
import { useParams } from "react-router";

const ItemListWithLoading = WithLoading(ItemList);

function ItemListContainer() {
  const [items, setItems] = useState([]);
  const { id } = useParams();
  const context = useContext(CartContext);

  useEffect(() => {
    if (id) {
      getItemsByCategory(id)
        .then(data => setItems(data))
    } else {
      getItems()
        .then(data => setItems(data))
    }
  }, [id]);

  return <ItemListWithLoading items={items} />;
}

export default ItemListContainer;
