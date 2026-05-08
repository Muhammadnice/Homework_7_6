const ProductCard = ({
  name,
  price,
  image = "https://placehold.co/200x200",
  inStock,
}) => {
  const formattedPrice = new Intl.NumberFormat("uz-UZ").format(price);
  return (
    <div>
      <img src={image} />
      <p>Nomi: {name}</p>
      <p>Narxi: {formattedPrice} so'm</p>
      {inStock ? <p>✅ Mavjud</p> : <p>❌ Tugagan</p>}
    </div>
  );
};

export default ProductCard;
