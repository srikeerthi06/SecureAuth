function Button({ children, onClick, type = "button" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="w-full bg-blue-600 hover:bg-blue-700 transition rounded-xl p-4 text-white font-semibold"
    >
      {children}
    </button>
  );
}

export default Button;