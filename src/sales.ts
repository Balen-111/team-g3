import  {medicine , type Med}  from "./medicines";

export type CartItem = {
    medId:number;
    name:string;
    price:number;
    quantity:number;
};

export type CartResult = {
  cart: CartItem[];
  notification: string | null;
};




export function addtoCart(inventory: Med[] , cart:CartItem[] , medId:number, QuantityToAdd = 1):CartResult{

    if(QuantityToAdd <= 0) {
        return {cart,
            notification: "pleas enter a quantity greater than 0",
        };
    }

    const med = inventory.find((m)=> m.id === medId);
    if(!med) {
        return {cart, 
            notification:`medicine with Id ${medId} was not found.`,
        };
    }

    if (med.quantity <= 0) {
    return {
      cart,
      notification: `${med.name} is out of stock.`,
    };
  }

    const exist = cart.find((item) => item.medId ===medId);
    const currentQty = exist ? exist.quantity : 0;
    const requestedQty = currentQty + QuantityToAdd;
    const nextQty = Math.min(currentQty + QuantityToAdd,med.quantity);

    let notification: string | null = null;
    if(requestedQty > med.quantity) {
        notification = `Only ${med.quantity} units of ${med.name} available in stock. Cannot exceed ${med.quantity} units.`;
    }
 const updatedCart = exist
    ? cart.map((Item) => Item.medId === medId ? {...Item,quantity: nextQty}: Item)
    : [...cart,
        {
            medId: med.id,
            name: med.name,
            price: med.price,
            quantity:nextQty,
        },
    ];
    return {
        cart: updatedCart,
        notification,
    };
}

export function SumTotal(cart:CartItem[]): number{
    return cart.reduce((sum, Item)=> sum + Item.price*Item.quantity,0);
}

//4th one

export type CheckResult = {
    allowed: boolean;
    total:number;
    prescriptionRequiredMed: string[];
    message:string
};


export function vaildateCheck(
    inventory: Med[],
    cart: CartItem[],
    prescriptionConfirmed: boolean
):CheckResult {
    const total = SumTotal(cart);

    if (cart.length === 0) {
        return {
            allowed: false,
            total: 0,
            prescriptionRequiredMed: [],
            message: "cart is empty. Add medicine before cheak",
        };
    }
    const prescriptionRequiredMed = cart.filter((item) => {
        const med = inventory.find((m) => m.id === item.medId);
        return Boolean(med?.requiresPrescription);
    })
    .map((item) => item.name);


    if(prescriptionRequiredMed.length > 0 && !prescriptionConfirmed) {
        return {
            allowed:false,
            total,
            prescriptionRequiredMed,
            message: `prescription confirmation required for: ${prescriptionRequiredMed.join(", ")}. check is blocked umtil confirmed.`,
        };
    }
    return {
        allowed: true,
        total,
        prescriptionRequiredMed,
        message: "checkout approved.",
    };

}




//5th

export type ReceiptItem = {
    medId: number;
    name: string;
    quantity: number;
    unitPrice:number;
    lineTotal: number;
};

export type SaleReceipt = {
    receiptId: string;
    items: ReceiptItem[];
    totalAmount: number;
    dateTime: string;
};


export function Recepit(cart:CartItem[]): SaleReceipt {
    const items: ReceiptItem[] = cart.map((item) => ({
        medId: item.medId,
        name:item.name,
        quantity: item.quantity,
        unitPrice:item.price,
        lineTotal: item.price * item.quantity,

    }));
    return {
        receiptId: `REC-${Date.now()}`,
        dateTime: new Date().toLocaleString(),
        items,
        totalAmount: SumTotal(cart),
    };
}
export function formatReceiptText(receipt: SaleReceipt): string {
  const lines = receipt.items.map(
    (item) =>
      `- ${item.name} | Qty: ${item.quantity} | Unit: ${item.unitPrice} | Subtotal: ${item.lineTotal}`
  );

  return [
    `=== PHARMACY SALE RECEIPT ===`,
    `Receipt ID: ${receipt.receiptId}`,
    `Date/Time:  ${receipt.dateTime}`,
    `-----------------------------`,
    ...lines,
    `-----------------------------`,
    `TOTAL AMOUNT: ${receipt.totalAmount}`,
    `=============================`,
  ].join("\n");
}

