import React, { useState, useRef } from "react";
import generatePDF, { usePDF } from "react-to-pdf";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { pdf } from "@react-pdf/renderer";
import { EndnotesPage } from "../components/reports/esg-pages/EndnotesPage";
import { Endpage } from "../components/reports/pages/EndPage";
import { CoverPage } from "../components/reports/esg-pages/CoverPage";
import {
	IntroductionPage,
	TableOfContents,
	IntroductionPage2,
	IntroductionPage3,
	InternalBarriersPage1,
	InternalBarriersPage2,
	InternalBarriersPage3,
	ExternalBarriersPage,
	ESGPage8,
	ESGPage9,
	ESGPage10,
	ESGPage11,
	ESGPage12,
	ESGPage13,
} from "../components/reports/esg-pages";
import {
	PDFGenerator,
	ComponentRef,
} from "../lib/pdfUtils";

export default function HybridESGDemo() {
	const { toPDF: downloadFullReport, targetRef: fullReportRef } = usePDF({
		filename: "esg-report.pdf",
	});
	const [showFootnotes, setShowFootnotes] = useState(false);
	const [isGeneratingPDF, setIsGeneratingPDF] = useState<string | null>(null);

	// Create component reference array for full report generation
	const getAllComponents = (): ComponentRef[] => [
		{ name: "cover", ref: coverRef as React.RefObject<HTMLDivElement> },
		{ name: "toc", ref: tocRef as React.RefObject<HTMLDivElement> },
		{ name: "intro1", ref: intro1Ref as React.RefObject<HTMLDivElement> },
		{ name: "intro2", ref: intro2Ref as React.RefObject<HTMLDivElement> },
		{ name: "intro3", ref: intro3Ref as React.RefObject<HTMLDivElement> },
		{ name: "internal1", ref: internal1Ref as React.RefObject<HTMLDivElement> },
		{ name: "internal2", ref: internal2Ref as React.RefObject<HTMLDivElement> },
		{ name: "internal3", ref: internal3Ref as React.RefObject<HTMLDivElement> },
		{ name: "external", ref: externalRef as React.RefObject<HTMLDivElement> },
		{ name: "esg8", ref: esg8Ref as React.RefObject<HTMLDivElement> },
		{
			name: "industrialization",
			ref: industrializationRef as React.RefObject<HTMLDivElement>,
		},
		{
			name: "governance1",
			ref: governance1Ref as React.RefObject<HTMLDivElement>,
		},
		{
			name: "governance2",
			ref: governance2Ref as React.RefObject<HTMLDivElement>,
		},
		{ name: "esg9", ref: esg9Ref as React.RefObject<HTMLDivElement> },
		{ name: "esg10", ref: esg10Ref as React.RefObject<HTMLDivElement> },
		{ name: "esg11", ref: esg11Ref as React.RefObject<HTMLDivElement> },
		{ name: "esg12", ref: esg12Ref as React.RefObject<HTMLDivElement> },
		{ name: "esg13", ref: esg13Ref as React.RefObject<HTMLDivElement> },
		{ name: "endnotes1", ref: endnotes1Ref as React.RefObject<HTMLDivElement> },
		{ name: "endnotes2", ref: endnotes2Ref as React.RefObject<HTMLDivElement> },
		{ name: "appendix", ref: appendixRef as React.RefObject<HTMLDivElement> },
		{ name: "endpage", ref: endpageRef as React.RefObject<HTMLDivElement> },
	];


	// Full report download functions using the utility
	const downloadFullReportWithMethod = async (
		method: "react-to-pdf" | "html2canvas" | "react-pdf",
		quality: "low" | "medium" | "high" = "high"
	) => {
		const components = getAllComponents();
		const timestamp = new Date()
			.toISOString()
			.slice(0, 19)
			.replace(/[:.]/g, "-");
		const filename = `esg-full-report-${method}-${timestamp}.pdf`;

		setIsGeneratingPDF(`full-${method}`);

		try {
			await PDFGenerator.generateFullReport(components, filename, {
				method,
				quality,
				format: "a4",
				orientation: "portrait",
			});
		} catch (error) {
			console.error(`Full report generation failed for ${method}:`, error);
			alert(
				`Full report generation failed for ${method}. ${
					error instanceof Error ? error.message : String(error)
				}`
			);
		} finally {
			setIsGeneratingPDF(null);
		}
	};

	// Create refs for each individual component
	const coverRef = useRef<HTMLDivElement>(null);
	const tocRef = useRef<HTMLDivElement>(null);
	const intro1Ref = useRef<HTMLDivElement>(null);
	const intro2Ref = useRef<HTMLDivElement>(null);
	const intro3Ref = useRef<HTMLDivElement>(null);
	const internal1Ref = useRef<HTMLDivElement>(null);
	const internal2Ref = useRef<HTMLDivElement>(null);
	const internal3Ref = useRef<HTMLDivElement>(null);
	const externalRef = useRef<HTMLDivElement>(null);
	const esg8Ref = useRef<HTMLDivElement>(null);
	const industrializationRef = useRef<HTMLDivElement>(null);
	const governance1Ref = useRef<HTMLDivElement>(null);
	const governance2Ref = useRef<HTMLDivElement>(null);
	const esg9Ref = useRef<HTMLDivElement>(null);
	const esg10Ref = useRef<HTMLDivElement>(null);
	const esg11Ref = useRef<HTMLDivElement>(null);
	const esg12Ref = useRef<HTMLDivElement>(null);
	const esg13Ref = useRef<HTMLDivElement>(null);
	const endnotes1Ref = useRef<HTMLDivElement>(null);
	const endnotes2Ref = useRef<HTMLDivElement>(null);
	const appendixRef = useRef<HTMLDivElement>(null);
	const endpageRef = useRef<HTMLDivElement>(null);

	// Individual component download functions using the utility
	const downloadComponent = async (
		ref: React.RefObject<HTMLDivElement>,
		filename: string,
		componentName: string
	) => {
		if (!ref.current) return;

		setIsGeneratingPDF(componentName);
		try {
			// Use the built-in react-to-pdf library directly for individual components
			await generatePDF(ref, {
				filename,
				method: "open",
				resolution: 2,
				page: { margin: 1, format: "a4", orientation: "portrait" },
			});
		} catch (error) {
			console.error("Error generating PDF:", error);
			alert(
				`Failed to generate PDF for ${filename}. This might be due to image compatibility issues.`
			);
		} finally {
			setIsGeneratingPDF(null);
		}
	};

	const downloadWithHtml2Canvas = async (
		ref: React.RefObject<HTMLDivElement>,
		filename: string,
		componentName: string
	) => {
		if (!ref.current) return;

		setIsGeneratingPDF(`${componentName}-h2c`);
		try {
			const canvas = await html2canvas(ref.current, {
				scale: 2,
				useCORS: true,
				allowTaint: true,
				backgroundColor: "#ffffff",
				logging: false,
			});

			const imgData = canvas.toDataURL("image/png");
			const pdf = new jsPDF({
				orientation: "portrait",
				unit: "mm",
				format: "a4",
			});

			const pdfWidth = pdf.internal.pageSize.getWidth();
			const pdfHeight = pdf.internal.pageSize.getHeight();
			const imgWidth = pdfWidth;
			const imgHeight = (canvas.height * pdfWidth) / canvas.width;

			if (imgHeight <= pdfHeight) {
				const xOffset = (pdfWidth - imgWidth) / 2;
				pdf.addImage(imgData, "PNG", xOffset, 0, imgWidth, imgHeight);
			} else {
				const scaleFactor = pdfHeight / imgHeight;
				const scaledWidth = imgWidth * scaleFactor;
				const xOffset = (pdfWidth - scaledWidth) / 2;
				pdf.addImage(imgData, "PNG", xOffset, 0, scaledWidth, pdfHeight);
			}

			pdf.save(filename);
		} catch (error) {
			console.error("HTML2Canvas PDF generation failed:", error);
			alert(
				`HTML2Canvas PDF generation failed for ${filename}. ${
					error instanceof Error ? error.message : String(error)
				}`
			);
		} finally {
			setIsGeneratingPDF(null);
		}
	};

	const inlineStyles = (element: Element): void => {
		// Only process HTMLElement (not SVGElement, etc.)
		if (!(element instanceof HTMLElement)) {
			// Still process children for other element types
			const children = element.children;
			for (let i = 0; i < children.length; i++) {
				inlineStyles(children[i]);
			}
			return;
		}

		const computedStyle = window.getComputedStyle(element);
		let styleString = '';

		// Get all computed styles
		for (let i = 0; i < computedStyle.length; i++) {
			const property = computedStyle[i];
			const value = computedStyle.getPropertyValue(property);
			if (value && value !== 'none' && value !== 'auto' && value !== 'normal') {
				styleString += `${property}:${value};`;
			}
		}

		// Apply inline styles
		element.style.cssText = styleString;

		// Remove Tailwind classes
		element.className = '';

		// Recursively process children
		const children = element.children;
		for (let i = 0; i < children.length; i++) {
			inlineStyles(children[i]);
		}
	};

	const exportComponentHTML = (ref: React.RefObject<HTMLDivElement>, filename: string) => {
		if (!ref.current) return;

		// Clone the element to avoid modifying the original
		const clonedElement = ref.current.cloneNode(true) as HTMLElement;

		// Inline all styles
		inlineStyles(clonedElement);

		// Create complete HTML document
		const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
	   <meta charset="UTF-8">
	   <meta name="viewport" content="width=device-width, initial-scale=1.0">
	   <title>${filename.replace('.html', '')}</title>
	   <style>
	       body {
	           margin: 0;
	           padding: 20px;
	           font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
	       }
	       .page-container {
	           max-width: 794px;
	           margin: 0 auto;
	           box-shadow: 0 0 10px rgba(0,0,0,0.1);
	       }
	   </style>
</head>
<body>
	   <div class="page-container">
	       ${clonedElement.outerHTML}
	   </div>
</body>
</html>`;

		const blob = new Blob([htmlContent], { type: 'text/html' });
		const url = URL.createObjectURL(blob);

		const link = document.createElement('a');
		link.href = url;
		link.download = filename;
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
		URL.revokeObjectURL(url);
	};

	const downloadWithReactPDF = async (
		ref: React.RefObject<HTMLDivElement>,
		filename: string,
		componentName: string
	) => {
		if (!ref.current) return;

		setIsGeneratingPDF(`${componentName}-rpdf`);
		try {
			// Clone element to avoid modifying original
			const clonedElement = ref.current.cloneNode(true) as HTMLElement;

			// Remove problematic elements
			const scriptsAndStyles = clonedElement.querySelectorAll("script, style");
			scriptsAndStyles.forEach((el) => el.remove());

			const MyDocument = PDFGenerator.createReactPDFDocument(
				clonedElement,
				componentName
			);
			const blob = await pdf(<MyDocument />).toBlob();

			const url = URL.createObjectURL(blob);
			const link = document.createElement("a");
			link.href = url;
			link.download = filename;
			document.body.appendChild(link);
			link.click();
			document.body.removeChild(link);
			URL.revokeObjectURL(url);
		} catch (error) {
			console.error("React-PDF generation failed:", error);
			alert(
				`React-PDF generation failed for ${filename}. ${
					error instanceof Error ? error.message : String(error)
				}`
			);
		} finally {
			setIsGeneratingPDF(null);
		}
	};

	return (
		<div className="container mx-auto py-8">
			<div className="mb-4 flex justify-between items-center">
				<div className="flex gap-3">
					<button
						onClick={() => downloadFullReport()}
						className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
					>
						Download Full Report
					</button>
					<label className="flex items-center gap-2 bg-white p-3 rounded-lg shadow">
						<input
							type="checkbox"
							checked={showFootnotes}
							onChange={(e) => setShowFootnotes(e.target.checked)}
							className="h-5 w-5"
						/>
						<span className="font-medium">Show Footnotes</span>
					</label>
				</div>
			</div>

			{/* Full Report Download Section */}
			<div className="mb-6 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
				<h3 className="font-bold mb-4 text-blue-800 text-xl">
					🚀 Complete ESG Report Downloads
				</h3>
				<p className="text-sm text-blue-600 mb-6">
					Download the entire ESG report with all pages using your preferred PDF
					generation method. Each method offers different advantages for
					different types of content.
				</p>

				<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
					{/* react-to-pdf Full Report */}
					<div className="bg-white p-4 rounded-lg border shadow-sm">
						<h4 className="font-semibold text-green-700 mb-3">
							📄 Complete Report (react-to-pdf)
						</h4>
						<p className="text-xs text-gray-600 mb-4">
							Good for basic HTML content, may have image compatibility issues
						</p>
						<div className="space-y-2">
							<button
								onClick={() =>
									downloadFullReportWithMethod("react-to-pdf", "high")
								}
								className="w-full px-3 py-2 bg-green-500 text-white rounded text-sm hover:bg-green-600 disabled:opacity-50"
								disabled={isGeneratingPDF === "full-react-to-pdf"}
							>
								{isGeneratingPDF === "full-react-to-pdf"
									? "Generating..."
									: "📄 High Quality"}
							</button>
							<button
								onClick={() =>
									downloadFullReportWithMethod("react-to-pdf", "medium")
								}
								className="w-full px-3 py-2 bg-green-400 text-white rounded text-xs hover:bg-green-500 disabled:opacity-50"
								disabled={isGeneratingPDF === "full-react-to-pdf"}
							>
								{isGeneratingPDF === "full-react-to-pdf"
									? "Generating..."
									: "📄 Medium Quality"}
							</button>
						</div>
					</div>

					{/* html2canvas Full Report */}
					<div className="bg-white p-4 rounded-lg border shadow-sm border-orange-200">
						<h4 className="font-semibold text-orange-700 mb-3">
							🖼️ Complete Report (html2canvas + jsPDF)
						</h4>
						<p className="text-xs text-gray-600 mb-4">
							🖼️ <strong>Best for images and visual content</strong> - captures
							everything as high-res images
						</p>
						<div className="space-y-2">
							<button
								onClick={() =>
									downloadFullReportWithMethod("html2canvas", "high")
								}
								className="w-full px-3 py-2 bg-orange-500 text-white rounded text-sm hover:bg-orange-600 disabled:opacity-50 font-semibold"
								disabled={isGeneratingPDF === "full-html2canvas"}
							>
								{isGeneratingPDF === "full-html2canvas"
									? "Generating..."
									: "🖼️ High Quality (Recommended)"}
							</button>
							<button
								onClick={() =>
									downloadFullReportWithMethod("html2canvas", "medium")
								}
								className="w-full px-3 py-2 bg-orange-400 text-white rounded text-xs hover:bg-orange-500 disabled:opacity-50"
								disabled={isGeneratingPDF === "full-html2canvas"}
							>
								{isGeneratingPDF === "full-html2canvas"
									? "Generating..."
									: "🖼️ Medium Quality"}
							</button>
						</div>
					</div>

					{/* @react-pdf/renderer Full Report */}
					<div className="bg-white p-4 rounded-lg border shadow-sm">
						<h4 className="font-semibold text-purple-700 mb-3">
							⚛️ Complete Report (@react-pdf/renderer)
						</h4>
						<p className="text-xs text-gray-600 mb-4">
							⚛️ <strong>Best for text and structured content</strong> - clean
							typography, needs content mapping
						</p>
						<div className="space-y-2">
							<button
								onClick={() =>
									downloadFullReportWithMethod("react-pdf", "high")
								}
								className="w-full px-3 py-2 bg-purple-500 text-white rounded text-sm hover:bg-purple-600 disabled:opacity-50"
								disabled={isGeneratingPDF === "full-react-pdf"}
							>
								{isGeneratingPDF === "full-react-pdf"
									? "Generating..."
									: "⚛️ High Quality"}
							</button>
							<button
								onClick={() =>
									downloadFullReportWithMethod("react-pdf", "medium")
								}
								className="w-full px-3 py-2 bg-purple-400 text-white rounded text-xs hover:bg-purple-500 disabled:opacity-50"
								disabled={isGeneratingPDF === "full-react-pdf"}
							>
								{isGeneratingPDF === "full-react-pdf"
									? "Generating..."
									: "⚛️ Medium Quality"}
							</button>
						</div>
					</div>
				</div>

				<div className="mt-6 p-4 bg-blue-100 rounded-lg">
					<h5 className="font-semibold text-blue-800 mb-2">
						💡 Which method should you choose?
					</h5>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
						<div>
							<strong className="text-green-700">📄 react-to-pdf:</strong> Fast,
							good for text-heavy reports
						</div>
						<div>
							<strong className="text-orange-700">🖼️ html2canvas:</strong> Best
							for visual reports with images/charts (recommended for this ESG
							report)
						</div>
						<div>
							<strong className="text-purple-700">
								⚛️ @react-pdf/renderer:
							</strong>{" "}
							Most flexible for custom layouts
						</div>
					</div>
				</div>
			</div>

			{/* Individual component download buttons */}
			<div className="mb-6 p-4 bg-gray-100 rounded-lg">
				<h3 className="font-bold mb-4">Download Individual Components:</h3>
				<p className="text-sm text-gray-600 mb-4">
					Choose your preferred PDF generation method for each component.
					html2canvas often works best with images and complex layouts.
				</p>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{/* Cover Page */}
					<div className="bg-white p-4 rounded-lg border shadow-sm">
						<h4 className="font-semibold mb-3 text-gray-800">Cover Page</h4>
						<div className="space-y-2">
							<button
								onClick={() =>
									downloadComponent(
										coverRef as React.RefObject<HTMLDivElement>,
										"cover-page-react-to-pdf.pdf",
										"Cover Page"
									)
								}
								className="w-full px-3 py-2 bg-green-500 text-white rounded text-sm hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed"
								disabled={isGeneratingPDF === "Cover Page"}
							>
								{isGeneratingPDF === "Cover Page"
									? "Generating..."
									: "📄 react-to-pdf"}
							</button>
							<button
								onClick={() =>
									downloadWithHtml2Canvas(
										coverRef as React.RefObject<HTMLDivElement>,
										"cover-page-html2canvas.pdf",
										"Cover Page"
									)
								}
								className="w-full px-3 py-2 bg-orange-500 text-white rounded text-sm hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed"
								disabled={isGeneratingPDF === "Cover Page-h2c"}
							>
								{isGeneratingPDF === "Cover Page-h2c"
									? "Generating..."
									: "🖼️ html2canvas + jsPDF"}
							</button>
							<button
								onClick={() =>
									downloadWithReactPDF(
										coverRef as React.RefObject<HTMLDivElement>,
										"cover-page-react-pdf.pdf",
										"Cover Page"
									)
								}
								className="w-full px-3 py-2 bg-purple-500 text-white rounded text-sm hover:bg-purple-600 disabled:opacity-50 disabled:cursor-not-allowed"
								disabled={isGeneratingPDF === "Cover Page-rpdf"}
							>
								{isGeneratingPDF === "Cover Page-rpdf"
									? "Generating..."
									: "⚛️ @react-pdf/renderer"}
							</button>
							<button
								onClick={() => exportComponentHTML(coverRef as React.RefObject<HTMLDivElement>, "cover-page.html")}
								className="w-full px-3 py-2 bg-gray-500 text-white rounded text-sm hover:bg-gray-600"
							>
								📄 Export HTML
							</button>
						</div>
					</div>
					{/* Table of Contents */}
					<div className="bg-white p-4 rounded-lg border shadow-sm">
						<h4 className="font-semibold mb-3 text-gray-800">
							Table of Contents
						</h4>
						<div className="space-y-2">
							<button
								onClick={() =>
									downloadComponent(
										tocRef as React.RefObject<HTMLDivElement>,
										"table-of-contents-react-to-pdf.pdf",
										"Table of Contents"
									)
								}
								className="w-full px-3 py-2 bg-green-500 text-white rounded text-sm hover:bg-green-600 disabled:opacity-50"
								disabled={isGeneratingPDF === "Table of Contents"}
							>
								{isGeneratingPDF === "Table of Contents"
									? "Generating..."
									: "📄 react-to-pdf"}
							</button>
							<button
								onClick={() =>
									downloadWithHtml2Canvas(
										tocRef as React.RefObject<HTMLDivElement>,
										"table-of-contents-html2canvas.pdf",
										"Table of Contents"
									)
								}
								className="w-full px-3 py-2 bg-orange-500 text-white rounded text-sm hover:bg-orange-600 disabled:opacity-50"
								disabled={isGeneratingPDF === "Table of Contents-h2c"}
							>
								{isGeneratingPDF === "Table of Contents-h2c"
									? "Generating..."
									: "🖼️ html2canvas + jsPDF"}
							</button>
							<button
								onClick={() =>
									downloadWithReactPDF(
										tocRef as React.RefObject<HTMLDivElement>,
										"table-of-contents-react-pdf.pdf",
										"Table of Contents"
									)
								}
								className="w-full px-3 py-2 bg-purple-500 text-white rounded text-sm hover:bg-purple-600 disabled:opacity-50"
								disabled={isGeneratingPDF === "Table of Contents-rpdf"}
							>
								{isGeneratingPDF === "Table of Contents-rpdf"
									? "Generating..."
									: "⚛️ @react-pdf/renderer"}
							</button>
							<button
								onClick={() => exportComponentHTML(tocRef as React.RefObject<HTMLDivElement>, "table-of-contents.html")}
								className="w-full px-3 py-2 bg-gray-500 text-white rounded text-sm hover:bg-gray-600"
							>
								📄 Export HTML
							</button>
							{/* Show more components... */}
							<div className="bg-gray-200 p-4 rounded-lg border shadow-sm">
								<p className="text-sm text-gray-600 text-center">
									✨ <strong>More components available!</strong> Each component
									now has 3 PDF generation options. Try the{" "}
									<span className="text-orange-600 font-semibold">
										html2canvas + jsPDF
									</span>{" "}
									option for the best image handling.
								</p>
							</div>
						</div>
					</div>

					{/* Introduction 1 */}
					<div className="bg-white p-4 rounded-lg border shadow-sm">
						<h4 className="font-semibold mb-3 text-gray-800">Introduction 1</h4>
						<div className="space-y-2">
							<button
								onClick={() =>
									downloadComponent(
										intro1Ref as React.RefObject<HTMLDivElement>,
										"introduction-1-react-to-pdf.pdf",
										"Introduction 1"
									)
								}
								className="w-full px-3 py-2 bg-green-500 text-white rounded text-sm hover:bg-green-600 disabled:opacity-50"
								disabled={isGeneratingPDF === "Introduction 1"}
							>
								{isGeneratingPDF === "Introduction 1"
									? "Generating..."
									: "📄 react-to-pdf"}
							</button>
							<button
								onClick={() =>
									downloadWithHtml2Canvas(
										intro1Ref as React.RefObject<HTMLDivElement>,
										"introduction-1-html2canvas.pdf",
										"Introduction 1"
									)
								}
								className="w-full px-3 py-2 bg-orange-500 text-white rounded text-sm hover:bg-orange-600 disabled:opacity-50"
								disabled={isGeneratingPDF === "Introduction 1-h2c"}
							>
								{isGeneratingPDF === "Introduction 1-h2c"
									? "Generating..."
									: "🖼️ html2canvas + jsPDF"}
							</button>
							<button
								onClick={() =>
									downloadWithReactPDF(
										intro1Ref as React.RefObject<HTMLDivElement>,
										"introduction-1-react-pdf.pdf",
										"Introduction 1"
									)
								}
								className="w-full px-3 py-2 bg-purple-500 text-white rounded text-sm hover:bg-purple-600 disabled:opacity-50"
								disabled={isGeneratingPDF === "Introduction 1-rpdf"}
							>
								{isGeneratingPDF === "Introduction 1-rpdf"
									? "Generating..."
									: "⚛️ @react-pdf/renderer"}
							</button>
							<button
								onClick={() => exportComponentHTML(intro1Ref as React.RefObject<HTMLDivElement>, "introduction-1.html")}
								className="w-full px-3 py-2 bg-gray-500 text-white rounded text-sm hover:bg-gray-600"
							>
								📄 Export HTML
							</button>
						</div>
					</div>

					{/* Industrialization (with images) */}
					<div className="bg-orange-50 p-4 rounded-lg border shadow-sm border-orange-200">
						<h4 className="font-semibold mb-3 text-gray-800">
							🏭 Industrialization{" "}
							<span className="text-xs text-orange-600">(Has Images)</span>
						</h4>
						<div className="space-y-2">
							<button
								onClick={() =>
									downloadComponent(
										industrializationRef as React.RefObject<HTMLDivElement>,
										"industrialization-react-to-pdf.pdf",
										"Industrialization"
									)
								}
								className="w-full px-3 py-2 bg-green-500 text-white rounded text-sm hover:bg-green-600 disabled:opacity-50"
								disabled={isGeneratingPDF === "Industrialization"}
							>
								{isGeneratingPDF === "Industrialization"
									? "Generating..."
									: "📄 react-to-pdf"}
							</button>
							<button
								onClick={() =>
									downloadWithHtml2Canvas(
										industrializationRef as React.RefObject<HTMLDivElement>,
										"industrialization-html2canvas.pdf",
										"Industrialization"
									)
								}
								className="w-full px-3 py-2 bg-orange-500 text-white rounded text-sm hover:bg-orange-600 disabled:opacity-50 font-semibold"
								disabled={isGeneratingPDF === "Industrialization-h2c"}
							>
								{isGeneratingPDF === "Industrialization-h2c"
									? "Generating..."
									: "🖼️ html2canvas + jsPDF (Recommended)"}
							</button>
							<button
								onClick={() =>
									downloadWithReactPDF(
										industrializationRef as React.RefObject<HTMLDivElement>,
										"industrialization-react-pdf.pdf",
										"Industrialization"
									)
								}
								className="w-full px-3 py-2 bg-purple-500 text-white rounded text-sm hover:bg-purple-600 disabled:opacity-50"
								disabled={isGeneratingPDF === "Industrialization-rpdf"}
							>
								{isGeneratingPDF === "Industrialization-rpdf"
									? "Generating..."
									: "⚛️ @react-pdf/renderer"}
							</button>
						</div>
					</div>

					{/* Internal Barriers 1 */}
					<div className="bg-white p-4 rounded-lg border shadow-sm">
						<h4 className="font-semibold mb-3 text-gray-800">
							Internal Barriers 1
						</h4>
						<div className="space-y-2">
							<button
								onClick={() =>
									downloadComponent(
										internal1Ref as React.RefObject<HTMLDivElement>,
										"internal-barriers-1-react-to-pdf.pdf",
										"Internal Barriers 1"
									)
								}
								className="w-full px-3 py-2 bg-green-500 text-white rounded text-sm hover:bg-green-600 disabled:opacity-50"
								disabled={isGeneratingPDF === "Internal Barriers 1"}
							>
								{isGeneratingPDF === "Internal Barriers 1"
									? "Generating..."
									: "📄 react-to-pdf"}
							</button>
							<button
								onClick={() =>
									downloadWithHtml2Canvas(
										internal1Ref as React.RefObject<HTMLDivElement>,
										"internal-barriers-1-html2canvas.pdf",
										"Internal Barriers 1"
									)
								}
								className="w-full px-3 py-2 bg-orange-500 text-white rounded text-sm hover:bg-orange-600 disabled:opacity-50"
								disabled={isGeneratingPDF === "Internal Barriers 1-h2c"}
							>
								{isGeneratingPDF === "Internal Barriers 1-h2c"
									? "Generating..."
									: "🖼️ html2canvas + jsPDF"}
							</button>
							<button
								onClick={() =>
									downloadWithReactPDF(
										internal1Ref as React.RefObject<HTMLDivElement>,
										"internal-barriers-1-react-pdf.pdf",
										"Internal Barriers 1"
									)
								}
								className="w-full px-3 py-2 bg-purple-500 text-white rounded text-sm hover:bg-purple-600 disabled:opacity-50"
								disabled={isGeneratingPDF === "Internal Barriers 1-rpdf"}
							>
								{isGeneratingPDF === "Internal Barriers 1-rpdf"
									? "Generating..."
									: "⚛️ @react-pdf/renderer"}
							</button>
						</div>
					</div>

					{/* ESG Page 8 */}
					<div className="bg-white p-4 rounded-lg border shadow-sm">
						<h4 className="font-semibold mb-3 text-gray-800">ESG Page 8</h4>
						<div className="space-y-2">
							<button
								onClick={() =>
									downloadComponent(
										esg8Ref as React.RefObject<HTMLDivElement>,
										"esg-page-8-react-to-pdf.pdf",
										"ESG Page 8"
									)
								}
								className="w-full px-3 py-2 bg-green-500 text-white rounded text-sm hover:bg-green-600 disabled:opacity-50"
								disabled={isGeneratingPDF === "ESG Page 8"}
							>
								{isGeneratingPDF === "ESG Page 8"
									? "Generating..."
									: "📄 react-to-pdf"}
							</button>
							<button
								onClick={() =>
									downloadWithHtml2Canvas(
										esg8Ref as React.RefObject<HTMLDivElement>,
										"esg-page-8-html2canvas.pdf",
										"ESG Page 8"
									)
								}
								className="w-full px-3 py-2 bg-orange-500 text-white rounded text-sm hover:bg-orange-600 disabled:opacity-50"
								disabled={isGeneratingPDF === "ESG Page 8-h2c"}
							>
								{isGeneratingPDF === "ESG Page 8-h2c"
									? "Generating..."
									: "🖼️ html2canvas + jsPDF"}
							</button>
							<button
								onClick={() =>
									downloadWithReactPDF(
										esg8Ref as React.RefObject<HTMLDivElement>,
										"esg-page-8-react-pdf.pdf",
										"ESG Page 8"
									)
								}
								className="w-full px-3 py-2 bg-purple-500 text-white rounded text-sm hover:bg-purple-600 disabled:opacity-50"
								disabled={isGeneratingPDF === "ESG Page 8-rpdf"}
							>
								{isGeneratingPDF === "ESG Page 8-rpdf"
									? "Generating..."
									: "⚛️ @react-pdf/renderer"}
							</button>
						</div>
					</div>

					{/* Governance 1 */}
					<div className="bg-white p-4 rounded-lg border shadow-sm">
						<h4 className="font-semibold mb-3 text-gray-800">Governance 1</h4>
						<div className="space-y-2">
							<button
								onClick={() =>
									downloadComponent(
										governance1Ref as React.RefObject<HTMLDivElement>,
										"governance-1-react-to-pdf.pdf",
										"Governance 1"
									)
								}
								className="w-full px-3 py-2 bg-green-500 text-white rounded text-sm hover:bg-green-600 disabled:opacity-50"
								disabled={isGeneratingPDF === "Governance 1"}
							>
								{isGeneratingPDF === "Governance 1"
									? "Generating..."
									: "📄 react-to-pdf"}
							</button>
							<button
								onClick={() =>
									downloadWithHtml2Canvas(
										governance1Ref as React.RefObject<HTMLDivElement>,
										"governance-1-html2canvas.pdf",
										"Governance 1"
									)
								}
								className="w-full px-3 py-2 bg-orange-500 text-white rounded text-sm hover:bg-orange-600 disabled:opacity-50"
								disabled={isGeneratingPDF === "Governance 1-h2c"}
							>
								{isGeneratingPDF === "Governance 1-h2c"
									? "Generating..."
									: "🖼️ html2canvas + jsPDF"}
							</button>
							<button
								onClick={() =>
									downloadWithReactPDF(
										governance1Ref as React.RefObject<HTMLDivElement>,
										"governance-1-react-pdf.pdf",
										"Governance 1"
									)
								}
								className="w-full px-3 py-2 bg-purple-500 text-white rounded text-sm hover:bg-purple-600 disabled:opacity-50"
								disabled={isGeneratingPDF === "Governance 1-rpdf"}
							>
								{isGeneratingPDF === "Governance 1-rpdf"
									? "Generating..."
									: "⚛️ @react-pdf/renderer"}
							</button>
						</div>
					</div>
				</div>
			</div>
			<div
				ref={fullReportRef}
				className="pdf-container"
				style={{
					width: "794px",
					margin: "0 auto",
				}}
			>
				{/* Ensure images are loaded before PDF generation */}
				<style
					dangerouslySetInnerHTML={{
						__html: `
					.pdf-container img {
						max-width: 100%;
						height: auto;
						opacity: 0;
						animation: fadeIn 0.5s ease-in-out forwards;
					}

					@keyframes fadeIn {
						to {
							opacity: 1;
						}
					}

					/* Ensure all images are loaded */
					.pdf-container img[src] {
						animation-delay: 0.2s;
					}
					`,
					}}
				/>
				<div className="report-content">
					<div ref={coverRef}>
						<CoverPage pageNumber={1} />
					</div>
					<div ref={tocRef}>
						<TableOfContents pageNumber={2} />
					</div>
					<div ref={intro1Ref}>
						<IntroductionPage
							pageNumber={3}
							width={794}
							height={1123}
							showFootnotes={showFootnotes}
						/>
					</div>
					<div ref={intro2Ref}>
						<IntroductionPage2
							pageNumber={4}
							width={794}
							height={1123}
							showFootnotes={showFootnotes}
						/>
					</div>
					<div ref={intro3Ref}>
						<IntroductionPage3
							pageNumber={5}
							width={794}
							height={1123}
							showFootnotes={showFootnotes}
						/>
					</div>
					<div ref={internal1Ref}>
						<InternalBarriersPage1
							pageNumber={6}
							width={794}
							height={1123}
							showFootnotes={showFootnotes}
						/>
					</div>
					<div ref={internal2Ref}>
					 <InternalBarriersPage2
					  pageNumber={7}
					  width={794}
					  height={1123}
					  							showFootnotes={showFootnotes}
					  						/>					</div>
					<div ref={internal3Ref}>
						<InternalBarriersPage3
							pageNumber={8}
							width={794}
							height={1123}
							showFootnotes={showFootnotes}
						/>
					</div>
					<div ref={externalRef}>
						<ExternalBarriersPage
							pageNumber={9}
							width={794}
							height={1123}
							showFootnotes={showFootnotes}
						/>
					</div>
					<div ref={esg8Ref}>
						<ESGPage8
							pageNumber={10}
							width={794}
							height={1123}
							showFootnotes={showFootnotes}
						/>
					</div>
					<div ref={esg9Ref}>
						<ESGPage9
							pageNumber={11}
							width={794}
							height={1123}
							showFootnotes={showFootnotes}
						/>
					</div>
					<div ref={esg10Ref}>
						<ESGPage10
							pageNumber={12}
							width={794}
							height={1123}
							showFootnotes={showFootnotes}
						/>
					</div>
					<div ref={esg11Ref}>
						<ESGPage11
							pageNumber={13}
							width={794}
							height={1123}
							showFootnotes={showFootnotes}
						/>
					</div>
					<div ref={esg12Ref}>
						<ESGPage12
							pageNumber={14}
							width={794}
							height={1123}
							showFootnotes={showFootnotes}
						/>
					</div>
					<div ref={esg13Ref}>
						<ESGPage13
							pageNumber={15}
							width={794}
							height={1123}
							showFootnotes={showFootnotes}
						/>
					</div>
					<div ref={endnotes1Ref}>
						<EndnotesPage
							pageNumber={16}
							footnoteStart={1}
							footnoteEnd={45}
							startFromNote={1}
							showHeading={true}
						/>
					</div>
					<div ref={endnotes2Ref}>
						<EndnotesPage
							pageNumber={17}
							footnoteStart={46}
							footnoteEnd={63}
							startFromNote={28}
							showHeading={false}
						/>
					</div>
					<div ref={endpageRef}>
						<Endpage pageNumber={21} />
					</div>
				</div>
			</div>
		</div>
	);
}
