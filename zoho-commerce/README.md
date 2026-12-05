# Zoho Commerce theme integration
The Node app is a working local prototype. The theme helper files are starter code, not pre-installed in your Zoho account. Create three Commerce products from the public catalog data. Publish only Masked Node ID, Molecule, Dosage Form, Certification and MOQ. Never add real plant names, factory addresses, licence numbers or Site Master File to product descriptions, metadata, SEO, media or downloadable files.

Disable checkout/payment and remove price/Add to Cart components in Commerce admin/theme. CSS hiding alone does not disable checkout. Host the Node API on HTTPS, set `window.JOLLYRX_RFQ_API` to its URL, expose the product node ID as `data-masked-node-id="NODE-BD-01"` or `<meta name="jollyrx-node-id" content="NODE-BD-01">`, then add `commerce-theme-rfq.js` and `.css` in the theme customization area. Inspect and adapt selectors to your selected theme and test every node mapping.

A live storefront preview URL can only be produced after configuring and publishing a store in your Zoho tenant; this package cannot access your account.
