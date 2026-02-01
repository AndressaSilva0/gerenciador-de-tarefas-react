function Input(props) {
  return (
    <input
      type={props.type}
      placeholder={props.placeholder}
      className="w-full p-3 text-lg border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#7B2CBF] transition-all"
      value={props.value}
      onChange={props.onChange}
    />
  );
}

export default Input;
