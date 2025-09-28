import generatePDF from 'react-to-pdf';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Document, Page, Text, View, Image, pdf } from '@react-pdf/renderer';
import { Html } from 'react-pdf-html';

// Types for our PDF generation system
export interface PDFGenerationOptions {
  method: 'react-to-pdf' | 'html2canvas' | 'react-pdf';
  resolution?: number;
  format?: 'a4' | 'letter';
  orientation?: 'portrait' | 'landscape';
  quality?: 'low' | 'medium' | 'high';
}

export interface ComponentRef {
  name: string;
  ref: React.RefObject<HTMLDivElement>;
}

// Reusable PDF generation utilities
export class PDFGenerator {
  private static async waitForImages(timeout: number = 1000): Promise<void> {
    return new Promise((resolve) => {
      const images = document.querySelectorAll('img');
      let loadedCount = 0;

      if (images.length === 0) {
        resolve();
        return;
      }

      images.forEach((img) => {
        if (img.complete) {
          loadedCount++;
        } else {
          img.addEventListener('load', () => {
            loadedCount++;
            if (loadedCount === images.length) {
              resolve();
            }
          });
          img.addEventListener('error', () => {
            loadedCount++;
            if (loadedCount === images.length) {
              resolve();
            }
          });
        }
      });

      setTimeout(() => {
        if (loadedCount >= images.length) {
          resolve();
        }
      }, timeout);
    });
  }

  private static async waitForImagesInElement(element: HTMLElement, timeout: number = 1000): Promise<void> {
    return new Promise((resolve) => {
      const images = element.querySelectorAll('img');
      let loadedCount = 0;

      if (images.length === 0) {
        resolve();
        return;
      }

      images.forEach((img) => {
        if (img.complete) {
          loadedCount++;
        } else {
          img.addEventListener('load', () => {
            loadedCount++;
            if (loadedCount === images.length) {
              resolve();
            }
          });
          img.addEventListener('error', () => {
            loadedCount++;
            if (loadedCount === images.length) {
              resolve();
            }
          });
        }
      });

      setTimeout(() => {
        if (loadedCount >= images.length) {
          resolve();
        }
      }, timeout);
    });
  }

  // Method 1: react-to-pdf (enhanced)
  static async generateWithReactToPDF(
    element: React.RefObject<HTMLDivElement>,
    filename: string,
    options: PDFGenerationOptions = { method: 'react-to-pdf' }
  ): Promise<void> {
    if (!element.current) return;

    await this.waitForImages();

    const pdfOptions = {
      filename,
      method: 'open' as const,
      resolution: options.quality === 'high' ? 2 : options.quality === 'low' ? 1 : 1.5,
      page: {
        margin: 1,
        format: options.format || 'a4',
        orientation: options.orientation || 'portrait'
      } as const
    };

    try {
      await generatePDF(element, pdfOptions);
    } catch (error) {
      console.error('react-to-pdf generation failed:', error);
      // Fallback with simpler options
      await generatePDF(element, {
        ...pdfOptions,
        filename: filename.replace('.pdf', '-fallback.pdf'),
        resolution: 1,
        page: { margin: 0.5, format: 'a4' }
      });
    }
  }

