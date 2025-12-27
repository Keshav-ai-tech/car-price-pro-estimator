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
import { useToast } from "@/components/ui/use-toast";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import { Download, FileText, FileImage } from "lucide-react";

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
  validUntil?: Date;
  cityFactorDescription?: string;
  purchasePrice?: number;
  // New car details props
  trim?: string;
  variant?: string;
  fuelType?: string;
  transmission?: string;
  bodyType?: string;
  kilometers?: number;
  ownerNumber?: number;
  condition?: string;
  accidentHistory?: boolean;
  serviceRecords?: boolean;
  hasMechanicalIssues?: boolean;
  hasPaintWork?: boolean;
  hasDents?: boolean;
  registrationState?: string;
  registrationCity?: string;
  registrationNumber?: string;
  usageType?: string;
}

const formatCurrency = (value: number): string => {
  // If value is 1 lakh or more, format as X.YY Lakh
  if (value >= 100000) {
    const lakhs = value / 100000;
    return `₹ ${lakhs.toFixed(2)} Lakh`;
  }
  
  // Otherwise format with thousand separators
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);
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
  confidenceScore,
  marketDemand,
  insuranceType,
  valuationBreakdown,
  comparables,
  resetForm,
  validUntil,
  cityFactorDescription,
  purchasePrice,
  // New car details
  trim,
  variant,
  fuelType,
  transmission,
  bodyType,
  kilometers,
  ownerNumber,
  condition,
  accidentHistory,
  serviceRecords,
  hasMechanicalIssues,
  hasPaintWork,
  hasDents,
  registrationState,
  registrationCity,
  registrationNumber,
  usageType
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

  const handleDownloadPDF = async () => {
    if (!reportRef.current) return;
    
    try {
      toast({
        title: "Preparing PDF...",
        description: "Please wait while we generate your report."
      });
      
      const scale = 2;
      const canvas = await html2canvas(reportRef.current, {
        scale: scale,
        logging: false,
        useCORS: true,
        allowTaint: true
      });
      
      const imgData = canvas.toDataURL('image/jpeg', 1.0);
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });
      
      // Calculate dimensions
      const imgWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      let heightLeft = imgHeight;
      let position = 0;
      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      
      // Add new pages if content overflows
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      
      pdf.save(`${make}-${model}-valuation-${format(new Date(), 'yyyy-MM-dd')}.pdf`);
      
      toast({
        title: "PDF Downloaded",
        description: "Your valuation report has been downloaded successfully."
      });
    } catch (error) {
      console.error("PDF generation error:", error);
      toast({
        variant: "destructive",
        title: "Download failed",
        description: "There was an error generating your PDF. Please try again."
      });
    }
  };

  const handleDownloadImage = async () => {
    if (!reportRef.current) return;
    
    try {
      toast({
        title: "Preparing Image...",
        description: "Please wait while we generate your report."
      });
      
      const scale = 2;
      const canvas = await html2canvas(reportRef.current, {
        scale: scale,
        logging: false,
        useCORS: true,
        allowTaint: true
      });
      
      const link = document.createElement('a');
      link.download = `${make}-${model}-valuation-${format(new Date(), 'yyyy-MM-dd')}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      
      toast({
        title: "Image Downloaded",
        description: "Your valuation report has been downloaded as an image."
      });
    } catch (error) {
      console.error("Image generation error:", error);
      toast({
        variant: "destructive",
        title: "Download failed",
        description: "There was an error generating your image. Please try again."
      });
    }
  };
  
  return (
    <div className="space-y-6">
      <Card className="shadow-lg border-t-4 border-carprimary">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-gray-50">
          <div className="flex items-center justify-between mb-2">
            <CardTitle className="text-2xl font-bold text-carsecondary">
              Car Valuation Report
            </CardTitle>
            {confidenceScore && (
              <div className="flex items-center">
                <span className="text-sm text-gray-500 mr-2">Confidence Score:</span>
                <div className="flex items-center">
                  <div className={`w-3 h-3 rounded-full mr-1 ${getConfidenceColor(confidenceScore)}`}></div>
                  <span className="font-bold">{confidenceScore}%</span>
                </div>
              </div>
            )}
          </div>
          <p className="text-sm text-gray-600">
            {make} {model}, {year}
          </p>
          {marketDemand && (
            <div className="mt-2">
              {getDemandBadge(marketDemand)}
            </div>
          )}
        </CardHeader>
        
        <CardContent className="pt-6" ref={reportRef}>
          <div className="grid gap-6">
            {/* Valuation Result Box */}
            <div className="text-center bg-gradient-to-br from-blue-50 to-gray-50 p-6 rounded-lg border-2 border-carprimary/20">
              <div className="text-sm text-gray-500 mb-1">Final Calculated Price</div>
              <div className="text-4xl font-bold text-carprimary mb-2">
                {formatCurrency(estimatedValue)}
              </div>
              <div className="text-sm text-gray-500">
                Range: {formatCurrency(valueRange.min)} - {formatCurrency(valueRange.max)}
              </div>
              <div className="text-amber-500 font-medium mt-4 text-sm italic">
                This valuation is valid until {format(validityDate, "dd MMM yyyy")} (5 days)
              </div>
              {purchasePrice && (
                <div className="mt-3 text-xs text-blue-600 bg-blue-100 px-3 py-1 rounded-full inline-block">
                  ✓ Includes purchase price-based adjustment
                </div>
              )}
            </div>

            {/* Condition Importance Note */}
            <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center">
                  <span className="text-amber-600 text-lg">⚠️</span>
                </div>
                <div>
                  <h4 className="font-semibold text-amber-800 mb-1">Important: Car Condition Matters</h4>
                  <p className="text-sm text-amber-700">
                    The actual physical condition of the car is crucial for the final valuation. A physical inspection may affect the final price by <strong>±10-15%</strong>. Factors like interior wear, engine health, tire condition, paint quality, and overall maintenance are carefully considered during in-person evaluation.
                  </p>
                </div>
              </div>
            </div>

            {/* Your Car Details Section */}
            <div className="bg-gray-50 p-5 rounded-lg border border-gray-200">
              <h3 className="text-lg font-semibold text-carsecondary mb-4 flex items-center gap-2">
                <span className="w-6 h-6 bg-carprimary/10 rounded flex items-center justify-center text-carprimary">🚗</span>
                Your Car Details
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                <div className="bg-white p-3 rounded border">
                  <span className="text-gray-500 block text-xs">Make</span>
                  <span className="font-medium">{make}</span>
                </div>
                <div className="bg-white p-3 rounded border">
                  <span className="text-gray-500 block text-xs">Model</span>
                  <span className="font-medium">{model}</span>
                </div>
                <div className="bg-white p-3 rounded border">
                  <span className="text-gray-500 block text-xs">Year</span>
                  <span className="font-medium">{year}</span>
                </div>
                {trim && (
                  <div className="bg-white p-3 rounded border">
                    <span className="text-gray-500 block text-xs">Trim Level</span>
                    <span className="font-medium">{trim}</span>
                  </div>
                )}
                {variant && (
                  <div className="bg-white p-3 rounded border">
                    <span className="text-gray-500 block text-xs">Variant</span>
                    <span className="font-medium">{variant}</span>
                  </div>
                )}
                {fuelType && (
                  <div className="bg-white p-3 rounded border">
                    <span className="text-gray-500 block text-xs">Fuel Type</span>
                    <span className="font-medium">{fuelType}</span>
                  </div>
                )}
                {transmission && (
                  <div className="bg-white p-3 rounded border">
                    <span className="text-gray-500 block text-xs">Transmission</span>
                    <span className="font-medium">{transmission}</span>
                  </div>
                )}
                {bodyType && (
                  <div className="bg-white p-3 rounded border">
                    <span className="text-gray-500 block text-xs">Body Type</span>
                    <span className="font-medium">{bodyType}</span>
                  </div>
                )}
                {kilometers !== undefined && (
                  <div className="bg-white p-3 rounded border">
                    <span className="text-gray-500 block text-xs">Kilometers Driven</span>
                    <span className="font-medium">{kilometers.toLocaleString('en-IN')} km</span>
                  </div>
                )}
                {ownerNumber && (
                  <div className="bg-white p-3 rounded border">
                    <span className="text-gray-500 block text-xs">Owner Number</span>
                    <span className="font-medium">{ownerNumber === 1 ? '1st Owner' : ownerNumber === 2 ? '2nd Owner' : ownerNumber === 3 ? '3rd Owner' : `${ownerNumber}th Owner`}</span>
                  </div>
                )}
                {condition && (
                  <div className="bg-white p-3 rounded border">
                    <span className="text-gray-500 block text-xs">Condition</span>
                    <span className="font-medium capitalize">{condition}</span>
                  </div>
                )}
                {usageType && (
                  <div className="bg-white p-3 rounded border">
                    <span className="text-gray-500 block text-xs">Usage Type</span>
                    <span className="font-medium capitalize">{usageType === 'daily' ? 'Daily Commute' : usageType === 'weekend' ? 'Weekend Use' : usageType === 'commercial' ? 'Commercial' : usageType}</span>
                  </div>
                )}
              </div>
              
              {/* Registration Details */}
              {(registrationNumber || registrationState || registrationCity) && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <h4 className="text-sm font-medium text-gray-700 mb-3">Registration Details</h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                    {registrationNumber && (
                      <div className="bg-white p-3 rounded border">
                        <span className="text-gray-500 block text-xs">Registration No.</span>
                        <span className="font-medium font-mono">{registrationNumber}</span>
                      </div>
                    )}
                    {registrationState && (
                      <div className="bg-white p-3 rounded border">
                        <span className="text-gray-500 block text-xs">State</span>
                        <span className="font-medium">{registrationState}</span>
                      </div>
                    )}
                    {registrationCity && (
                      <div className="bg-white p-3 rounded border">
                        <span className="text-gray-500 block text-xs">City</span>
                        <span className="font-medium">{registrationCity}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Vehicle History Flags */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <h4 className="text-sm font-medium text-gray-700 mb-3">Vehicle History & Condition</h4>
                <div className="flex flex-wrap gap-2">
                  <span className={`px-3 py-1.5 rounded-full text-xs font-medium ${serviceRecords ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                    {serviceRecords ? '✓ Service Records Available' : '✗ No Service Records'}
                  </span>
                  <span className={`px-3 py-1.5 rounded-full text-xs font-medium ${!accidentHistory ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {!accidentHistory ? '✓ No Accident History' : '⚠ Accident History'}
                  </span>
                  <span className={`px-3 py-1.5 rounded-full text-xs font-medium ${!hasMechanicalIssues ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {!hasMechanicalIssues ? '✓ No Mechanical Issues' : '⚠ Has Mechanical Issues'}
                  </span>
                  <span className={`px-3 py-1.5 rounded-full text-xs font-medium ${!hasPaintWork ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {!hasPaintWork ? '✓ Original Paint' : '⚠ Paint Work Done'}
                  </span>
                  <span className={`px-3 py-1.5 rounded-full text-xs font-medium ${!hasDents ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {!hasDents ? '✓ No Dents/Scratches' : '⚠ Has Dents/Scratches'}
                  </span>
                </div>
              </div>
            </div>
            
            {/* Purchase Price Comparison (if provided) */}
            {purchasePrice && (
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-carprimary mb-2">Purchase Price</h3>
                  <div className="text-2xl font-bold mb-2">{formatCurrency(purchasePrice)}</div>
                  <p className="text-sm text-gray-600">Your original investment</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-carsecondary mb-2">Value Difference</h3>
                  <div className="text-2xl font-bold mb-2">
                    {purchasePrice > estimatedValue ? (
                      <span className="text-red-500">-{formatCurrency(purchasePrice - estimatedValue)}</span>
                    ) : (
                      <span className="text-green-500">+{formatCurrency(estimatedValue - purchasePrice)}</span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">
                    {purchasePrice > estimatedValue ? "Depreciation" : "Appreciation"} from purchase price
                  </p>
                </div>
              </div>
            )}
            
            {/* Expert Consultancy Box */}
            <div className="bg-yellow-50 p-5 rounded-lg border border-yellow-200">
              <h3 className="text-lg font-semibold text-yellow-800 mb-2">Expert Consultancy</h3>
              <p className="mb-3 text-gray-700">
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
              <div className="bg-blue-50 p-4 rounded-lg text-sm">
                <p className="font-medium text-blue-700">Location Impact:</p>
                <p className="text-blue-600">{cityFactorDescription}</p>
              </div>
            )}
            
            {valuationBreakdown && (
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-carsecondary mb-2">Valuation Breakdown</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Base Value:</span>
                    <span>{formatCurrency(valuationBreakdown.baseValue)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Age Impact:</span>
                    <span className={valuationBreakdown.ageImpact >= 0 ? "text-green-500" : "text-red-500"}>
                      {formatCurrency(valuationBreakdown.ageImpact)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Kilometers Impact:</span>
                    <span className={valuationBreakdown.kilometersImpact >= 0 ? "text-green-500" : "text-red-500"}>
                      {formatCurrency(valuationBreakdown.kilometersImpact)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Condition Impact:</span>
                    <span className={valuationBreakdown.conditionImpact >= 0 ? "text-green-500" : "text-red-500"}>
                      {formatCurrency(valuationBreakdown.conditionImpact)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>History Impact:</span>
                    <span className={valuationBreakdown.historyImpact >= 0 ? "text-green-500" : "text-red-500"}>
                      {formatCurrency(valuationBreakdown.historyImpact)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Market Demand Impact:</span>
                    <span className={valuationBreakdown.marketDemandImpact >= 0 ? "text-green-500" : "text-red-500"}>
                      {formatCurrency(valuationBreakdown.marketDemandImpact)}
                    </span>
                  </div>
                   <div className="flex justify-between">
                    <span>Location Impact:</span>
                    <span className={valuationBreakdown.locationImpact >= 0 ? "text-green-500" : "text-red-500"}>
                      {formatCurrency(valuationBreakdown.locationImpact)}
                    </span>
                  </div>
                </div>
              </div>
            )}
            
            {comparables && comparables.length > 0 && (
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-carsecondary mb-2">Comparable Listings</h3>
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
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-sm font-medium">Current Insurance Type</h3>
                    <p>{insuranceType}</p>
                  </div>
                </div>
              </div>
            )}
            
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-blue-700">
                This valuation is based on the information provided and current market data. Actual selling prices may vary depending on negotiations and additional factors not captured in this assessment.
              </p>
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="flex flex-col sm:flex-row gap-4 justify-between pt-6 border-t bg-gray-50/50">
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
            className="bg-gradient-to-r from-carprimary to-blue-700 hover:from-blue-700 hover:to-carprimary text-white font-semibold px-6 py-3 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 min-w-[140px]" 
            onClick={() => window.print()}
          >
            Print Report
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default ValuationResult;
