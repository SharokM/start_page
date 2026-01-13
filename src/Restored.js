const platesData = [
  { plate: "mint tea", price: 4.32, id: "0019" },
  { plate: "tagine", price: 9.32, id: "0001" },
  { plate: "gelato", price: 3.61, id: "0003" },
];

renderItem = (plate) => {
  <p key={plate.id}>
    <span> {plate.name}: </span>
    <span> ${plate.price} </span>
  </p>;
};

const Receipt = (props) => {
  const receiptItems = props.charges.map(renderItem);
  return <div>{receiptItems}</div>;
};

export default platesData;