  // Method 2: html2canvas + jsPDF (Fixed for proper pagination)
  static async generateWithHtml2Canvas(
    element: React.RefObject<HTMLDivElement>,
    filename: string,
    options: PDFGenerationOptions = { method: 'html2canvas' }
  ): Promise<void> {
    if (!element.current) return;

    await this.waitForImages();

    const pdf = new jsPDF({
      orientation: options.orientation || 'portrait',
      unit: 'mm',
      format: options.format || 'a4'
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    // Get the actual element dimensions
    const elementRect = element.current.getBoundingClientRect();
    const elementHeight = element.current.scrollHeight;
    const elementWidth = element.current.scrollWidth;

    // Calculate scale to fit A4 width while maintaining aspect ratio
    const scale = options.quality === 'high' ? 2 : options.quality === 'low' ? 1 : 1.5;
    const canvasWidth = elementWidth * scale;
    const canvasHeight = elementHeight * scale;

    // Calculate how many pages we need
    const pageHeightPx = (pdfHeight / pdfWidth) * canvasWidth;
    const totalPages = Math.ceil(canvasHeight / pageHeightPx);

    // Capture the full element as one canvas
    const canvas = await html2canvas(element.current, {
      scale: scale,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
      logging: false,
      width: elementWidth,
      height: elementHeight
    });

    const imgData = canvas.toDataURL('image/png');

    // Split into pages properly
    for (let page = 0; page < totalPages; page++) {
      if (page > 0) {
        pdf.addPage();
      }

      const yOffset = page * pageHeightPx;
      const remainingHeight = Math.min(pageHeightPx, canvasHeight - yOffset);

      // Add image for this page section
      pdf.addImage(
        imgData,
        'PNG',
        0,                    // x position
        -yOffset / scale,     // y position (convert back from scaled coordinates)
        pdfWidth,             // width to fit A4
        remainingHeight / scale  // height for this page
      );
    }

    pdf.save(filename);
  }


  // Method 3: @react-pdf/renderer with react-pdf-html for perfect fidelity
  static createReactPDFDocument(element: HTMLElement, title: string) {
    // Extract HTML content with computed styles
    const extractStyledHTML = (el: HTMLElement): string => {
      // Get computed styles and convert to inline styles
      const computedStyle = window.getComputedStyle(el);
      const inlineStyles: { [key: string]: string } = {};

      // Font properties
      if (computedStyle.fontSize) inlineStyles.fontSize = computedStyle.fontSize;
      if (computedStyle.fontWeight && computedStyle.fontWeight !== 'normal') inlineStyles.fontWeight = computedStyle.fontWeight;
      if (computedStyle.fontStyle === 'italic') inlineStyles.fontStyle = 'italic';
      if (computedStyle.textAlign !== 'start') inlineStyles.textAlign = computedStyle.textAlign;

      // Color properties
      if (computedStyle.color) inlineStyles.color = computedStyle.color;
      if (computedStyle.backgroundColor && computedStyle.backgroundColor !== 'rgba(0, 0, 0, 0)') {
        inlineStyles.backgroundColor = computedStyle.backgroundColor;
      }

      // Spacing properties
      if (computedStyle.marginTop && computedStyle.marginTop !== '0px') inlineStyles.marginTop = computedStyle.marginTop;
      if (computedStyle.marginBottom && computedStyle.marginBottom !== '0px') inlineStyles.marginBottom = computedStyle.marginBottom;
      if (computedStyle.marginLeft && computedStyle.marginLeft !== '0px') inlineStyles.marginLeft = computedStyle.marginLeft;
      if (computedStyle.marginRight && computedStyle.marginRight !== '0px') inlineStyles.marginRight = computedStyle.marginRight;
      if (computedStyle.paddingTop && computedStyle.paddingTop !== '0px') inlineStyles.paddingTop = computedStyle.paddingTop;
      if (computedStyle.paddingBottom && computedStyle.paddingBottom !== '0px') inlineStyles.paddingBottom = computedStyle.paddingBottom;
      if (computedStyle.paddingLeft && computedStyle.paddingLeft !== '0px') inlineStyles.paddingLeft = computedStyle.paddingLeft;
      if (computedStyle.paddingRight && computedStyle.paddingRight !== '0px') inlineStyles.paddingRight = computedStyle.paddingRight;

      // Border properties
      if (computedStyle.borderTopWidth && computedStyle.borderTopWidth !== '0px') {
        inlineStyles.borderTop = `${computedStyle.borderTopWidth} ${computedStyle.borderTopStyle} ${computedStyle.borderTopColor}`;
      }

      // Size properties
      if (computedStyle.width && computedStyle.width !== 'auto') inlineStyles.width = computedStyle.width;
      if (computedStyle.height && computedStyle.height !== 'auto') inlineStyles.height = computedStyle.height;

      // Flexbox properties
      if (computedStyle.display === 'flex') {
        inlineStyles.display = 'flex';
        if (computedStyle.flexDirection) inlineStyles.flexDirection = computedStyle.flexDirection;
        if (computedStyle.justifyContent) inlineStyles.justifyContent = computedStyle.justifyContent;
        if (computedStyle.alignItems) inlineStyles.alignItems = computedStyle.alignItems;
      }

      // Convert styles object to inline style string
      const styleString = Object.entries(inlineStyles)
        .map(([key, value]) => `${key.replace(/([A-Z])/g, '-$1').toLowerCase()}:${value}`)
        .join(';');

      // Clone element and apply inline styles
      const clonedElement = el.cloneNode(true) as HTMLElement;

      // Remove problematic elements
      const scriptsAndStyles = clonedElement.querySelectorAll('script, style, link');
      scriptsAndStyles.forEach(el => el.remove());

      // Apply inline styles
      if (styleString) {
        clonedElement.style.cssText = styleString;
      }

      // Process children recursively
      Array.from(clonedElement.children).forEach(child => {
        const childElement = child as HTMLElement;
        const childHTML = extractStyledHTML(childElement);
        childElement.outerHTML = childHTML;
      });

      return clonedElement.outerHTML;
    };

    // Get the styled HTML
    const styledHTML = extractStyledHTML(element);

    // Inject Tailwind CSS
    const tailwindCSS = `
      <style>
        .text-blue-600 { color: #2563eb; }
        .text-blue-800 { color: #1e40af; }
        .font-bold { font-weight: bold; }
        .underline { text-decoration: underline; }
        .text-lg { font-size: 18px; }
        .text-sm { font-size: 14px; }
        .text-xs { font-size: 12px; }
        .mb-4 { margin-bottom: 16px; }
        .mb-6 { margin-bottom: 24px; }
        .mb-8 { margin-bottom: 32px; }
        .mt-4 { margin-top: 16px; }
        .mt-6 { margin-top: 24px; }
        .mt-8 { margin-top: 32px; }
        .p-4 { padding: 16px; }
        .p-6 { padding: 24px; }
        .p-8 { padding: 32px; }
        .bg-white { background-color: #ffffff; }
        .bg-gray-50 { background-color: #f9fafb; }
        .border { border: 1px solid #d1d5db; }
        .border-gray-200 { border-color: #e5e7eb; }
        .rounded { border-radius: 4px; }
        .rounded-lg { border-radius: 8px; }
        .shadow-sm { box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
        .flex { display: flex; }
        .grid { display: grid; }
        .justify-center { justify-content: center; }
        .justify-between { justify-content: space-between; }
        .items-center { align-items: center; }
        .space-y-1 > * + * { margin-top: 4px; }
        .space-y-2 > * + * { margin-top: 8px; }
        .space-x-2 > * + * { margin-left: 8px; }
        .w-full { width: 100%; }
        .h-full { height: 100%; }
        .text-center { text-align: center; }
        .text-left { text-align: left; }
        .text-right { text-align: right; }
        .leading-tight { line-height: 1.25; }
        .leading-normal { line-height: 1.5; }
        .whitespace-nowrap { white-space: nowrap; }
        .break-words { word-wrap: break-word; }
        .overflow-wrap-anywhere { overflow-wrap: anywhere; }
      </style>
    `;

    const htmlContent = tailwindCSS + styledHTML;

    return () => (
      <Document>
        <Page size="A4" style={{ padding: 20, backgroundColor: '#ffffff' }}>
          <View style={{ flex: 1 }}>
            <Html stylesheet={[]} resetStyles>{htmlContent}</Html>
          </View>
        </Page>
      </Document>
    );
  }

  static async generateWithReactPDF(
    element: React.RefObject<HTMLDivElement>,
    filename: string,
    title: string,
    options: PDFGenerationOptions = { method: 'react-pdf' }
  ): Promise<void> {
    if (!element.current) return;

    try {
      // Clone element to avoid modifying original
      const clonedElement = element.current.cloneNode(true) as HTMLElement;

      // Remove problematic elements but keep styles for react-pdf-html
      const scripts = clonedElement.querySelectorAll('script');
      scripts.forEach(el => el.remove());

      const MyDocument = this.createReactPDFDocument(clonedElement, title);
      const blob = await pdf(<MyDocument />).toBlob();

      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('React-PDF generation failed:', error);
      throw error;
    }
  }

  // Master method that handles all three approaches for full reports
  static async generateFullReport(
    components: ComponentRef[],
    filename: string,
    options: PDFGenerationOptions
  ): Promise<void> {
    switch (options.method) {
      case 'react-to-pdf':
        // For react-to-pdf, combine all components
        const container = document.createElement('div');
        container.style.width = '794px';
        container.style.margin = '0 auto';
        container.style.backgroundColor = '#ffffff';

        // Add all components to container
        components.forEach(({ ref }) => {
          if (ref.current) {
            const clonedComponent = ref.current.cloneNode(true) as HTMLElement;
            container.appendChild(clonedComponent);
          }
        });

        // Add to DOM temporarily for processing
        container.style.position = 'absolute';
        container.style.left = '-9999px';
        container.style.top = '0';
        document.body.appendChild(container);

        try {
          await this.generateWithReactToPDF({ current: container }, filename, options);
        } finally {
          // Clean up
          document.body.removeChild(container);
        }
        break;

      case 'html2canvas':
        // For html2canvas, process each component individually and combine
        const pdf = new jsPDF({
          orientation: options.orientation || 'portrait',
          unit: 'mm',
          format: options.format || 'a4'
        });

        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();

        for (let i = 0; i < components.length; i++) {
          const { ref } = components[i];
          if (!ref.current) continue;

          if (i > 0) {
            pdf.addPage();
          }

          // Wait for images in this specific component
          await this.waitForImagesInElement(ref.current);

          const canvas = await html2canvas(ref.current, {
            scale: options.quality === 'high' ? 2 : options.quality === 'low' ? 1 : 1.5,
            useCORS: true,
            allowTaint: true,
            backgroundColor: '#ffffff',
            logging: false,
            width: ref.current.scrollWidth,
            height: ref.current.scrollHeight
          });

          const imgData = canvas.toDataURL('image/png');

          // Calculate dimensions to fit A4 page
          const aspectRatio = canvas.height / canvas.width;
          const imgWidth = pdfWidth;
          const imgHeight = imgWidth * aspectRatio;

          // If image is taller than page height, scale it down
          if (imgHeight > pdfHeight) {
            const scaledHeight = pdfHeight;
            const scaledWidth = scaledHeight / aspectRatio;
            pdf.addImage(imgData, 'PNG', (pdfWidth - scaledWidth) / 2, 0, scaledWidth, scaledHeight);
          } else {
            // Center the image horizontally
            const xOffset = (pdfWidth - imgWidth) / 2;
            pdf.addImage(imgData, 'PNG', xOffset, 0, imgWidth, imgHeight);
          }
        }

        pdf.save(filename);
        break;

      case 'react-pdf':
        // For react-pdf, combine all components
        const reactPdfContainer = document.createElement('div');
        reactPdfContainer.style.width = '794px';
        reactPdfContainer.style.margin = '0 auto';
        reactPdfContainer.style.backgroundColor = '#ffffff';

        // Add all components to container
        components.forEach(({ ref }) => {
          if (ref.current) {
            const clonedComponent = ref.current.cloneNode(true) as HTMLElement;
            reactPdfContainer.appendChild(clonedComponent);
          }
        });

        // Add to DOM temporarily for processing
        reactPdfContainer.style.position = 'absolute';
        reactPdfContainer.style.left = '-9999px';
        reactPdfContainer.style.top = '0';
        document.body.appendChild(reactPdfContainer);

        try {
          await this.generateWithReactPDF({ current: reactPdfContainer }, filename, 'Full ESG Report', options);
        } finally {
          // Clean up
          document.body.removeChild(reactPdfContainer);
        }
        break;
    }
  }
}

// Configuration for different report types
export const REPORT_CONFIGS = {
  ESG_REPORT: {
    name: 'ESG Report',
    components: [
      'cover', 'toc', 'intro1', 'intro2', 'intro3', 'internal1', 'internal2', 'internal3',
      'external', 'esg8', 'industrialization', 'governance1', 'governance2', 'esg9',
      'esg10', 'esg11', 'esg12', 'esg13', 'endnotes1', 'endnotes2', 'appendix', 'endpage'
    ]
  }
} as const;