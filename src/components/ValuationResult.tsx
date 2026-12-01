import React, { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { format, addDays } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { escapeHtml } from "@/lib/sanitize";
import { FileText, FileImage, Pencil } from "lucide-react";

interface ValuationResultProps {
  make: string;
  model: string;
  year: number;
  estimatedValue: number;
  valueRange: {
    min: number;
    max: number;
  };
  originalValue?: number;
  depreciation?: number;
  depreciationPercentage?: number;
  confidenceScore?: number;
  marketDemand?: string;
  insuranceType?: string;
  valuationBreakdown?: {
    baseValue: number;
    ageImpact: number;
    kilometersImpact: number;
    conditionImpact: number;
    historyImpact: number;
    marketDemandImpact: number;
    locationImpact: number;
  };
  multiplierBreakdown?: {
    segment: number;
    age: number;
    ageResidualPct: number;
    kmMultiplier: number;
    kmBandLabel: string;
    ownerMultiplier: number;
    conditionMultiplier: number;
    fuelMultiplier: number;
    locationMultiplier: number;
    finalValue: number;
  };
  comparables?: Array<{
    description: string;
    price: number;
    difference: string;
  }>;
  resetForm: () => void;
  onEditSection?: (step: number) => void;
  validUntil?: Date;
  cityFactorDescription?: string;
  purchasePrice?: number;
}

const formatCurrency = (value: number): string => {
  if (value >= 100000) {
    const lakhs = value / 100000;
    return `₹ ${lakhs.toFixed(2)} Lakh`;
  }
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);
};

const SectionEditButton = ({ onClick, label }: { onClick: () => void; label: string }) => (
  <Button
    variant="ghost"
    size="sm"
    onClick={onClick}
    className="text-primary hover:text-primary/80 hover:bg-primary/10 gap-1.5 text-xs"
  >
    <Pencil className="h-3 w-3" />
    Edit {label}
  </Button>
);

