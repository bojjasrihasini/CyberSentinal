import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

/**
 * Generates a PDF report from analysis data with proper formatting and charts.
 * @param {Object} analysisData - The security analysis data.
 * @param {Object} exportOptions - Export configuration options.
 * @returns {Promise<Blob>} PDF blob for download.
 */
export async function generatePDFReport(analysisData, exportOptions = {}) {
  if (!analysisData) {
    throw new Error('Analysis data is required for PDF generation');
  }

  try {
    // Create a hidden container for PDF content
    const pdfContainer = createPDFContainer(analysisData, exportOptions);
    document.body?.appendChild(pdfContainer);

    // Wait for content to render
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Initialize jsPDF
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      putOnlyUsedFonts: true,
      floatPrecision: 16
    });

    // Generate PDF content
    await generatePDFContent(pdf, pdfContainer, analysisData, exportOptions);

    // Clean up
    document.body?.removeChild(pdfContainer);

    // Return PDF as blob
    return pdf?.output('blob');

  } catch (error) {
    console.error('PDF generation failed:', error);
    throw new Error(`PDF generation failed: ${error.message}`);
  }
}

/**
 * Creates a hidden container with formatted content for PDF generation.
 * @param {Object} analysisData - The analysis data.
 * @param {Object} exportOptions - Export options.
 * @returns {HTMLElement} The container element.
 */
function createPDFContainer(analysisData, exportOptions) {
  const container = document.createElement('div');
  container.id = 'pdf-export-container';
  container.style.cssText = `
    position: absolute;
    top: -10000px;
    left: 0;
    width: 800px;
    background: white;
    padding: 40px;
    font-family: 'Arial', sans-serif;
    color: #333;
    line-height: 1.6;
  `;

  // Generate HTML content for PDF
  container.innerHTML = generatePDFHTML(analysisData, exportOptions);
  
  return container;
}

/**
 * Generates the HTML content for the PDF report.
 * @param {Object} analysisData - The analysis data.
 * @param {Object} exportOptions - Export options.
 * @returns {string} HTML content.
 */
