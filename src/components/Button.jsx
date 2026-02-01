function Button(props) {
  return (
    <button
      {...props}
      className="bg-[#E0AAFF] hover:bg-[#d099ff] transition-colors p-2 rounded-md text-[#3C096C]"
    >
      {props.children}
    </button>
  );
}

export default Button;
