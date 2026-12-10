

export type Med = {
    name: string,
    id:number,
    batchNum:string,
    quantity:number,
    price:number,
    expiryDate:string
    requiresPrescription?: boolean;
} 


export const medicine:Med [] = [
{name:"paracetamol", id:1, batchNum:"B-444" , quantity: 20, price:3000, expiryDate:"21-3-2027"},
{name:"Amoxicillin", id:2, batchNum:"B-234" , quantity: 40, price:5000, expiryDate:"1-9-2029"},
{name:"Omerprazole", id:3, batchNum:"B-459" , quantity: 0, price:10000, expiryDate:"13-7-2028"},
{name:"Acetaminophen", id:4, batchNum:"B-324" , quantity: 16, price:7000, expiryDate:"18-12-2027"},
{name:"ibuprofen", id:5, batchNum:"B-278" , quantity: 45, price:6000, expiryDate:"27-9-2030"}

]

//first

export function addMedicineBatch(list:Med[],newMed:Med):Med[]{
    return list.reduce<Med[]>((acc, item) => {
        acc.push(item);
        return acc;
    }, [newMed]);
}


//secoud user story
export function viewMedicines(list:Med[]) { return medicine.map((m) => `${m.name}: ${m.batchNum}: ${m.expiryDate}`);}


//third story function
export function searchmedicines(list:Med[],search:string, status:string):Med[] {
    return list.filter((m)=> { 
        const matchesSearh = m.name.toLowerCase().includes(search.toLowerCase()) ||
        m.id.toString() === search.trim();

        const IsAvailable = m.quantity > 0;
        const IsOutofStock = m.quantity === 0;
        const matcheStatus = status === "all"|| (status === "availlable" && IsAvailable) ||(status === "outofStock" && IsOutofStock);

        return matcheStatus && matchesSearh;
    });
}
const searrch = searchmedicines(medicine,"","availlable");
const result = viewMedicines(medicine);

console.log(result); 
console.log(searrch);


export function EditMedicines(list:Med[], id: number, update:Partial<Med>): Med[] {
    return list.map((m)=> {
        if (m.id === id) {
            return { ...m, ...update, id: m.id };
    }
    return m;
   });
}


const upatee = EditMedicines(medicine, 2, {quantity: 90, price: 22000,name:"Amox"} );
console.log(upatee)



export function OldExpiry(expiryDate: string):boolean {
    const parts = expiryDate.split("-").map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)){
        return false;
    }

    const [day,month,year] = parts;
    const expir = new Date(year, month-1, day);
    expir.setHours(0, 0, 0);

    const today = new Date();
    today.setHours(0, 0, 0);

    return expir <today;

} 

console.log("Past date (01-01-2023):", OldExpiry("01-01-2023"));


