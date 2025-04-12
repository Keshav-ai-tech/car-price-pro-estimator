
import React from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Info, 
  CheckCircle, 
  XCircle, 
  TrendingUp, 
  BarChart3, 
  MapPin,
  Award,
  Clock,
  Car,
  AlertTriangle,
  ExternalLink,
  Shield,
  Download,
  FileText
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import jsPDF from "jspdf";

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
  comparables?: Array<{
    description: string;
    price: number;
    difference: string;
  }>;
  resetForm: () => void;
}

const formatCurrency = (amount: number): string => {
  const formatted = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
  
  // For values over 1 lakh, show in lakhs format
  if (amount >= 100000) {
    const inLakhs = amount / 100000;
    return `${formatted} (${inLakhs.toFixed(2)} Lakhs)`;
  }
  
  return formatted;
};

// Format positive/negative impact values
const formatImpact = (amount: number): { value: string, positive: boolean } => {
  const isPositive = amount >= 0;
  const formatted = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.abs(amount));
  
  return {
    value: formatted,
    positive: isPositive
  };
};

const ValuationResult = ({
  make,
  model,
  year,
  estimatedValue,
  valueRange,
  originalValue,
  depreciation,
  depreciationPercentage,
  confidenceScore = 85,
  marketDemand = "Average",
  insuranceType,
  valuationBreakdown,
  comparables,
  resetForm,
}: ValuationResultProps) => {
  // Determine market demand badge color
  const getDemandBadgeColor = (demand: string) => {
    switch(demand) {
      case "High": return "bg-green-500 hover:bg-green-600";
      case "Average": return "bg-blue-500 hover:bg-blue-600";
      default: return "bg-yellow-500 hover:bg-yellow-600";
    }
  };

  // Get confidence level text
  const getConfidenceText = (score: number) => {
    if (score >= 90) return "Very High";
    if (score >= 80) return "High";
    if (score >= 70) return "Good";
    if (score >= 60) return "Moderate";
    return "Fair";
  };

  // WhatsApp consultation link
  const whatsappLink = "https://wa.me/919888124226";

  // Function to generate and download PDF report
  const downloadPdfReport = () => {
    // Create a new PDF document
    const pdf = new jsPDF();
    const pageWidth = pdf.internal.pageSize.getWidth();
    let yPosition = 20;
    const lineHeight = 8;
    
    // Add logo or header
    pdf.setFillColor(0, 64, 128);
    pdf.rect(0, 0, pageWidth, 15, 'F');
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(12);
    pdf.text("CAR PRICE PRO - OFFICIAL VALUATION REPORT", pageWidth / 2, 10, { align: "center" });
    
    // Add car information
    pdf.setTextColor(0, 0, 0);
    pdf.setFontSize(18);
    yPosition += 10;
    pdf.text(`${year} ${make} ${model} Valuation Report`, pageWidth / 2, yPosition, { align: "center" });
    
    // Add valuation details
    pdf.setFontSize(12);
    yPosition += 15;
    pdf.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, yPosition);
    yPosition += lineHeight;
    pdf.text(`Confidence Score: ${confidenceScore}% (${getConfidenceText(confidenceScore)})`, 20, yPosition);
    
    // Add estimated market value
    yPosition += 15;
    pdf.setFontSize(14);
    pdf.text("Estimated Market Value:", 20, yPosition);
    yPosition += 10;
    pdf.setFontSize(20);
    const formattedValue = new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(estimatedValue);
    pdf.text(formattedValue, pageWidth / 2, yPosition, { align: "center" });
    
    yPosition += 10;
    pdf.setFontSize(12);
    const valueRangeText = `Value Range: ${new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(valueRange.min)} - ${new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(valueRange.max)}`;
    pdf.text(valueRangeText, pageWidth / 2, yPosition, { align: "center" });
    
    // Market demand
    yPosition += 10;
    pdf.text(`Market Demand: ${marketDemand}`, pageWidth / 2, yPosition, { align: "center" });
    
    // Add valuation breakdown
    yPosition += 20;
    pdf.setFontSize(16);
    pdf.text("Valuation Breakdown", 20, yPosition);
    
    if (valuationBreakdown) {
      yPosition += 10;
      pdf.setFontSize(12);
      pdf.text("Base Value:", 20, yPosition);
      pdf.text(formatCurrency(valuationBreakdown.baseValue), 120, yPosition);
      
      yPosition += lineHeight;
      pdf.text("Age Impact:", 20, yPosition);
      pdf.text(formatCurrency(valuationBreakdown.ageImpact), 120, yPosition);
      
      yPosition += lineHeight;
      pdf.text("Kilometers Impact:", 20, yPosition);
      pdf.text(formatCurrency(valuationBreakdown.kilometersImpact), 120, yPosition);
      
      yPosition += lineHeight;
      pdf.text("Condition Impact:", 20, yPosition);
      pdf.text(formatCurrency(valuationBreakdown.conditionImpact), 120, yPosition);
      
      yPosition += lineHeight;
      pdf.text("History Impact:", 20, yPosition);
      pdf.text(formatCurrency(valuationBreakdown.historyImpact), 120, yPosition);
      
      yPosition += lineHeight;
      pdf.text("Market Demand Impact:", 20, yPosition);
      pdf.text(formatCurrency(valuationBreakdown.marketDemandImpact), 120, yPosition);
      
      yPosition += lineHeight;
      pdf.text("Location Impact:", 20, yPosition);
      pdf.text(formatCurrency(valuationBreakdown.locationImpact), 120, yPosition);
    }
    
    // Add depreciation stats
    if (originalValue && depreciation && depreciationPercentage) {
      yPosition += 20;
      pdf.setFontSize(16);
      pdf.text("Depreciation Information", 20, yPosition);
      
      yPosition += 10;
      pdf.setFontSize(12);
      pdf.text("Original Value (New):", 20, yPosition);
      pdf.text(formatCurrency(originalValue), 120, yPosition);
      
      yPosition += lineHeight;
      pdf.text("Total Depreciation:", 20, yPosition);
      pdf.text(formatCurrency(depreciation), 120, yPosition);
      
      yPosition += lineHeight;
      pdf.text("Depreciation Percentage:", 20, yPosition);
      pdf.text(`${depreciationPercentage.toFixed(1)}%`, 120, yPosition);
    }
    
    // Add insurance information
    yPosition += 20;
    pdf.setFontSize(16);
    pdf.text("Insurance Estimate", 20, yPosition);
    
    yPosition += 10;
    pdf.setFontSize(12);
    pdf.text("Estimated Annual Premium:", 20, yPosition);
    pdf.text(`${formatCurrency(Math.round(estimatedValue * 0.03))} - ${formatCurrency(Math.round(estimatedValue * 0.045))}`, 120, yPosition);
    
    if (insuranceType) {
      yPosition += lineHeight;
      pdf.text("Insurance Type:", 20, yPosition);
      pdf.text(insuranceType, 120, yPosition);
    }
    
    // Add footer with contact info
    yPosition = pdf.internal.pageSize.getHeight() - 30;
    pdf.setFontSize(10);
    pdf.text("Car Price Pro - South City, Ludhiana, Punjab, India", pageWidth / 2, yPosition, { align: "center" });
    yPosition += 5;
    pdf.text("Phone: +91 9888124226 | Email: info.carpricepro555@gmail.com", pageWidth / 2, yPosition, { align: "center" });
    yPosition += 5;
    pdf.text("This report is generated based on market data and industry standards.", pageWidth / 2, yPosition, { align: "center" });
    
    // Download the PDF
    pdf.save(`${make}_${model}_${year}_valuation_report.pdf`);
  };

  return (
    <div className="my-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Card className="shadow-lg border-2 border-carprimary">
        <CardHeader className="bg-gradient-to-r from-carprimary to-blue-700 text-white">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center">
            <div>
              <CardTitle className="text-2xl font-bold">Your Car Valuation Result</CardTitle>
              <CardDescription className="text-gray-100">
                Estimated market value for your {year} {make} {model}
              </CardDescription>
            </div>
            
            {confidenceScore && (
              <div className="mt-4 md:mt-0 flex items-center bg-white/20 rounded-full px-4 py-2">
                <Award className="h-5 w-5 mr-2" />
                <div>
                  <div className="text-sm font-medium">Confidence Score</div>
                  <div className="flex items-center">
                    <span className="text-lg font-bold">{confidenceScore}%</span>
                    <span className="ml-2 text-xs">({getConfidenceText(confidenceScore)})</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="mb-6 text-center">
            <h3 className="text-lg text-gray-600 mb-2">Estimated Market Value</h3>
            <div className="text-4xl font-bold text-carprimary mb-2">
              {formatCurrency(estimatedValue)}
            </div>
            <p className="text-gray-500 mb-3">
              Value Range: {formatCurrency(valueRange.min)} - {formatCurrency(valueRange.max)}
            </p>
            
            {marketDemand && (
              <div className="flex justify-center">
                <Badge className={`${getDemandBadgeColor(marketDemand)} text-white px-3 py-1 text-sm`}>
                  <TrendingUp className="h-4 w-4 mr-1" />
                  {marketDemand} Market Demand
                </Badge>
              </div>
            )}
          </div>

          <Separator className="my-6" />

          {/* Market comparables */}
          {comparables && comparables.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-medium text-gray-700 mb-3 flex items-center">
                <BarChart3 className="h-5 w-5 text-blue-600 mr-2" />
                Comparable Vehicles in Market
              </h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <ul className="space-y-3">
                  {comparables.map((comp, index) => (
                    <li key={index} className="flex items-center justify-between border-b border-gray-200 pb-2 last:border-0 last:pb-0">
                      <span className="text-sm">{comp.description}</span>
                      <div>
                        <span className="font-medium">{formatCurrency(comp.price)}</span>
                        <Badge className={`ml-2 ${comp.difference.includes("higher") ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}>
                          {comp.difference}
                        </Badge>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Valuation factors */}
          {valuationBreakdown && (
            <div className="mb-6">
              <h3 className="text-lg font-medium text-gray-700 mb-3 flex items-center">
                <Info className="h-5 w-5 text-blue-600 mr-2" />
                Factors Affecting Your Valuation
              </h3>
              <div className="grid grid-cols-1 gap-3">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700 flex items-center">
                      <Clock className="h-4 w-4 text-blue-600 mr-1" />
                      Age & Depreciation
                    </span>
                    <span className={`text-sm text-red-600`}>
                      {formatCurrency(valuationBreakdown.ageImpact)}
                    </span>
                  </div>
                  <Progress value={100} className="h-2 bg-gray-200" />
                </div>
                
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700 flex items-center">
                      <Car className="h-4 w-4 text-blue-600 mr-1" />
                      Kilometers Driven
                    </span>
                    <span className={`text-sm ${valuationBreakdown.kilometersImpact >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {formatImpact(valuationBreakdown.kilometersImpact).value}
                    </span>
                  </div>
                  <Progress value={Math.abs(valuationBreakdown.kilometersImpact / originalValue! * 100)} className="h-2 bg-gray-200" />
                </div>
                
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700 flex items-center">
                      <CheckCircle className="h-4 w-4 text-blue-600 mr-1" />
                      Vehicle Condition
                    </span>
                    <span className={`text-sm ${valuationBreakdown.conditionImpact >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {formatImpact(valuationBreakdown.conditionImpact).value}
                    </span>
                  </div>
                  <Progress value={Math.abs(valuationBreakdown.conditionImpact / originalValue! * 100)} className="h-2 bg-gray-200" />
                </div>
                
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700 flex items-center">
                      <AlertTriangle className="h-4 w-4 text-blue-600 mr-1" />
                      Vehicle History
                    </span>
                    <span className={`text-sm ${valuationBreakdown.historyImpact >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {formatImpact(valuationBreakdown.historyImpact).value}
                    </span>
                  </div>
                  <Progress value={Math.abs(valuationBreakdown.historyImpact / originalValue! * 100)} className="h-2 bg-gray-200" />
                </div>
                
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700 flex items-center">
                      <TrendingUp className="h-4 w-4 text-blue-600 mr-1" />
                      Market Demand
                    </span>
                    <span className={`text-sm ${valuationBreakdown.marketDemandImpact >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {formatImpact(valuationBreakdown.marketDemandImpact).value}
                    </span>
                  </div>
                  <Progress value={Math.abs(valuationBreakdown.marketDemandImpact / originalValue! * 100)} className="h-2 bg-gray-200" />
                </div>
                
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700 flex items-center">
                      <MapPin className="h-4 w-4 text-blue-600 mr-1" />
                      Location Impact
                    </span>
                    <span className={`text-sm ${valuationBreakdown.locationImpact >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {formatImpact(valuationBreakdown.locationImpact).value}
                    </span>
                  </div>
                  <Progress value={Math.abs(valuationBreakdown.locationImpact / originalValue! * 100)} className="h-2 bg-gray-200" />
                </div>
              </div>
            </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {originalValue && (
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-gray-600">Original Value (New)</h3>
                <p className="text-lg font-semibold">{formatCurrency(originalValue)}</p>
              </div>
            )}
            
            {depreciation && (
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-gray-600">Total Depreciation</h3>
                <p className="text-lg font-semibold">{formatCurrency(depreciation)}</p>
                {depreciationPercentage && (
                  <p className="text-sm text-gray-500">{depreciationPercentage.toFixed(1)}% of original value</p>
                )}
              </div>
            )}
          </div>

          {/* Insurance Estimate Section */}
          <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-100">
            <h4 className="flex items-center font-semibold text-gray-700">
              <Shield className="h-5 w-5 text-green-500 mr-2" />
              Estimated Insurance Premium
            </h4>
            <div className="mt-2 flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600">Annual comprehensive insurance</p>
                <p className="text-lg font-medium text-gray-800">
                  {formatCurrency(Math.round(estimatedValue * 0.03))} - {formatCurrency(Math.round(estimatedValue * 0.045))}
                </p>
                {insuranceType && <p className="text-sm text-gray-500">Insurance type: {insuranceType}</p>}
              </div>
              <Button variant="outline" size="sm" className="text-xs h-8">
                Get Quote
              </Button>
            </div>
            <div className="mt-3 text-xs text-gray-500">
              Based on industry standards for your vehicle's make, model, and value. Actual premiums may vary.
            </div>
          </div>

          <div className="mt-6 bg-blue-50 p-4 rounded-lg border border-blue-100">
            <div className="flex items-start">
              <Info className="h-5 w-5 text-blue-600 mr-2 mt-0.5" />
              <div>
                <h4 className="font-medium text-gray-800">Our Valuation Methodology</h4>
                <p className="text-sm text-gray-600 mt-1 mb-2">
                  This valuation is based on comprehensive market data analysis and considers the following factors:
                </p>
                <ul className="mt-2 space-y-1 text-sm">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-1 flex-shrink-0" />
                    <span>Current market demand and pricing trends</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-1 flex-shrink-0" />
                    <span>Vehicle age, condition, and maintenance history</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-1 flex-shrink-0" />
                    <span>Actual transaction prices from dealerships nationwide</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-1 flex-shrink-0" />
                    <span>Regional demand variations and location factors</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-1 flex-shrink-0" />
                    <span>Industry-standard depreciation metrics</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-1 flex-shrink-0" />
                    <span>Certified by automotive industry experts</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col sm:flex-row sm:justify-between bg-gray-50 gap-3">
          <Button variant="outline" onClick={resetForm}>
            New Valuation
          </Button>
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              className="border-carprimary text-carprimary"
              onClick={downloadPdfReport}
            >
              <FileText className="mr-2 h-4 w-4" />
              Download Report
            </Button>
            <Button 
              className="bg-carsecondary hover:bg-gray-800 flex items-center"
              onClick={() => window.open(whatsappLink, '_blank')}
            >
              Get Expert Consultation
              <ExternalLink className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};

export default ValuationResult;
