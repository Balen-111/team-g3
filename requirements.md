```mermaid
flowchart LR
  Pharmacist -->|medicine batches, sales, prescription checks| P[Pharmacy Management System]
  P -->|medicine availability, receipt| Pharmacist
  Owner -->|prices, user accounts, policies| P
  P -->|daily sales, low-stock & expiring-soon reports| Owner
  Supplier -->|medicine deliveries, invoices| P
  P -->|purchase orders| Supplier
  Customer -->|medicine purchases, prescriptions| P
  P -->|receipt| Customer
```
## Four-Part Split
1. **Medicines** (Medicine list, batches, expiry dates) — Balen
2. **Sales** (Cart, prescription check, receipt) — Balen
3. **Suppliers** (Purchase orders, receiving stock) — Payraw
4. **Reports** (Expiring soon, low stock, daily sales) — Payraw

Part 1: Medicines
1. Add a New Medicine & Batch
As a pharmacist, I want to add a new medicine with its name, batch number, quantity, and expiry date, so that our inventory tracks stock and batches accurately.

Given I am on the Add Medicine screen, when I fill in valid medicine details, batch number, quantity, and future expiry date and submit, then the medicine and batch are saved and appear in the medicine list.

2. View Medicine List & Batches
As a pharmacist, I want to view all medicines along with their batch numbers, available quantities, and expiry dates, so that I know what stock is currently on hand.

Given medicines and batches exist in the system, when I open the Medicines list page, then each medicine displays its name, batch details, remaining quantity, and expiry date.

3. Search & Filter Medicines
As a pharmacist, I want to search for a medicine by name or code and filter by status, so that I can find items quickly during busy hours.

Given multiple medicines are stored in the database, when I type a search term or select a filter, then only matching medicines are shown in the list.

4. Edit Medicine Details or Stock Quantity
As a pharmacist, I want to update a medicine's details or batch quantity, so that inventory records stay accurate after corrections or stock adjustments.

Given an existing medicine record is open for editing, when I update the fields with valid values and save, then the updated information is persisted and reflected in the list.

5. Prevent Adding Expired Batches as Sellable Stock
As a pharmacist, I want to be alerted if I try to save a batch whose expiry date has already passed, so that expired medicines are not mistakenly made available for sale.

Given I enter an expiry date earlier than today's date when adding or updating a batch, when I attempt to save it, then the system blocks saving or flags it as expired with a clear message.

Part 2: Sales
1. Add Medicines to Cart & Calculate Total
As a pharmacist, I want to add medicines to a sale cart, adjust quantities, and see the total amount calculated automatically, so that customers are billed accurately.

Given I am on the Sales screen and select available medicines, when I add them or change their quantities in the cart, then each line item and the overall total update immediately.

2. Prevent Selling More Than Available Stock
As a pharmacist, I want to be stopped from adding more units of a medicine than exist in available stock, so that I do not sell items we do not have.

Given a medicine batch has only 5 units available, when I try to add 6 units to the cart, then the system prevents exceeding 5 units and shows a clear notification.

3. Prescription Check Before Checkout
As a pharmacist, I want to be prompted to confirm a prescription when a prescription-required medicine is in the cart, so that controlled or prescription-only medicines are handled properly.

Given a medicine marked as requiring a prescription is in the cart, when I proceed to checkout without confirming the prescription, then checkout is blocked until I confirm it.

4. Complete Sale & Deduct Inventory Stock
As a pharmacist, I want to complete a sale and have the sold quantities automatically deducted from the matching medicine batches, so that inventory stays in sync with sales.

Given a valid cart has items ready for checkout, when I complete the sale, then the sale is recorded and the stock quantities in the Medicines inventory decrease accordingly.

5. Generate & View Sale Receipt
As a pharmacist, I want to generate a clear receipt after completing a sale, so that the customer gets proof of purchase and we have a record of the transaction.

Given a sale has been successfully completed, when the confirmation screen opens, then a receipt shows the items sold, quantities, prices, total amount, and date/time.
