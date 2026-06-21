import Input from "./Input";

function ExpenseForm({ title, amount, setTitle, setAmount, addExpense }: any) {
  return (
    <div>
      {/* <input
        placeholder="Açıklama"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      /> */}

      <div className="mt-10 mb-5">
        <Input
          label="Tutar"
          value={amount}
          placeholder="Tutar giriniz.."
          onChange={(value) => {
            setAmount(value);
          }}
        />
      </div>

      <div>
        <Input
          label="Açıklama"
          value={title}
          placeholder="Açıklama giriniz.."
          onChange={(value) => {
            setTitle(value);
          }}
        />
      </div>

      {/* <input
        placeholder="Tutar"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      /> */}

      <button onClick={addExpense} className="py-2 px-3.5 rounded-lg bg-green-600 text-white mt-5 w-full hover:bg-green-800 cursor-pointer transition-colors duration-500">Ekle</button>
    </div>
  );
}

export default ExpenseForm;
