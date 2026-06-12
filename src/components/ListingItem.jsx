function ListingItem({ name, location, price }) {
  return (
    <div className="bg-white shadow-lg rounded-lg p-4">
      <h2 className="text-xl font-bold">{name}</h2>

      <p>{location}</p>

      <p className="text-green-600 font-semibold">
        {price}
      </p>
    </div>
  );
}

export default ListingItem;