import React, { useId } from "react";

interface InputProps {
  value: string | number;
  placeholder: string;
  label: string;
  onChange: (value: string | number) => void;
}

export default function Input({
  value,
  placeholder,
  label,
  onChange,
}: Readonly<InputProps>) {
  // Benzersiz bir ID üreterek label ve input'u güvenli şekilde bağlıyoruz
  const inputId = useId();

  // Değer sayısal bir değerse veya sayıya dönüştürülebiliyorsa tipi korumak için küçük bir kontrol
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    // Eğer input tipi sayısal bir senaryoyu destekleyecekse diye esneklik bırakıyoruz
    onChange(val);
  };

  return (
    <div className="relative w-full group">
      <input
        id={inputId}
        type="text"
        // Placeholder'ı boş bırakıp CSS peer-placeholder-shown hilesiyle label'ı placeholder yapıyoruz.
        // Gerçek placeholder'ı ' ' (boşluk) yaparak CSS'in tetiklenmesini sağlıyoruz.
        placeholder=" "
        value={value}
        onChange={handleChange}
        className="peer w-full rounded-xl border border-zinc-200 bg-zinc-50/50 px-4 pt-6 pb-2 text-base text-zinc-800 outline-none transition-all duration-200 hover:border-zinc-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
      />
      
      <label
        htmlFor={inputId}
        className="absolute left-4 top-4 origin-[0] -translate-y-3 scale-75 transform text-sm text-zinc-400 duration-200 pointer-events-none
          peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-placeholder-shown:text-base
          peer-focus:-translate-y-3 peer-focus:scale-75 peer-focus:text-blue-500 font-medium"
      >
        {label}
      </label>
    </div>
  );
}