const ValuationResult = ({
  make,
  model,
  year,
  estimatedValue,
  valueRange,
  originalValue,
  depreciation,
  depreciationPercentage,
  confidenceScore,
  marketDemand,
  insuranceType,
  valuationBreakdown,
  multiplierBreakdown,
  comparables,
  resetForm,
  onEditSection,
  validUntil,
  cityFactorDescription,
  purchasePrice,
}: ValuationResultProps) => {
  const { toast } = useToast();
  const reportRef = useRef<HTMLDivElement>(null);
  const today = new Date();
  const validityDate = validUntil || addDays(today, 5);
  
  const getConfidenceColor = (score: number | undefined) => {
    if (!score) return "bg-gray-500";
    if (score >= 85) return "bg-green-500";
    if (score >= 70) return "bg-yellow-500";
    return "bg-orange-500";
  };
  
  const getDemandBadge = (demand: string | undefined) => {
    if (!demand) return null;
    switch (demand) {
      case "High":
        return <Badge className="bg-green-500">High Demand</Badge>;
      case "Average":
        return <Badge className="bg-yellow-500">Average Demand</Badge>;
      case "Below Average":
        return <Badge className="bg-orange-500">Below Average Demand</Badge>;
      default:
        return null;
    }
  };

  // Build a print-friendly clone with explicit light colors so html2canvas
  // doesn't choke on CSS variables, gradients, or bg-clip-text.
  const buildPrintableClone = (): { wrapper: HTMLDivElement; cleanup: () => void } => {
    const wrapper = document.createElement("div");
    wrapper.style.position = "fixed";
    wrapper.style.left = "-10000px";
    wrapper.style.top = "0";
    wrapper.style.width = "800px";
    wrapper.style.padding = "32px";
    wrapper.style.background = "#ffffff";
    wrapper.style.color = "#0f172a";
    wrapper.style.fontFamily = "'Outfit', system-ui, -apple-system, sans-serif";
    wrapper.style.fontSize = "14px";
    wrapper.style.lineHeight = "1.5";

    const formatINR = (v: number) => {
      if (v >= 100000) return `Rs. ${(v / 100000).toFixed(2)} Lakh`;
      return `Rs. ${new Intl.NumberFormat("en-IN").format(Math.round(v))}`;
    };

    const row = (label: string, value: string, color = "#0f172a") =>
      `<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #f1f5f9;">
        <span style="color:#64748b;">${escapeHtml(label)}</span>
        <span style="color:${color};font-weight:600;">${escapeHtml(value)}</span>
      </div>`;

    const breakdownHTML = valuationBreakdown ? `
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:20px;margin-top:20px;">
        <h3 style="margin:0 0 12px;font-family:'Syne',sans-serif;font-size:18px;color:#0f172a;">Valuation Breakdown</h3>
        ${row("Base Value", formatINR(valuationBreakdown.baseValue))}
        ${row("Age Impact", formatINR(valuationBreakdown.ageImpact), valuationBreakdown.ageImpact >= 0 ? "#16a34a" : "#dc2626")}
        ${row("Kilometers Impact", formatINR(valuationBreakdown.kilometersImpact), valuationBreakdown.kilometersImpact >= 0 ? "#16a34a" : "#dc2626")}
        ${row("Condition Impact", formatINR(valuationBreakdown.conditionImpact), valuationBreakdown.conditionImpact >= 0 ? "#16a34a" : "#dc2626")}
        ${row("History Impact", formatINR(valuationBreakdown.historyImpact), valuationBreakdown.historyImpact >= 0 ? "#16a34a" : "#dc2626")}
        ${row("Market Demand Impact", formatINR(valuationBreakdown.marketDemandImpact), valuationBreakdown.marketDemandImpact >= 0 ? "#16a34a" : "#dc2626")}
        ${row("Location Impact", formatINR(valuationBreakdown.locationImpact), valuationBreakdown.locationImpact >= 0 ? "#16a34a" : "#dc2626")}
      </div>` : "";

    const purchaseHTML = purchasePrice ? `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:20px;">
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:16px;">
          <div style="color:#64748b;font-size:12px;margin-bottom:6px;">Purchase Price</div>
          <div style="font-size:22px;font-weight:700;color:#0f172a;">${escapeHtml(formatINR(purchasePrice))}</div>
        </div>
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:16px;">
          <div style="color:#64748b;font-size:12px;margin-bottom:6px;">${purchasePrice > estimatedValue ? "Depreciation" : "Appreciation"}</div>
          <div style="font-size:22px;font-weight:700;color:${purchasePrice > estimatedValue ? "#dc2626" : "#16a34a"};">
            ${purchasePrice > estimatedValue ? "-" : "+"}${escapeHtml(formatINR(Math.abs(estimatedValue - purchasePrice)))}
          </div>
        </div>
      </div>` : "";

    const comparablesHTML = comparables && comparables.length > 0 ? `
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:20px;margin-top:20px;">
        <h3 style="margin:0 0 12px;font-family:'Syne',sans-serif;font-size:18px;color:#0f172a;">Comparable Listings</h3>
        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          <thead><tr style="background:#f1f5f9;">
            <th style="text-align:left;padding:8px;color:#475569;">Description</th>
            <th style="text-align:left;padding:8px;color:#475569;">Price</th>
            <th style="text-align:left;padding:8px;color:#475569;">Difference</th>
          </tr></thead>
          <tbody>
            ${comparables.map(c => `<tr style="border-top:1px solid #e2e8f0;">
              <td style="padding:8px;color:#0f172a;">${escapeHtml(c.description)}</td>
              <td style="padding:8px;color:#0f172a;">${escapeHtml(formatINR(c.price))}</td>
              <td style="padding:8px;color:#0f172a;">${escapeHtml(c.difference)}</td>
            </tr>`).join("")}
          </tbody>
        </table>
      </div>` : "";

    wrapper.innerHTML = `
      <div style="border-bottom:3px solid #FF5722;padding-bottom:16px;margin-bottom:20px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div>
            <h1 style="margin:0;font-family:'Syne',sans-serif;font-size:26px;color:#0f172a;letter-spacing:-0.5px;">Car Valuation Report</h1>
            <p style="margin:6px 0 0;color:#64748b;font-size:14px;">${escapeHtml(make)} ${escapeHtml(model)}, ${escapeHtml(year)}</p>
          </div>
          ${confidenceScore ? `<div style="text-align:right;">
            <div style="color:#64748b;font-size:12px;">Confidence</div>
            <div style="font-size:22px;font-weight:700;color:#FF5722;">${escapeHtml(confidenceScore)}%</div>
          </div>` : ""}
        </div>
      </div>

      <div style="background:linear-gradient(135deg,#FFF7ED,#FFEDD5);border:2px solid #FF5722;border-radius:16px;padding:28px;text-align:center;">
        <div style="color:#92400e;font-size:13px;margin-bottom:6px;">Final Calculated Price</div>
        <div style="font-family:'Syne',sans-serif;font-size:40px;font-weight:800;color:#c2410c;letter-spacing:-1px;">${escapeHtml(formatINR(estimatedValue))}</div>
        <div style="color:#78350f;font-size:13px;margin-top:6px;">Range: ${escapeHtml(formatINR(valueRange.min))} - ${escapeHtml(formatINR(valueRange.max))}</div>
        <div style="color:#9a3412;font-size:12px;margin-top:10px;font-style:italic;">Valid until ${escapeHtml(format(validityDate, "dd MMM yyyy"))} (5 days)</div>
      </div>

      ${purchaseHTML}
      ${cityFactorDescription ? `<div style="background:#FFF7ED;border:1px solid #FED7AA;border-radius:12px;padding:14px;margin-top:20px;">
        <div style="color:#c2410c;font-weight:600;font-size:13px;margin-bottom:4px;">Location Impact</div>
        <div style="color:#0f172a;font-size:13px;">${escapeHtml(cityFactorDescription)}</div>
      </div>` : ""}
      ${breakdownHTML}
      ${comparablesHTML}
      ${insuranceType ? `<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:14px;margin-top:20px;">
        <div style="color:#64748b;font-size:12px;">Current Insurance Type</div>
        <div style="color:#0f172a;font-weight:600;">${escapeHtml(insuranceType)}</div>
      </div>` : ""}

      <div style="margin-top:24px;padding:14px;background:#f1f5f9;border-radius:10px;font-size:11px;color:#64748b;line-height:1.5;">
        This valuation is based on the information provided and current market data. Actual selling prices may vary depending on negotiations and additional factors not captured in this assessment.
      </div>
      <div style="margin-top:16px;text-align:center;font-size:11px;color:#94a3b8;">
        Generated on ${escapeHtml(format(new Date(), "dd MMM yyyy, HH:mm"))} · CarPricePro · Created by Keshav Sharma
      </div>
    `;

    document.body.appendChild(wrapper);
    return { wrapper, cleanup: () => document.body.removeChild(wrapper) };
  };

  const handleDownloadPDF = async () => {
    const { wrapper, cleanup } = buildPrintableClone();
    try {
      toast({ title: "Preparing PDF...", description: "Please wait while we generate your report." });
      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import("html2canvas"),
        import("jspdf"),
      ]);
      const canvas = await html2canvas(wrapper, { scale: 2, backgroundColor: "#ffffff", logging: false, useCORS: true });
      const imgData = canvas.toDataURL("image/jpeg", 0.95);
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const pageWidth = 210;
      const pageHeight = 297;
      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;
      pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      while (heightLeft > 0) {
        position -= pageHeight;
        pdf.addPage();
        pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      pdf.save(`${make}-${model}-valuation-${format(new Date(), "yyyy-MM-dd")}.pdf`);
      toast({ title: "PDF Downloaded", description: "Your valuation report has been downloaded successfully." });
    } catch (error) {
      console.error("PDF generation error:", error);
      toast({ variant: "destructive", title: "Download failed", description: "There was an error generating your PDF. Please try again." });
    } finally {
      cleanup();
    }
  };

  const handleDownloadImage = async () => {
    const { wrapper, cleanup } = buildPrintableClone();
    try {
      toast({ title: "Preparing Image...", description: "Please wait while we generate your report." });
      const { default: html2canvas } = await import("html2canvas");
      const canvas = await html2canvas(wrapper, { scale: 2, backgroundColor: "#ffffff", logging: false, useCORS: true });
      const link = document.createElement("a");
      link.download = `${make}-${model}-valuation-${format(new Date(), "yyyy-MM-dd")}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      toast({ title: "Image Downloaded", description: "Your valuation report has been downloaded as an image." });
    } catch (error) {
      console.error("Image generation error:", error);
      toast({ variant: "destructive", title: "Download failed", description: "There was an error generating your image. Please try again." });
    } finally {
      cleanup();
    }
  };

  const handlePrintReport = () => {
    const { wrapper, cleanup } = buildPrintableClone();
    try {
      const iframe = document.createElement("iframe");
      iframe.style.position = "fixed";
      iframe.style.right = "0";
      iframe.style.bottom = "0";
      iframe.style.width = "0";
      iframe.style.height = "0";
      iframe.style.border = "0";
      document.body.appendChild(iframe);

      const doc = iframe.contentWindow?.document;
      if (!doc) {
        toast({ variant: "destructive", title: "Print failed", description: "Could not initialize print view." });
        document.body.removeChild(iframe);
        cleanup();
        return;
      }

      doc.open();
      doc.write(`<!DOCTYPE html><html><head><title>${escapeHtml(make)} ${escapeHtml(model)} - Valuation Report</title>
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Syne:wght@600;700;800&display=swap" rel="stylesheet">
        <style>
          body{margin:0;padding:24px;background:#fff;font-family:'Outfit',sans-serif;color:#0f172a;}
          @media print{body{padding:0;}}
        </style>
        </head><body>${wrapper.innerHTML}</body></html>`);
      doc.close();

      const cleanupAll = () => {
        if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
        cleanup();
      };

      const triggerPrint = () => {
        try {
          iframe.contentWindow?.focus();
          iframe.contentWindow?.print();
        } catch (e) {
          console.error("Print invocation error:", e);
        }
        const win = iframe.contentWindow;
        if (win) {
          win.onafterprint = () => setTimeout(cleanupAll, 100);
        }
        setTimeout(cleanupAll, 60000);
      };

      setTimeout(triggerPrint, 700);
    } catch (error) {
      console.error("Print error:", error);
      toast({ variant: "destructive", title: "Print failed", description: "There was an error printing your report. Please try again." });
      cleanup();
    }
  };
  
  return (
    <div className="space-y-6">
      <Card className="shadow-lg border border-border bg-card text-card-foreground">
        <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent border-b border-border">
          <div className="flex items-center justify-between mb-2">
            <CardTitle className="text-2xl font-bold text-foreground">
              Car Valuation Report
            </CardTitle>
            {confidenceScore && (
              <div className="flex items-center">
                <span className="text-sm text-muted-foreground mr-2">Confidence Score:</span>
                <div className="flex items-center">
                  <div className={`w-3 h-3 rounded-full mr-1 ${getConfidenceColor(confidenceScore)}`}></div>
                  <span className="font-bold text-foreground">{confidenceScore}%</span>
                </div>
              </div>
            )}
          </div>
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {make} {model}, {year}
            </p>
            {onEditSection && (
              <SectionEditButton onClick={() => onEditSection(1)} label="Car Details" />
            )}
          </div>
          {marketDemand && (
            <div className="mt-2">
              {getDemandBadge(marketDemand)}
            </div>
          )}
        </CardHeader>
        
        <CardContent className="pt-6" ref={reportRef}>
          <div className="grid gap-6">
            {/* Valuation Result Box */}
            <div className="text-center bg-gradient-to-br from-primary/10 to-primary/5 p-6 rounded-lg border-2 border-primary/30">
              <div className="flex justify-center mb-4">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-background px-3 py-1 text-[11px] font-medium text-muted-foreground shadow-sm"
                  aria-label="Valuation Engine Powered by Keshav Motors"
                >
                  <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-primary text-primary-foreground text-[8px] font-bold" aria-hidden="true">✓</span>
                  Valuation Engine Powered by <span className="font-semibold text-foreground">Keshav Motors</span>
                </span>
              </div>
              <div className="text-sm text-muted-foreground mb-1">Final Calculated Price</div>
              <div className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                {formatCurrency(estimatedValue)}
              </div>
              <div className="text-sm text-muted-foreground">
                Range: {formatCurrency(valueRange.min)} - {formatCurrency(valueRange.max)}
              </div>
              <div className="text-primary font-medium mt-4 text-sm italic">
                This valuation is valid until {format(validityDate, "dd MMM yyyy")} (5 days)
              </div>
              {purchasePrice && (
                <div className="mt-3 text-xs text-primary bg-primary/15 px-3 py-1 rounded-full inline-block">
                  ✓ Includes purchase price-based adjustment
                </div>
              )}
            </div>

            {/* Edit Sections Bar */}
            {onEditSection && (
              <div className="flex flex-wrap gap-2 justify-center p-3 bg-muted/50 rounded-lg border border-border">
                <span className="text-xs text-muted-foreground self-center mr-1">Quick Edit:</span>
                <SectionEditButton onClick={() => onEditSection(1)} label="Car Details" />
                <SectionEditButton onClick={() => onEditSection(2)} label="Usage & Condition" />
                <SectionEditButton onClick={() => onEditSection(3)} label="Registration" />
              </div>
            )}
            
            {/* Purchase Price Comparison */}
            {purchasePrice && (
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-muted/40 border border-border p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-primary mb-2">Purchase Price</h3>
                    {onEditSection && <SectionEditButton onClick={() => onEditSection(2)} label="" />}
                  </div>
                  <div className="text-2xl font-bold mb-2 text-foreground">{formatCurrency(purchasePrice)}</div>
                  <p className="text-sm text-muted-foreground">Your original investment</p>
                </div>
                <div className="bg-muted/40 border border-border p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-foreground mb-2">Value Difference</h3>
                  <div className="text-2xl font-bold mb-2">
                    {purchasePrice > estimatedValue ? (
                      <span className="text-red-400">-{formatCurrency(purchasePrice - estimatedValue)}</span>
                    ) : (
                      <span className="text-green-400">+{formatCurrency(estimatedValue - purchasePrice)}</span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {purchasePrice > estimatedValue ? "Depreciation" : "Appreciation"} from purchase price
                  </p>
                </div>
              </div>
            )}
            
            {/* Expert Consultancy Box */}
            <div className="bg-primary/10 p-5 rounded-lg border border-primary/30">
              <h3 className="text-lg font-semibold text-primary mb-2">Expert Consultancy</h3>
              <p className="mb-3 text-foreground/80">
                For a more precise valuation from our automotive experts, considering all detailed aspects of your car's condition, contact us directly.
              </p>
              <div className="flex justify-center mt-2">
                <a 
                  href="https://wa.me/919888124226" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-green-600 hover:bg-green-700 text-white font-medium px-5 py-2 rounded-full inline-flex items-center transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                  </svg>
                  Contact Expert Now
                </a>
              </div>
            </div>
            
            {cityFactorDescription && (
              <div className="bg-primary/10 border border-primary/20 p-4 rounded-lg text-sm">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-primary">Location Impact:</p>
                  {onEditSection && <SectionEditButton onClick={() => onEditSection(3)} label="Location" />}
                </div>
                <p className="text-foreground/80">{cityFactorDescription}</p>
              </div>
            )}

            {multiplierBreakdown && (
              <div className="bg-muted/40 border border-border p-4 rounded-lg">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-lg font-semibold text-foreground">How We Got This Price</h3>
                  <Badge variant="secondary" className="text-xs">
                    Segment {multiplierBreakdown.segment}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mb-4">
                  Each factor below adjusts the base value to arrive at the final price.
                </p>
                <div className="space-y-2">
                  {(() => {
                    const pct = (m: number) => {
                      const diff = Math.round((m - 1) * 1000) / 10;
                      if (diff === 0) return "no change";
                      return `${diff > 0 ? "+" : ""}${diff}%`;
                    };
                    const tone = (m: number) =>
                      m > 1 ? "text-green-400" : m < 1 ? "text-red-400" : "text-muted-foreground";
                    const rows = [
                      {
                        label: "Age residual",
                        note: `${multiplierBreakdown.age} yr old`,
                        value: `${multiplierBreakdown.ageResidualPct}% of base`,
                        cls: "text-foreground",
                      },
                      {
                        label: "Kilometers",
                        note: multiplierBreakdown.kmBandLabel,
                        value: `×${multiplierBreakdown.kmMultiplier.toFixed(2)} (${pct(multiplierBreakdown.kmMultiplier)})`,
                        cls: tone(multiplierBreakdown.kmMultiplier),
                      },
                      {
                        label: "Owners",
                        note: "ownership history",
                        value: `×${multiplierBreakdown.ownerMultiplier.toFixed(2)} (${pct(multiplierBreakdown.ownerMultiplier)})`,
                        cls: tone(multiplierBreakdown.ownerMultiplier),
                      },
                      {
                        label: "Condition",
                        note: "service, accidents, wear",
                        value: `×${multiplierBreakdown.conditionMultiplier.toFixed(2)} (${pct(multiplierBreakdown.conditionMultiplier)})`,
                        cls: tone(multiplierBreakdown.conditionMultiplier),
                      },
                      {
                        label: "Fuel type",
                        note: "demand & regulations",
                        value: `×${multiplierBreakdown.fuelMultiplier.toFixed(2)} (${pct(multiplierBreakdown.fuelMultiplier)})`,
                        cls: tone(multiplierBreakdown.fuelMultiplier),
                      },
                      {
                        label: "Location",
                        note: "city market",
                        value: `×${multiplierBreakdown.locationMultiplier.toFixed(2)} (${pct(multiplierBreakdown.locationMultiplier)})`,
                        cls: tone(multiplierBreakdown.locationMultiplier),
                      },
                    ];
                    return rows.map((r) => (
                      <div
                        key={r.label}
                        className="flex items-center justify-between py-2 border-b border-border/60 last:border-0"
                      >
                        <div>
                          <div className="text-sm font-medium text-foreground">{r.label}</div>
                          <div className="text-xs text-muted-foreground">{r.note}</div>
                        </div>
                        <span className={`text-sm font-semibold ${r.cls}`}>{r.value}</span>
                      </div>
                    ));
                  })()}
                </div>
                <Separator className="my-3" />
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-foreground">Final price</span>
                  <span className="text-lg font-bold text-primary">
                    {formatCurrency(multiplierBreakdown.finalValue)}
                  </span>
                </div>
              </div>
            )}
            
            
            {valuationBreakdown && (
              <div className="bg-muted/40 border border-border p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-foreground mb-2">Valuation Breakdown</h3>
                <div className="space-y-3 text-foreground/90">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Base Value:</span>
                    <span>{formatCurrency(valuationBreakdown.baseValue)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Age Impact:</span>
                    <span className={valuationBreakdown.ageImpact >= 0 ? "text-green-400" : "text-red-400"}>
                      {formatCurrency(valuationBreakdown.ageImpact)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Kilometers Impact:</span>
                    <span className={valuationBreakdown.kilometersImpact >= 0 ? "text-green-400" : "text-red-400"}>
                      {formatCurrency(valuationBreakdown.kilometersImpact)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Condition Impact:</span>
                    <span className={valuationBreakdown.conditionImpact >= 0 ? "text-green-400" : "text-red-400"}>
                      {formatCurrency(valuationBreakdown.conditionImpact)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">History Impact:</span>
                    <span className={valuationBreakdown.historyImpact >= 0 ? "text-green-400" : "text-red-400"}>
                      {formatCurrency(valuationBreakdown.historyImpact)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Market Demand Impact:</span>
                    <span className={valuationBreakdown.marketDemandImpact >= 0 ? "text-green-400" : "text-red-400"}>
                      {formatCurrency(valuationBreakdown.marketDemandImpact)}
                    </span>
                  </div>
                   <div className="flex justify-between">
                    <span className="text-muted-foreground">Location Impact:</span>
                    <span className={valuationBreakdown.locationImpact >= 0 ? "text-green-400" : "text-red-400"}>
                      {formatCurrency(valuationBreakdown.locationImpact)}
                    </span>
                  </div>
                </div>
              </div>
            )}
            
            {comparables && comparables.length > 0 && (
              <div className="bg-muted/40 border border-border p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-foreground mb-2">Comparable Listings</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[200px]">Description</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Difference</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {comparables.map((comparable, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{comparable.description}</TableCell>
                        <TableCell>{formatCurrency(comparable.price)}</TableCell>
                        <TableCell>{comparable.difference}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
            
            {insuranceType && (
              <div className="bg-muted/40 border border-border p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-sm font-medium text-foreground">Current Insurance Type</h3>
                    <p className="text-muted-foreground">{insuranceType}</p>
                  </div>
                  {onEditSection && <SectionEditButton onClick={() => onEditSection(3)} label="" />}
                </div>
              </div>
            )}
            
            <div className="bg-primary/10 border border-primary/20 p-4 rounded-lg">
              <p className="text-sm text-foreground/80">
                This valuation is based on the information provided and current market data. Actual selling prices may vary depending on negotiations and additional factors not captured in this assessment.
              </p>
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="flex flex-col sm:flex-row gap-4 justify-between pt-6 border-t border-border bg-muted/30">
          <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
            <Button variant="outline" onClick={resetForm} className="min-w-[140px]">
              Start New Valuation
            </Button>
            <div className="flex flex-wrap gap-2">
              <Button 
                variant="secondary" 
                onClick={handleDownloadPDF}
                className="inline-flex items-center min-w-[100px]"
              >
                <FileText className="mr-2 h-4 w-4" />
                PDF
              </Button>
              <Button 
                variant="secondary" 
                onClick={handleDownloadImage}
                className="inline-flex items-center min-w-[100px]"
              >
                <FileImage className="mr-2 h-4 w-4" />
                Image
              </Button>
            </div>
          </div>
          <Button 
            variant="default" 
            size="lg"
            className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-primary-foreground font-semibold px-6 py-3 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 min-w-[140px]" 
            onClick={handlePrintReport}
          >
            Print Report
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default ValuationResult;
