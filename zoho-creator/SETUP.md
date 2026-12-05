# Zoho Creator — Internal Plant Vault
Create an app named **JollyRx Internal Vault** (suggested app link `jollyrx_internal_vault`).

## Plant_Vault form fields
Create these exact link names: `Real_Plant_Name` (Single Line, internal only), `Factory_Address` (Multi Line, internal only), `License_No` (Single Line, internal only), `Site_Master_File` (Single Line, internal only), `Node_ID` (Single Line), `Molecule` (Single Line), `Dosage_Form` (Dropdown), `Certification` (Multi Line), `MOQ` (Single Line), `Strength` (Single Line), `Pack_Configuration` (Single Line), `Lead_Time` (Single Line), `Region` (Single Line), `Active` (Checkbox, internal only). Seed three fictional records using `server/data.js`.

## RFQ_Inquiries form
Exact link names: `Buyer_Name` (Single Line), `Buyer_Email` (Email), `Target_Quantity` (Number), `Node_ID` (Single Line), `Molecule` (Single Line), `Dosage_Form` (Single Line), `Buyer_Notes` (Multi Line), `Inquiry_Status` (Dropdown: New/Reviewing/Quoted/Closed), `Source` (Single Line). Keep form private.

## Example On Validate Deluge
```deluge
if(input.Node_ID == null || !input.Node_ID.startsWith("NODE-"))
{
    alert "Masked Node ID must begin with NODE-.";
    cancel submit;
}
if(input.Real_Plant_Name == null || input.License_No == null)
{
    alert "Internal plant name and licence are required.";
    cancel submit;
}
```
Configure roles and field-level permissions so only authorized internal users can view private plant fields.
