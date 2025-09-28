# Superscript Validation Report

This document summarizes the findings from the superscript validation script that checks the consistency between footnote references in the draft document and superscript references in the ESG report components.

## Summary

- **Total footnote references in draft**: 63 (numbered 1-63)
- **Total unique superscript references in components**: 58
- **Missing footnote references**: 5
- **Extra superscript references**: 0

## Issues Fixed

### Extra Superscript References (2) - RESOLVED

These superscript references existed in the components but not in the draft document:

- **64**: Found in ESGPage12 - **FIXED**
- **65**: Found in ESGPage12 - **FIXED**

These have been corrected by updating ESGPage12 to use the correct footnote numbers from the draft document.

## Issues Found

### Extra Superscript References (2)

These superscript references exist in the components but not in the draft document:

- **64**: Found in ESGPage12
- **65**: Found in ESGPage12

These need to be corrected as the draft document only has footnotes numbered 1-63.

### Missing Footnote References (5)

These footnote references exist in the draft document but are not used in any component superscripts:

- **28**: "For example, Regulation (EU) 2019/2088 (the "**Sustainable Finance Disclosure Regulation**" or "**SFDR**") lays down harmonised transparency rules for FMPs and their professional advisers on how they integrate ESG factors into their investment decisions and financial advice and on their overall and product-related sustainability ambition."
- **37**: "Nigeria maintains strict laws against economic and financial crimes superintended by the primary financial intelligence authority, the Nigerian Financial Intelligence Unit and the Economic and Financial Crimes Commission, through a slew of legislation including the Nigeria Financial Intelligence Unit Act 2018, the Economic and Financial Crimes Commission (Establishment) Act, 2004Money Laundering (Prevention and Prohibition) Act 2022, Terrorism Prevention and Prohibition Act 2022, and the Corrupt Practices and Other Related Offences Act, 2003."
- **47**: "See paragraph 91(c) of the EBA Report."
- **52**: "Established pursuant to Articles 10(3), 11(3), 12(2), 13(2), 14(2), and 15(2) of the Taxonomy Regulation"
- **56**: "See Article 4 of the Sustainable Finance Disclosure Regulation."

## Recommendations

1. **~~Fix ESGPage12~~**: ~~Correct superscript references 64 and 65 to use the correct footnote numbers from the draft document.~~ **(COMPLETED)**

2. **Add missing references**: Ensure that the content corresponding to footnotes 28, 37, 47, 52, and 56 includes proper superscript references in the components.

## Running the Validation Script

To run the validation script:

```bash
npm run validate:superscripts
```

This will output a detailed report of all superscript references and any inconsistencies found.