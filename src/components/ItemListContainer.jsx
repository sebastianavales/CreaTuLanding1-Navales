import { useState, useEffect } from "react";
import { WithLoading } from "../hoc/WithLoading";
import ItemList from "./ItemList";
import { useParams } from "react-router";

const ItemListWithLoading = WithLoading(ItemList);

function ItemListContainer() {
  const [items, setItems] = useState([]);
  const { id } = useParams();

  useEffect(() => {
    const url = "https://dummyjson.com/products";
    const urlCategory = `https://dummyjson.com/products/category/${id}`;

    fetch(id ? urlCategory : url)
      .then((res) => res.json())
      .then((data) => setItems(data.products));
  }, [id]);

  return <ItemListWithLoading items={items} />;
}

export default ItemListContainer;
