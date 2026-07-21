const products = [
  { id: "S-1024", name: "Premium Laptop", price: "$2,199", stock: 12, status: "In stock" },
  { id: "S-1098", name: "Wireless Headset", price: "$239", stock: 34, status: "In stock" },
  { id: "S-2147", name: "Gaming Chair", price: "$429", stock: 18, status: "Low stock" },
  { id: "S-3021", name: "Smart Watch", price: "$189", stock: 54, status: "In stock" },
];

export default function Products() {
  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] border border-slate-700/50 bg-slate-900/85 p-6 shadow-xl shadow-slate-950/30">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-400/90">Product catalog</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">Manage inventory</h2>
            <p className="mt-2 text-sm text-slate-400">Review product details and update stock quickly from the admin panel.</p>
          </div>
          <button className="inline-flex items-center justify-center rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
            Add new product
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-[2rem] border border-slate-700/60 bg-slate-900/85 shadow-xl shadow-slate-950/30">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-700 text-left text-sm text-slate-300">
            <thead className="bg-slate-950/90 text-slate-400">
              <tr>
                <th className="px-6 py-4 font-semibold uppercase tracking-[0.32em]">Product ID</th>
                <th className="px-6 py-4 font-semibold uppercase tracking-[0.32em]">Product name</th>
                <th className="px-6 py-4 font-semibold uppercase tracking-[0.32em]">Price</th>
                <th className="px-6 py-4 font-semibold uppercase tracking-[0.32em]">Stock</th>
                <th className="px-6 py-4 font-semibold uppercase tracking-[0.32em]">Status</th>
                <th className="px-6 py-4 font-semibold uppercase tracking-[0.32em]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-950/80">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-slate-900/70">
                  <td className="px-6 py-4 font-medium text-white">{product.id}</td>
                  <td className="px-6 py-4">{product.name}</td>
                  <td className="px-6 py-4">{product.price}</td>
                  <td className="px-6 py-4">{product.stock}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                      product.status === "Low stock" ? "bg-amber-500/15 text-amber-300" : "bg-emerald-500/15 text-emerald-300"
                    }`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="rounded-3xl bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-700">
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
