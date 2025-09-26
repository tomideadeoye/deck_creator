# Image Placement Summary for Bridging the ESG Finance Gap Report

This document summarizes where each image from the `public/bridgin_financing_gap` folder has been placed in the ESG report.

## Image-to-Page Mapping

1. **Screenshot 2025-09-26 at 09.41.10.png** (432.0KB)
   - **Page**: ESGPage1.tsx
   - **Location**: After the SMEDominanceCharts component and before the ESGFinanceGapVisual component
   - **Purpose**: Introductory visual on the first content page

2. **Screenshot 2025-09-26 at 09.41.36.png** (244.1KB)
   - **Page**: ESGPage3.tsx
   - **Location**: After the table of demand-side and supply-side challenges
   - **Purpose**: Complements the comparative analysis presented in the table

3. **Screenshot 2025-09-26 at 09.41.53.png** (335.5KB)
   - **Page**: ESGPage4.tsx and ESGPage5.tsx
   - **Location**: 
     - ESGPage4: After the "Limited Awareness" section
     - ESGPage5: After the "Limited Staff and Tools" section
   - **Purpose**: Supports the discussion of internal barriers (used in two places as it's relevant to both sections)

4. **Screenshot 2025-09-26 at 09.42.02.png** (67.1KB)
   - **Page**: ESGPage6.tsx
   - **Location**: After the "High Uncertainty" section
   - **Purpose**: Illustrates the concept of uncertainty

5. **Screenshot 2025-09-26 at 09.42.26.png** (218.6KB)
   - **Page**: ESGPage7.tsx
   - **Location**: After the "Sparse Incentives" section
   - **Purpose**: Shows financial data or incentive structures

6. **Screenshot 2025-09-26 at 09.42.41.png** (298.8KB)
   - **Page**: ESGPage8.tsx
   - **Location**: After the "Fragmented Information" section
   - **Purpose**: Visualizes the complex information landscape

7. **Screenshot 2025-09-26 at 09.42.51.png** (83.1KB)
   - **Page**: ESGPage2.tsx
   - **Location**: After the "Environmental Considerations in Manufacturing" section
   - **Purpose**: Complements the environmental discussion

8. **Screenshot 2025-09-26 at 09.43.16.png** (337.4KB)
   - **Page**: ESGPage2.tsx
   - **Location**: After the "Social Impact and Labour Standards" section
   - **Purpose**: Supports the social dimension discussion

9. **Screenshot 2025-09-26 at 09.43.40.png** (292.3KB)
   - **Page**: ESGPage2.tsx
   - **Location**: After the "Governance Challenges and Opportunities" section
   - **Purpose**: Complements the governance discussion

10. **Screenshot 2025-09-26 at 09.45.33.png** (873.9KB)
    - **Page**: CoverPage.tsx
    - **Location**: Replaces the gradient div as the main cover image
    - **Purpose**: Serves as the cover image for the report

## Implementation Notes

- All images have been added with appropriate alt text for accessibility
- Images are wrapped in divs with flexbox centering for proper alignment
- CSS classes have been added for consistent styling (rounded corners, shadows)
- Responsive design considerations have been implemented using max-width and max-height properties
- The largest image was placed on the cover page as it makes the most visual impact there

## Files Modified

- components/reports/esg-pages/CoverPage.tsx
- components/reports/esg-pages/ESGPage1.tsx
- components/reports/esg-pages/ESGPage2.tsx
- components/reports/esg-pages/ESGPage3.tsx
- components/reports/esg-pages/ESGPage4.tsx
- components/reports/esg-pages/ESGPage5.tsx
- components/reports/esg-pages/ESGPage6.tsx
- components/reports/esg-pages/ESGPage7.tsx
- components/reports/esg-pages/ESGPage8.tsx