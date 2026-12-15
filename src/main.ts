import  {medicine,addMedicineBatch,type Med, viewMedicines, searchmedicines, EditMedicines,OldExpiry }  from "./medicines";
import  {addtoCart,CartItem, formatReceiptText, Recepit, SumTotal, vaildateCheck}  from "./sales";


const sampleNewMed: Med = {
  name: "Vitamin C",
  id: 6,
  batchNum: "B-999",
  quantity: 30,
  price: 4000,
  expiryDate: "15-10-2028",
};


const updateMedicine = addMedicineBatch(medicine,sampleNewMed);
console.log(sampleNewMed);


const showmedicines = viewMedicines(medicine);
console.log(showmedicines);


const searrch = searchmedicines(medicine,"","availlable");
console.log(searrch); 

const upatee = EditMedicines(medicine, 2, {quantity: 90, price: 22000,name:"Amox"} );
console.log(upatee)


console.log(OldExpiry("1-2-2024"));


//sales.ts file fuctions

let cart: CartItem[] = [];

const add = addtoCart(medicine,cart, 1, 2);
cart = add.cart;
console.log(add);

const total = SumTotal(cart);
console.log(total);


const cheak = vaildateCheck(medicine,cart,true);
console.log(cheak);

const recipt = Recepit(cart);
console.log(recipt);

const recepitText = formatReceiptText(recipt);
console.log(recepitText);