function generatePDFHTML(analysisData, exportOptions) {
  const { 
    url, 
    verdict, 
    confidence, 
    reputationScore, 
    securityHeaders, 
    auditScore, 
    timestamp,
    source,
    detailedAnalysis = []
  } = analysisData;

  const verdictColor = getVerdictColor(verdict);
  const verdictText = verdict?.toUpperCase() || 'UNKNOWN';

  return `
    <div style="max-width: 720px; margin: 0 auto;">
      <!-- Header -->
      <div style="text-align: center; margin-bottom: 40px; padding-bottom: 20px; border-bottom: 3px solid #0066cc;">
        <h1 style="color: #0066cc; font-size: 28px; margin: 0 0 10px 0; font-weight: bold;">
          🛡️ CyberSentinel Security Report
        </h1>
        <p style="color: #666; font-size: 14px; margin: 0;">
          Generated on ${new Date(timestamp)?.toLocaleDateString()} at ${new Date(timestamp)?.toLocaleTimeString()}
        </p>
      </div>

      <!-- URL and Verdict -->
      <div style="background: #f8f9fa; border-radius: 8px; padding: 25px; margin-bottom: 30px;">
        <h2 style="color: #333; font-size: 20px; margin: 0 0 15px 0;">Analysis Target</h2>
        <p style="margin: 0 0 15px 0; word-break: break-all; font-size: 14px; color: #555;">
          <strong>URL:</strong> ${url}
        </p>
        
        <div style="display: flex; align-items: center; gap: 20px;">
          <div style="background: ${verdictColor}; color: white; padding: 8px 16px; border-radius: 6px; font-weight: bold;">
            ${verdictText}
          </div>
          <div style="font-size: 14px; color: #666;">
            Confidence: ${confidence}%
          </div>
          <div style="font-size: 12px; color: #888;">
            Source: ${source === 'gemini' ? '🤖 AI Powered' : '⚡ Fallback Analysis'}
          </div>
        </div>
      </div>

      <!-- Key Metrics Grid -->
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 30px;">
        <!-- Reputation Score -->
        <div style="background: white; border: 2px solid #e9ecef; border-radius: 8px; padding: 20px; text-align: center;">
          <div style="color: ${getScoreColor(reputationScore)}; font-size: 32px; font-weight: bold; margin-bottom: 8px;">
            ${reputationScore}/100
          </div>
          <div style="color: #666; font-size: 14px; font-weight: bold;">Reputation Score</div>
        </div>

        <!-- Audit Score -->
        <div style="background: white; border: 2px solid #e9ecef; border-radius: 8px; padding: 20px; text-align: center;">
          <div style="color: ${getScoreColor(auditScore)}; font-size: 32px; font-weight: bold; margin-bottom: 8px;">
            ${auditScore}/100
          </div>
          <div style="color: #666; font-size: 14px; font-weight: bold;">Security Audit Score</div>
        </div>
      </div>

      <!-- Security Headers Analysis -->
      ${exportOptions?.includeCharts !== false ? `
      <div style="margin-bottom: 30px;">
        <h3 style="color: #333; font-size: 18px; margin-bottom: 15px; border-bottom: 2px solid #0066cc; padding-bottom: 5px;">
          🔐 Security Headers Analysis
        </h3>
        
        <div style="background: white; border: 1px solid #dee2e6; border-radius: 8px; padding: 20px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
            <span style="font-weight: bold; color: #333;">Overall Score: ${securityHeaders?.score || 0}/100</span>
            <span style="font-size: 14px; color: #666;">
              ${securityHeaders?.present || 0} present • ${securityHeaders?.missing || 0} missing
            </span>
          </div>
          
          <div style="margin-top: 15px;">
            ${(securityHeaders?.headers || [])?.map(header => `
              <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 0; border-bottom: 1px solid #f0f0f0;">
                <span style="font-size: 14px; color: #333;">${header?.name}</span>
                <span style="color: ${header?.present ? '#28a745' : '#dc3545'}; font-weight: bold; font-size: 14px;">
                  ${header?.present ? '✓ Present' : '✗ Missing'}
                </span>
              </div>
            `)?.join('')}
          </div>
        </div>
      </div>
      ` : ''}

      <!-- Detailed Analysis -->
      ${detailedAnalysis?.length > 0 ? `
      <div style="margin-bottom: 30px;">
        <h3 style="color: #333; font-size: 18px; margin-bottom: 15px; border-bottom: 2px solid #0066cc; padding-bottom: 5px;">
          📊 Detailed Analysis
        </h3>
        
        <div style="background: white; border: 1px solid #dee2e6; border-radius: 8px; padding: 20px;">
          ${detailedAnalysis?.map(finding => `
            <div style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; font-size: 14px; color: #555;">
              • ${finding}
            </div>
          `)?.join('')}
        </div>
      </div>
      ` : ''}

      <!-- Metadata -->
      ${exportOptions?.includeMetadata !== false ? `
      <div style="margin-bottom: 30px;">
        <h3 style="color: #333; font-size: 18px; margin-bottom: 15px; border-bottom: 2px solid #0066cc; padding-bottom: 5px;">
          ℹ️ Analysis Metadata
        </h3>
        
        <div style="background: #f8f9fa; border-radius: 8px; padding: 20px;">
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; font-size: 14px;">
            <div><strong>Analysis Date:</strong> ${new Date(timestamp)?.toLocaleDateString()}</div>
            <div><strong>Analysis Time:</strong> ${new Date(timestamp)?.toLocaleTimeString()}</div>
            <div><strong>Analysis Source:</strong> ${source === 'gemini' ? 'Gemini AI' : 'Fallback System'}</div>
            <div><strong>Report Format:</strong> PDF Export</div>
          </div>
        </div>
      </div>
      ` : ''}

      <!-- Footer -->
      <div style="text-align: center; padding-top: 30px; border-top: 2px solid #dee2e6; color: #666; font-size: 12px;">
        <p style="margin: 0;">Generated by CyberSentinel - Advanced Website Security Analysis Platform</p>
        <p style="margin: 5px 0 0 0;">© ${new Date()?.getFullYear()} CyberSentinel. This report is confidential and intended for authorized use only.</p>
      </div>
    </div>
  `;
}

