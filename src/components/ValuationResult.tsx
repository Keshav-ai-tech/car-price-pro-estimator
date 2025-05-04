import React from "react";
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
  cityFactorDescription
}: ValuationResultProps) => {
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
        
        <CardContent className="pt-6">
          <div className="grid gap-6">
            <div className="text-center bg-gray-50 p-6 rounded-lg">
              <div className="text-sm text-gray-500 mb-1">Estimated Market Value</div>
              <div className="text-4xl font-bold text-carprimary mb-2">
                {formatCurrency(estimatedValue)}
              </div>
              <div className="text-sm text-gray-500">
                Range: {formatCurrency(valueRange.min)} - {formatCurrency(valueRange.max)}
              </div>
              <div className="text-amber-500 font-medium mt-4 text-sm italic">
                This valuation is valid until {format(validityDate, "dd MMM yyyy")} (5 days)
              </div>
            </div>
            
            {cityFactorDescription && (
              <div className="bg-blue-50 p-4 rounded-lg text-sm">
                <p className="font-medium text-blue-700">Location Impact:</p>
                <p className="text-blue-600">{cityFactorDescription}</p>
              </div>
            )}
            
            {valuationBreakdown && (
              <div>
                <h3 className="text-lg font-medium mb-3">Valuation Breakdown</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Factor</TableHead>
                      <TableHead className="text-right">Impact</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>Age & Depreciation</TableCell>
                      <TableCell className="text-right">
                        {valuationBreakdown.ageImpact > 0 ? "+" : ""}
                        {formatCurrency(valuationBreakdown.ageImpact)}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Kilometers Driven</TableCell>
                      <TableCell className="text-right">
                        {valuationBreakdown.kilometersImpact > 0 ? "+" : ""}
                        {formatCurrency(valuationBreakdown.kilometersImpact)}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Vehicle Condition</TableCell>
                      <TableCell className="text-right">
                        {valuationBreakdown.conditionImpact > 0 ? "+" : ""}
                        {formatCurrency(valuationBreakdown.conditionImpact)}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Vehicle History</TableCell>
                      <TableCell className="text-right">
                        {valuationBreakdown.historyImpact > 0 ? "+" : ""}
                        {formatCurrency(valuationBreakdown.historyImpact)}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Market Demand</TableCell>
                      <TableCell className="text-right">
                        {valuationBreakdown.marketDemandImpact > 0 ? "+" : ""}
                        {formatCurrency(valuationBreakdown.marketDemandImpact)}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Location Factor</TableCell>
                      <TableCell className="text-right">
                        {valuationBreakdown.locationImpact > 0 ? "+" : ""}
                        {formatCurrency(valuationBreakdown.locationImpact)}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            )}
            
            {comparables && comparables.length > 0 && (
              <div>
                <h3 className="text-lg font-medium mb-3">Similar Vehicles in Market</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Vehicle</TableHead>
                      <TableHead className="text-right">Price</TableHead>
                      <TableHead className="text-right">Difference</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {comparables.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell>{item.description}</TableCell>
                        <TableCell className="text-right">{formatCurrency(item.price)}</TableCell>
                        <TableCell className="text-right">{item.difference}</TableCell>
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
        
        <CardFooter className="flex justify-between pt-6 border-t">
          <Button variant="outline" onClick={resetForm}>
            Start New Valuation
          </Button>
          <Button variant="default" className="bg-carprimary hover:bg-blue-600" onClick={() => window.print()}>
            Print Report
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default ValuationResult;
