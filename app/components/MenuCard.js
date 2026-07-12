export default function MenuCard({ name, price, tag, desc }) {
  const isHot = tag?.toLowerCase() === "hot";

  return (
    <article className="group overflow-hidden rounded-[1.5rem] border border-stone-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative flex h-48 items-center justify-center overflow-hidden bg-[#f8efe4]">
        <img
          src={`/${name}.jpg`}
          alt={`${name} menu image`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {tag && (
          <span className={`absolute top-4 right-4 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider shadow-sm border ${
            isHot 
              ? "bg-[#fbeee6] text-[#b83227] border-[#f5b7b1]" 
              : "bg-[#ebf5fb] text-[#20709b] border-[#a9cce3]"
          }`}>
            {tag}
          </span>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-stone-900">{name}</h3>
          <p className="text-lg font-black text-[#7c4a2d]">{price}฿</p>
        </div>
        {desc && (
          <p className="mt-2 text-sm text-stone-500 leading-relaxed">
            {desc}
          </p>
        )}
      </div>
    </article>
  );
}