/**
 * Generates the actual PDF content using html2canvas and jsPDF.
 * @param {jsPDF} pdf - The jsPDF instance.
 * @param {HTMLElement} container - The content container.
 * @param {Object} analysisData - The analysis data.
 * @param {Object} exportOptions - Export options.
 */
async function generatePDFContent(pdf, container, analysisData, exportOptions) {
  try {
    // Configure html2canvas for better quality
    const canvas = await html2canvas(container, {
      scale: 2, // Higher resolution
      useCORS: true,
      allowTaint: false,
      backgroundColor: '#ffffff',
      logging: false,
      imageTimeout: 10000,
      removeContainer: false,
      async: true,
      foreignObjectRendering: true,
      width: container?.offsetWidth,
      height: container?.offsetHeight,
      scrollX: 0,
      scrollY: 0
    });

    // Calculate dimensions for PDF
    const imgData = canvas?.toDataURL('image/png', 1.0);
    const pdfWidth = pdf?.internal?.pageSize?.getWidth();
    const pdfHeight = pdf?.internal?.pageSize?.getHeight();
    const imgWidth = pdfWidth - 20; // 10mm margins on each side
    const imgHeight = (canvas?.height * imgWidth) / canvas?.width;

    let heightLeft = imgHeight;
    let position = 10; // 10mm top margin

    // Add first page
    pdf?.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight, undefined, 'FAST');
    heightLeft -= (pdfHeight - 20); // Account for margins

    // Add additional pages if needed
    while (heightLeft > 0) {
      position = heightLeft - imgHeight + 10; // 10mm top margin
      pdf?.addPage();
      pdf?.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight, undefined, 'FAST');
      heightLeft -= (pdfHeight - 20);
    }

    // Add metadata to PDF
    pdf?.setProperties({
      title: `Security Analysis Report - ${analysisData?.url}`,
      subject: 'Website Security Analysis',
      author: 'CyberSentinel',
      keywords: 'security, analysis, website, cybersecurity',
      creator: 'CyberSentinel Security Platform',
      producer: 'CyberSentinel PDF Generator'
    });

  } catch (error) {
    console.error('Error generating PDF content:', error);
    throw new Error('Failed to render PDF content');
  }
}

/**
 * Gets the appropriate color for a security verdict.
 * @param {string} verdict - The security verdict.
 * @returns {string} CSS color value.
 */
function getVerdictColor(verdict) {
  switch (verdict?.toLowerCase()) {
    case 'safe':
      return '#28a745';
    case 'warning':
      return '#ffc107';
    case 'unsafe':
      return '#dc3545';
    default:
      return '#6c757d';
  }
}

/**
 * Gets the appropriate color for a numeric score.
 * @param {number} score - The score (0-100).
 * @returns {string} CSS color value.
 */
function getScoreColor(score) {
  if (score >= 80) return '#28a745';
  if (score >= 60) return '#ffc107';
  return '#dc3545';
}

/**
 * Downloads a PDF blob with proper filename.
 * @param {Blob} pdfBlob - The PDF blob.
 * @param {string} filename - The desired filename.
 */
export function downloadPDF(pdfBlob, filename = 'security-report.pdf') {
  try {
    const url = URL.createObjectURL(pdfBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body?.appendChild(link);
    link?.click();
    document.body?.removeChild(link);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Error downloading PDF:', error);
    throw new Error('Failed to download PDF file');
  }
}