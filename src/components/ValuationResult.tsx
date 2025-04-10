
import React from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Info, CheckCircle, XCircle } from "lucide-react";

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

const ValuationResult = ({
  make,
  model,
  year,
  estimatedValue,
  valueRange,
  originalValue,
  depreciation,
  depreciationPercentage,
  resetForm,
}: ValuationResultProps) => {
  return (
    <div className="my-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Card className="shadow-lg border-2 border-carprimary">
        <CardHeader className="bg-gradient-to-r from-carprimary to-blue-700 text-white">
          <CardTitle className="text-2xl font-bold">Your Car Valuation Result</CardTitle>
          <CardDescription className="text-gray-100">
            Estimated market value for your {year} {make} {model}
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="mb-6 text-center">
            <h3 className="text-lg text-gray-600 mb-2">Estimated Value</h3>
            <div className="text-4xl font-bold text-carprimary mb-2">
              {formatCurrency(estimatedValue)}
            </div>
            <p className="text-gray-500">
              Value Range: {formatCurrency(valueRange.min)} - {formatCurrency(valueRange.max)}
            </p>
          </div>

          <Separator className="my-6" />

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

          <div className="mt-6 bg-gray-50 p-4 rounded-lg">
            <div className="flex items-start">
              <Info className="h-5 w-5 text-blue-600 mr-2 mt-0.5" />
              <div>
                <h4 className="font-medium text-gray-800">What affects your car's value?</h4>
                <ul className="mt-2 space-y-1 text-sm">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                    <span>Service history and maintenance records</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                    <span>Lower mileage compared to similar vehicles</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                    <span>Being the first owner of the vehicle</span>
                  </li>
                  <li className="flex items-center">
                    <XCircle className="h-4 w-4 text-red-500 mr-1" />
                    <span>Accident history and body damage</span>
                  </li>
                  <li className="flex items-center">
                    <XCircle className="h-4 w-4 text-red-500 mr-1" />
                    <span>Mechanical issues and pending repairs</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between bg-gray-50">
          <Button variant="outline" onClick={resetForm}>
            New Valuation
          </Button>
          <Button className="bg-carsecondary hover:bg-gray-800">
            Request Dealer Contact
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default ValuationResult;
