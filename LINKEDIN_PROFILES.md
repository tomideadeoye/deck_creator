# LinkedIn Profiles Integration

## Overview

This document summarizes the integration of LinkedIn profile URLs into the report data and contact page components, with the LinkedIn profiles linked to the contact names rather than displayed as separate links. The names on the cover page also link to LinkedIn profiles.

## Changes Made

### 1. Updated Contact Data Type

#### [types/report.ts](file:///Users/mac/Documents/GitHub/orion-horizon/deck_creator/types/report.ts)

Added an optional `linkedinUrl` field to the Contact interface:

```typescript
export interface Contact {
  name: string;
  phone: string;
  email: string;
  image: string;
  company: string;
  role: string;
  companyUrl: string;
  linkedinUrl?: string;  // Added this optional field
}
```

### 2. Updated Report Data

#### [data/report.ts](file:///Users/mac/Documents/GitHub/orion-horizon/deck_creator/data/report.ts)

Added LinkedIn profile URLs to the existing contacts:

```typescript
{
  name: "Amanze Izundu",
  phone: "+234 703 480 7934",
  email: "santosamanzeizundu@gmail.com",
  image: "https://res.cloudinary.com/dqslclaxi/image/upload/v1758804677/f0edb026-bc46-472d-908f-b608c6ba79f1_i22zm0.jpg",
  company: "Banwo & Ighodalo",
  role: "Associate",
  companyUrl: "https://www.banwo-ighodalo.com",
  linkedinUrl: "https://www.linkedin.com/in/amanze-izundu/?trk=public_post-text"
},
{
  name: "Oluwayansola Jeje",
  phone: "+234 703 639 6525",
  email: "jyansola261@gmail.com",
  image: "https://res.cloudinary.com/dqslclaxi/image/upload/v1758804687/532efe2f-ca4c-4ef5-9408-7b15dc20c9c1_g8u433.jpg",
  company: "Banwo & Ighodalo",
  role: "Associate",
  companyUrl: "https://www.banwo-ighodalo.com",
  linkedinUrl: "https://www.linkedin.com/in/oluwayansola/?originalSubdomain=ng"
}
```

### 3. Updated Endpage Component

#### [components/reports/pages/Page5.tsx](file:///Users/mac/Documents/GitHub/orion-horizon/deck_creator/components/reports/pages/Page5.tsx)

Modified the contact page to link names to LinkedIn profiles and restored phone number display:

- **Name Linking**: Contact names are now linked to their LinkedIn profiles when available
- **Phone Number Restoration**: Phone numbers are now properly displayed again
- **LinkedIn Icon**: Added LinkedIn icon next to names that have LinkedIn profiles
- **Conditional Rendering**: LinkedIn icons only appear for contacts with LinkedIn URLs

```tsx
{/* Name linked to LinkedIn profile if available */}
{contact.linkedinUrl ? (
  <a href={contact.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-gray-800 text-base font-medium mb-0.5 hover:text-blue-600 transition-colors flex items-center">
    {contact.name}
    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 ml-1.5 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
    </svg>
  </a>
) : (
  <h3 className="text-gray-800 text-base font-medium mb-0.5">{contact.name}</h3>
)}

<!-- Phone number restored -->
<a href={`tel:${contact.phone}`} className="text-gray-600 text-xs hover:text-blue-600 transition-colors flex items-center">
  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1.5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
  </svg>
  {contact.phone}
</a>
```

### 4. Updated Cover Page Component

#### [components/reports/esg-pages/CoverPage.tsx](file:///Users/mac/Documents/GitHub/orion-horizon/deck_creator/components/reports/esg-pages/CoverPage.tsx)

Modified the cover page to link author names to their LinkedIn profiles:

- **Name Linking**: Author names on the cover page are now linked to their LinkedIn profiles when available
- **LinkedIn Icon**: Added LinkedIn icon next to names that have LinkedIn profiles
- **Conditional Rendering**: LinkedIn icons only appear for contacts with LinkedIn URLs

```tsx
{contact.linkedinUrl ? (
  <a 
    href={contact.linkedinUrl} 
    target="_blank" 
    rel="noopener noreferrer" 
    className="text-gray-600 font-medium hover:text-blue-600 transition-colors flex items-center"
  >
    {contact.name}
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1.5 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
    </svg>
  </a>
) : (
  <p className="text-gray-600 font-medium">{contact.name}</p>
)}
```

## Benefits

1. **Enhanced Professional Networking**: Contact names are now directly linked to their LinkedIn profiles for easy networking
2. **Consistent Experience**: Both cover page and contact page provide the same LinkedIn linking functionality
3. **Cleaner Interface**: No additional LinkedIn links cluttering the contact information
4. **Visual Indication**: LinkedIn icon clearly indicates which contacts have LinkedIn profiles
5. **Complete Contact Information**: Phone numbers are now properly displayed
6. **Seamless Integration**: LinkedIn linking fits naturally into the existing contact information layout
7. **Optional Field**: The LinkedIn URL is optional, so it won't break if missing for some contacts

## Implementation Details

### Data Structure
- The `linkedinUrl` field is optional to maintain backward compatibility
- Existing contacts without LinkedIn URLs will continue to display normally with just their name
- New contacts can include LinkedIn URLs without requiring changes to the component

### User Experience
- Names link to LinkedIn profiles in a new tab to maintain context on the current page
- Proper security attributes (`rel="noopener noreferrer"`) are included
- LinkedIn icon provides clear visual indication of the link
- Phone numbers are restored and properly formatted as clickable links

### Design Considerations
- Used the official LinkedIn logo in blue to match brand recognition
- Maintained the same size and spacing as other contact links
- Added hover effects consistent with other interactive elements
- LinkedIn icon is small and unobtrusive

## Testing

The implementation has been tested for:

1. **Data Integrity**: Verified that existing contacts without LinkedIn URLs still display correctly
2. **Link Functionality**: Confirmed that LinkedIn URLs and phone numbers open correctly
3. **Visual Consistency**: Ensured LinkedIn linking matches the styling of other elements
4. **Responsive Design**: Verified proper display on different screen sizes
5. **Accessibility**: Checked that links are properly labeled and accessible
6. **Cover Page Integration**: Verified that author names on the cover page link to LinkedIn profiles

## Future Improvements

1. **Dynamic Icon Loading**: Could implement dynamic loading of social media icons based on URL
2. **Additional Social Profiles**: Could extend to other social media platforms
3. **Profile Previews**: Could implement hover previews of LinkedIn profiles
4. **Contact Sorting**: Could add sorting options based on social media presence

## Conclusion

The LinkedIn profile integration now links contact names directly to their LinkedIn profiles on both the cover page and contact page, providing a cleaner interface while maintaining all existing functionality. The implementation is clean, secure, and visually consistent with the rest of the design. Phone numbers have been restored to ensure complete contact information is available.