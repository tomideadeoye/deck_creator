import generatePDF from 'react-to-pdf';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Document, Page, Text, View, pdf } from '@react-pdf/renderer';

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

  // Method 3: @react-pdf/renderer with content extraction
  static createReactPDFDocument(element: HTMLElement, title: string) {
    const extractContent = (el: HTMLElement): any[] => {
      const children: any[] = [];

      Array.from(el.children).forEach((child, index) => {
        const childElement = child as HTMLElement;

        // Skip scripts and styles
        if (childElement.tagName === 'SCRIPT' || childElement.tagName === 'STYLE') {
          return;
        }

        const textContent = childElement.textContent?.trim() || '';

        if (childElement.tagName === 'H1') {
          children.push(
            <Text key={index} style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 12, color: '#1e40af' }}>
              {textContent}
            </Text>
          );
        } else if (childElement.tagName === 'H2') {
          children.push(
            <Text key={index} style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 10, marginTop: 8, color: '#1e40af' }}>
              {textContent}
            </Text>
          );
        } else if (childElement.tagName === 'H3' || childElement.tagName === 'H4') {
          children.push(
            <Text key={index} style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 8, marginTop: 6, color: '#1e40af' }}>
              {textContent}
            </Text>
          );
        } else if (childElement.tagName === 'P') {
          children.push(
            <Text key={index} style={{ fontSize: 12, lineHeight: 1.6, marginBottom: 8 }}>
              {textContent}
            </Text>
          );
        } else if (childElement.classList.contains('grid') || childElement.classList.contains('flex')) {
          if (textContent) {
            children.push(
              <Text key={index} style={{ fontSize: 12, marginBottom: 8, fontStyle: 'italic' }}>
                [{textContent.substring(0, 100)}{textContent.length > 100 ? '...' : ''}]
              </Text>
            );
          }
        } else if (textContent) {
          children.push(
            <Text key={index} style={{ fontSize: 10, marginBottom: 4 }}>
              {textContent}
            </Text>
          );
        }
      });

      return children;
    };

    return () => (
      <Document>
        <Page size="A4" style={{ padding: 20, backgroundColor: '#ffffff' }}>
          <View style={{ marginBottom: 10 }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 15, color: '#1e40af', textAlign: 'center' }}>
              {title}
            </Text>
            <View style={{ borderBottom: '2px solid #1e40af', marginBottom: 15 }} />
            {extractContent(element)}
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

      // Remove problematic elements
      const scriptsAndStyles = clonedElement.querySelectorAll('script, style');
      scriptsAndStyles.forEach(el => el.remove());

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