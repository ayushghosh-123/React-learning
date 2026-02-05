const Navbar = () => {
  return (
    <div className="flex justify-between items-center px-16 py-3 bg-white border border-gray-300 rounded-full mt-6 mx-5">
      <h4 className="text-base font-medium text-gray-800">Target Audience</h4>
      <button className="bg-gray-900 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-gray-500 transition uppercase tracking-tight">
        Digital Banking Platform
      </button>
    </div>
  );
};

export default Navbar;
