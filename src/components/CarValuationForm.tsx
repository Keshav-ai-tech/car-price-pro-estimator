import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { AlertCircle } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import ValuationResult from "./ValuationResult";
import { 
  carMakes, 
  getModelsByMake, 
  states, 
  getCitiesByState, 
  getTrimsByModel,
  getVariantsByTrim,
  fuelTypes,
  transmissionTypes,
  bodyTypes
} from "@/utils/carData";
import { calculateValuation, VehicleCondition } from "@/utils/valuationCalculator";

const currentYear = new Date().getFullYear();
const years = Array.from({ length: 25 }, (_, i) => currentYear - i);
const insuranceTypes = [
  { id: "comprehensive", name: "Comprehensive Insurance" },
  { id: "third-party", name: "Third-Party Insurance" },
  { id: "zero-dep", name: "Zero Depreciation Insurance" },
  { id: "none", name: "No Insurance" }
];

const CarValuationForm = () => {
  const { toast } = useToast();
  const [step, setStep] = useState<number>(1);
  
  const [selectedMake, setSelectedMake] = useState<string>("");
  const [selectedModel, setSelectedModel] = useState<string>("");
  const [selectedTrim, setSelectedTrim] = useState<string>("");
  const [selectedVariant, setSelectedVariant] = useState<string>("");
  const [year, setYear] = useState<number | null>(null);
  const [fuelType, setFuelType] = useState<string>("");
  const [transmission, setTransmission] = useState<string>("");
  const [bodyType, setBodyType] = useState<string>("");
  
  const [kilometers, setKilometers] = useState<string>("");
  const [ownerNumber, setOwnerNumber] = useState<number>(1);
  const [condition, setCondition] = useState<VehicleCondition>("good");
  const [usageType, setUsageType] = useState<string>("daily");
  const [purchasePrice, setPurchasePrice] = useState<string>("");
  
  const [accidentHistory, setAccidentHistory] = useState<boolean>(false);
  const [serviceRecords, setServiceRecords] = useState<boolean>(false);
  const [mechanicalIssues, setMechanicalIssues] = useState<boolean>(false);
  const [paintWork, setPaintWork] = useState<boolean>(false);
  const [dents, setDents] = useState<boolean>(false);
  const [additionalNotes, setAdditionalNotes] = useState<string>("");
  
  const [registrationState, setRegistrationState] = useState<string>("");
  const [registrationCity, setRegistrationCity] = useState<string>("");
  const [registrationNumber, setRegistrationNumber] = useState<string>("");
  const [challanPending, setChallanPending] = useState<boolean>(false);
  const [insuranceType, setInsuranceType] = useState<string>("");
  
  // User contact details (Step 4)
  const [userName, setUserName] = useState<string>("");
  const [userPhone, setUserPhone] = useState<string>("");
  const [userEmail, setUserEmail] = useState<string>("");
  
  const [modelOptions, setModelOptions] = useState<any[]>([]);
  const [trimOptions, setTrimOptions] = useState<any[]>([]);
  const [variantOptions, setVariantOptions] = useState<any[]>([]);
  const [cityOptions, setCityOptions] = useState<any[]>([]);
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const [valuationResult, setValuationResult] = useState<any>(null);
  
  useEffect(() => {
    if (selectedMake) {
      const models = getModelsByMake(selectedMake);
      setModelOptions(models);
      setSelectedModel("");
      setSelectedTrim("");
      setSelectedVariant("");
      console.log("Models loaded:", models.length);
    } else {
      setModelOptions([]);
    }
  }, [selectedMake]);
  
  useEffect(() => {
    if (selectedModel) {
      const trims = getTrimsByModel(selectedModel);
      setTrimOptions(trims);
      setSelectedTrim("");
      setSelectedVariant("");
      console.log("Trims loaded:", trims.length);
    } else {
      setTrimOptions([]);
    }
  }, [selectedModel]);
  
  useEffect(() => {
    if (selectedTrim) {
      const variants = getVariantsByTrim(selectedTrim);
      setVariantOptions(variants);
      setSelectedVariant("");
      console.log("Variants loaded:", variants.length);
    } else {
      setVariantOptions([]);
    }
  }, [selectedTrim]);
  
  useEffect(() => {
    if (registrationState) {
      setCityOptions(getCitiesByState(registrationState));
      setRegistrationCity("");
    } else {
      setCityOptions([]);
    }
  }, [registrationState]);
  
  const handleRegistrationNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    
    let formattedValue = '';
    if (value.length > 0) {
      formattedValue = value.substring(0, 2);
      
      if (value.length > 2) {
        formattedValue += ' ' + value.substring(2, 4);
      }
      
      if (value.length > 4) {
        formattedValue += ' ' + value.substring(4, 6);
      }
      
      if (value.length > 6) {
        formattedValue += ' ' + value.substring(6, 10);
      }
    }
    
    setRegistrationNumber(formattedValue);
  };
  
  const validateStep = (currentStep: number): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (currentStep === 1) {
      if (!selectedMake) newErrors.make = "Please select a car make";
      if (!selectedModel) newErrors.model = "Please select a car model";
      if (!year) newErrors.year = "Please select year of manufacture";
      if (!fuelType) newErrors.fuelType = "Please select fuel type";
      if (!transmission) newErrors.transmission = "Please select transmission type";
      if (!bodyType) newErrors.bodyType = "Please select body type";
    } else if (currentStep === 2) {
      if (!kilometers) {
        newErrors.kilometers = "Please enter kilometers driven";
      } else if (isNaN(Number(kilometers)) || Number(kilometers) < 0) {
        newErrors.kilometers = "Please enter a valid number for kilometers";
      }
      if (!ownerNumber) newErrors.ownerNumber = "Please select number of owners";
      if (!condition) newErrors.condition = "Please select vehicle condition";
      if (!purchasePrice) {
        newErrors.purchasePrice = "Please enter the purchase price";
      } else if (isNaN(Number(purchasePrice)) || Number(purchasePrice) < 0) {
        newErrors.purchasePrice = "Please enter a valid purchase price";
      }
    } else if (currentStep === 3) {
      if (!registrationState) newErrors.registrationState = "Please select registration state";
      if (!registrationCity) newErrors.registrationCity = "Please select registration city";
      if (!registrationNumber) {
        newErrors.registrationNumber = "Please enter registration number";
      } else if (registrationNumber.length < 10) {
        newErrors.registrationNumber = "Please enter a complete registration number";
      }
    } else if (currentStep === 4) {
      if (!userName || userName.trim().length < 2) {
        newErrors.userName = "Please enter your full name (at least 2 characters)";
      }
      if (!userPhone) {
        newErrors.userPhone = "Please enter your phone number";
      } else if (!/^[6-9]\d{9}$/.test(userPhone.replace(/\s/g, ''))) {
        newErrors.userPhone = "Please enter a valid 10-digit Indian mobile number";
      }
      if (!userEmail) {
        newErrors.userEmail = "Please enter your email address";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userEmail)) {
        newErrors.userEmail = "Please enter a valid email address";
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const nextStep = () => {
    if (validateStep(step)) {
      setStep(step + 1);
    }
  };
  
  const previousStep = () => {
    setStep(step - 1);
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateStep(step)) {
      toast({
        variant: "destructive",
        title: "Please fill all required fields",
        description: "Some required information is missing or incorrect."
      });
      return;
    }
    
    try {
      const result = calculateValuation({
        make: selectedMake,
        model: selectedModel,
        trim: selectedTrim,
        variant: selectedVariant,
        year: year || currentYear,
        kilometers: Number(kilometers),
        ownerNumber,
        fuelType,
        transmission,
        bodyType,
        condition,
        accidentHistory,
        serviceRecords,
        hasMechanicalIssues: mechanicalIssues,
        hasPaintWork: paintWork,
        hasDents: dents,
        registrationState,
        registrationCity,
        challanPending,
        insuranceType,
        purchasePrice: purchasePrice ? Number(purchasePrice) : undefined
      });
      
      setValuationResult(result);
      
      toast({
        title: "Valuation completed!",
        description: "View your car's estimated value below."
      });
    } catch (error) {
      console.error("Valuation error:", error);
      toast({
        variant: "destructive",
        title: "Valuation error",
        description: "There was an error calculating your car's value. Please try again."
      });
    }
  };
  
  const resetForm = () => {
    setSelectedMake("");
    setSelectedModel("");
    setSelectedTrim("");
    setSelectedVariant("");
    setYear(null);
    setFuelType("");
    setTransmission("");
    setBodyType("");
    setKilometers("");
    setOwnerNumber(1);
    setCondition("good");
    setUsageType("daily");
    setPurchasePrice("");
    setAccidentHistory(false);
    setServiceRecords(false);
    setMechanicalIssues(false);
    setPaintWork(false);
    setDents(false);
    setAdditionalNotes("");
    setRegistrationState("");
    setRegistrationCity("");
    setRegistrationNumber("");
    setChallanPending(false);
    setInsuranceType("");
    setUserName("");
    setUserPhone("");
    setUserEmail("");
    
    setValuationResult(null);
    setStep(1);
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 10);
    setUserPhone(value);
  };

  if (valuationResult) {
    return (
      <ValuationResult
        make={carMakes.find(make => make.id === selectedMake)?.name || selectedMake}
        model={modelOptions.find(model => model.id === selectedModel)?.name || selectedModel}
        year={year || currentYear}
        estimatedValue={valuationResult.estimatedValue}
        valueRange={valuationResult.valueRange}
        originalValue={valuationResult.originalValue}
        depreciation={valuationResult.depreciation}
        depreciationPercentage={valuationResult.depreciationPercentage}
        confidenceScore={valuationResult.confidenceScore}
        marketDemand={valuationResult.marketDemand}
        insuranceType={insuranceType ? insuranceTypes.find(type => type.id === insuranceType)?.name : undefined}
        valuationBreakdown={valuationResult.valuationBreakdown}
        comparables={valuationResult.comparables}
        resetForm={resetForm}
        validUntil={valuationResult.validUntil}
        cityFactorDescription={valuationResult.cityFactorDescription}
        purchasePrice={purchasePrice ? Number(purchasePrice) : undefined}
        // New car details props
        trim={trimOptions.find(t => t.id === selectedTrim)?.name}
        variant={variantOptions.find(v => v.id === selectedVariant)?.name}
        fuelType={fuelTypes.find(f => f.id === fuelType)?.name}
        transmission={transmissionTypes.find(t => t.id === transmission)?.name}
        bodyType={bodyTypes.find(b => b.id === bodyType)?.name}
        kilometers={Number(kilometers)}
        ownerNumber={ownerNumber}
        condition={condition}
        accidentHistory={accidentHistory}
        serviceRecords={serviceRecords}
        hasMechanicalIssues={mechanicalIssues}
        hasPaintWork={paintWork}
        hasDents={dents}
        registrationState={states.find(s => s.id === registrationState)?.name}
        registrationCity={cityOptions.find(c => c.id === registrationCity)?.name}
        registrationNumber={registrationNumber}
        usageType={usageType}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <Card className="shadow-lg">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-gray-50">
          <CardTitle className="text-2xl font-bold text-carsecondary">Car Valuation Form</CardTitle>
          <CardDescription>
            Fill in your car details below to get an accurate valuation
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          {/* Progress Indicator */}
          <div className="mb-6">
            <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
              <span>Step {step} of 4</span>
              <span>{Math.round((step / 4) * 100)}% Complete</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-300" 
                style={{ width: `${(step / 4) * 100}%` }}
              />
            </div>
          </div>

          <Tabs value={`step-${step}`} className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="step-1" disabled={step !== 1} className="text-xs sm:text-sm">
                Car Details
              </TabsTrigger>
              <TabsTrigger value="step-2" disabled={step !== 2} className="text-xs sm:text-sm">
                Usage & Condition
              </TabsTrigger>
              <TabsTrigger value="step-3" disabled={step !== 3} className="text-xs sm:text-sm">
                Registration
              </TabsTrigger>
              <TabsTrigger value="step-4" disabled={step !== 4} className="text-xs sm:text-sm">
                Contact Details
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="step-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="make">Car Make <span className="text-red-500">*</span></Label>
                  <Select
                    value={selectedMake}
                    onValueChange={(value) => {
                      setSelectedMake(value);
                      console.log("Selected make:", value);
                    }}
                  >
                    <SelectTrigger id="make" className={errors.make ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select Car Make" />
                    </SelectTrigger>
                    <SelectContent>
                      {carMakes.map((make) => (
                        <SelectItem key={make.id} value={make.id}>
                          {make.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.make && <p className="text-xs text-red-500">{errors.make}</p>}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="model">Car Model <span className="text-red-500">*</span></Label>
                  <Select
                    value={selectedModel}
                    onValueChange={(value) => {
                      setSelectedModel(value);
                      console.log("Selected model:", value);
                    }}
                    disabled={!selectedMake || modelOptions.length === 0}
                  >
                    <SelectTrigger id="model" className={errors.model ? "border-red-500" : ""}>
                      <SelectValue placeholder={selectedMake ? (modelOptions.length > 0 ? "Select Car Model" : "No models available") : "Select Make first"} />
                    </SelectTrigger>
                    <SelectContent>
                      {modelOptions.length > 0 ? (
                        modelOptions.map((model) => (
                          <SelectItem key={model.id} value={model.id}>
                            {model.name}
                          </SelectItem>
                        ))
                      ) : (
                        <SelectItem value="unknown">I'm not sure</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                  {errors.model && <p className="text-xs text-red-500">{errors.model}</p>}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="trim">Trim Level</Label>
                  <Select
                    value={selectedTrim}
                    onValueChange={(value) => {
                      setSelectedTrim(value);
                      console.log("Selected trim:", value);
                    }}
                    disabled={!selectedModel || trimOptions.length === 0}
                  >
                    <SelectTrigger id="trim">
                      <SelectValue placeholder={selectedModel ? (trimOptions.length > 0 ? "Select Trim Level" : "No trims available") : "Select Model first"} />
                    </SelectTrigger>
                    <SelectContent>
                      {trimOptions.length > 0 ? (
                        trimOptions.map((trim) => (
                          <SelectItem key={trim.id} value={trim.id}>
                            {trim.name}
                          </SelectItem>
                        ))
                      ) : (
                        <SelectItem value="unknown">I'm not sure</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="variant">Variant</Label>
                  <Select
                    value={selectedVariant}
                    onValueChange={(value) => {
                      setSelectedVariant(value);
                      console.log("Selected variant:", value);
                    }}
                    disabled={!selectedTrim || variantOptions.length === 0}
                  >
                    <SelectTrigger id="variant">
                      <SelectValue placeholder={selectedTrim ? (variantOptions.length > 0 ? "Select Variant" : "No variants available") : "Select Trim first"} />
                    </SelectTrigger>
                    <SelectContent>
                      {variantOptions.length > 0 ? (
                        variantOptions.map((variant) => (
                          <SelectItem key={variant.id} value={variant.id}>
                            {variant.name}
                          </SelectItem>
                        ))
                      ) : (
                        <SelectItem value="unknown">I'm not sure</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="year">Year of Manufacture <span className="text-red-500">*</span></Label>
                  <Select
                    value={year?.toString() || ""}
                    onValueChange={(value) => setYear(Number(value))}
                  >
                    <SelectTrigger id="year" className={errors.year ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select Year" />
                    </SelectTrigger>
                    <SelectContent>
                      {years.map((y) => (
                        <SelectItem key={y} value={y.toString()}>
                          {y}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.year && <p className="text-xs text-red-500">{errors.year}</p>}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="fuelType">Fuel Type <span className="text-red-500">*</span></Label>
                  <Select
                    value={fuelType}
                    onValueChange={setFuelType}
                  >
                    <SelectTrigger id="fuelType" className={errors.fuelType ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select Fuel Type" />
                    </SelectTrigger>
                    <SelectContent>
                      {fuelTypes.map((type) => (
                        <SelectItem key={type.id} value={type.id}>
                          {type.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.fuelType && <p className="text-xs text-red-500">{errors.fuelType}</p>}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="transmission">Transmission <span className="text-red-500">*</span></Label>
                  <Select
                    value={transmission}
                    onValueChange={setTransmission}
                  >
                    <SelectTrigger id="transmission" className={errors.transmission ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select Transmission" />
                    </SelectTrigger>
                    <SelectContent>
                      {transmissionTypes.map((type) => (
                        <SelectItem key={type.id} value={type.id}>
                          {type.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.transmission && <p className="text-xs text-red-500">{errors.transmission}</p>}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="bodyType">Body Type <span className="text-red-500">*</span></Label>
                  <Select
                    value={bodyType}
                    onValueChange={setBodyType}
                  >
                    <SelectTrigger id="bodyType" className={errors.bodyType ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select Body Type" />
                    </SelectTrigger>
                    <SelectContent>
                      {bodyTypes.map((type) => (
                        <SelectItem key={type.id} value={type.id}>
                          {type.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.bodyType && <p className="text-xs text-red-500">{errors.bodyType}</p>}
                </div>
              </div>
              
              <div className="flex justify-end mt-6">
                <Button type="button" onClick={nextStep}>
                  Next Step
                </Button>
              </div>
            </TabsContent>
            
            <TabsContent value="step-2">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="kilometers">Kilometers Driven <span className="text-red-500">*</span></Label>
                    <Input
                      id="kilometers"
                      type="number"
                      placeholder="e.g. 45000"
                      value={kilometers}
                      onChange={(e) => setKilometers(e.target.value)}
                      className={errors.kilometers ? "border-red-500" : ""}
                    />
                    {errors.kilometers && <p className="text-xs text-red-500">{errors.kilometers}</p>}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="purchasePrice">Purchase Price <span className="text-red-500">*</span></Label>
                    <Input
                      id="purchasePrice"
                      type="number"
                      placeholder="e.g. 800000"
                      value={purchasePrice}
                      onChange={(e) => setPurchasePrice(e.target.value)}
                      className={errors.purchasePrice ? "border-red-500" : ""}
                    />
                    {errors.purchasePrice && <p className="text-xs text-red-500">{errors.purchasePrice}</p>}
                    <p className="text-xs text-gray-500">Enter the price at which you purchased the vehicle (in INR)</p>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="ownerNumber">Number of Owners <span className="text-red-500">*</span></Label>
                    <Select
                      value={ownerNumber.toString()}
                      onValueChange={(value) => setOwnerNumber(Number(value))}
                    >
                      <SelectTrigger id="ownerNumber" className={errors.ownerNumber ? "border-red-500" : ""}>
                        <SelectValue placeholder="Select Number of Owners" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1st Owner</SelectItem>
                        <SelectItem value="2">2nd Owner</SelectItem>
                        <SelectItem value="3">3rd Owner</SelectItem>
                        <SelectItem value="4">4+ Owners</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.ownerNumber && <p className="text-xs text-red-500">{errors.ownerNumber}</p>}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="condition">Overall Condition <span className="text-red-500">*</span></Label>
                    <Select
                      value={condition}
                      onValueChange={(value) => setCondition(value as VehicleCondition)}
                    >
                      <SelectTrigger id="condition" className={errors.condition ? "border-red-500" : ""}>
                        <SelectValue placeholder="Select Condition" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="excellent">Excellent - Like New</SelectItem>
                        <SelectItem value="good">Good - Minor Wear & Tear</SelectItem>
                        <SelectItem value="fair">Fair - Noticeable Wear & Tear</SelectItem>
                        <SelectItem value="poor">Poor - Significant Issues</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.condition && <p className="text-xs text-red-500">{errors.condition}</p>}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="usageType">Usage Type</Label>
                    <Select
                      value={usageType}
                      onValueChange={setUsageType}
                    >
                      <SelectTrigger id="usageType">
                        <SelectValue placeholder="Select Usage Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="daily">Daily Driver</SelectItem>
                        <SelectItem value="occasional">Occasional Use</SelectItem>
                        <SelectItem value="weekend">Weekend Car</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <Separator />
                
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Vehicle History & Condition</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="accidentHistory" className="cursor-pointer">
                        Any accident history?
                      </Label>
                      <Switch
                        id="accidentHistory"
                        checked={accidentHistory}
                        onCheckedChange={setAccidentHistory}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <Label htmlFor="serviceRecords" className="cursor-pointer">
                        Complete service records available?
                      </Label>
                      <Switch
                        id="serviceRecords"
                        checked={serviceRecords}
                        onCheckedChange={setServiceRecords}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <Label htmlFor="mechanicalIssues" className="cursor-pointer">
                        Any mechanical issues?
                      </Label>
                      <Switch
                        id="mechanicalIssues"
                        checked={mechanicalIssues}
                        onCheckedChange={setMechanicalIssues}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <Label htmlFor="paintWork" className="cursor-pointer">
                        Any parts repainted?
                      </Label>
                      <Switch
                        id="paintWork"
                        checked={paintWork}
                        onCheckedChange={setPaintWork}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <Label htmlFor="dents" className="cursor-pointer">
                        Any visible dents or scratches?
                      </Label>
                      <Switch
                        id="dents"
                        checked={dents}
                        onCheckedChange={setDents}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="additionalNotes">Additional Notes (Optional)</Label>
                    <Textarea
                      id="additionalNotes"
                      placeholder="Any other details about your vehicle condition or history..."
                      value={additionalNotes}
                      onChange={(e) => setAdditionalNotes(e.target.value)}
                      rows={3}
                    />
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between mt-6">
                <Button type="button" variant="outline" onClick={previousStep}>
                  Previous Step
                </Button>
                <Button type="button" onClick={nextStep}>
                  Next Step
                </Button>
              </div>
            </TabsContent>
            
            <TabsContent value="step-3">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="registrationState">Registration State <span className="text-red-500">*</span></Label>
                    <Select
                      value={registrationState}
                      onValueChange={setRegistrationState}
                    >
                      <SelectTrigger id="registrationState" className={errors.registrationState ? "border-red-500" : ""}>
                        <SelectValue placeholder="Select Registration State" />
                      </SelectTrigger>
                      <SelectContent>
                        {states.map((state) => (
                          <SelectItem key={state.id} value={state.id}>
                            {state.name} ({state.prefix})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.registrationState && <p className="text-xs text-red-500">{errors.registrationState}</p>}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="registrationCity">Registration City <span className="text-red-500">*</span></Label>
                    <Select
                      value={registrationCity}
                      onValueChange={setRegistrationCity}
                      disabled={!registrationState}
                    >
                      <SelectTrigger id="registrationCity" className={errors.registrationCity ? "border-red-500" : ""}>
                        <SelectValue placeholder={registrationState ? "Select Registration City" : "Select State first"} />
                      </SelectTrigger>
                      <SelectContent>
                        {cityOptions.length > 0 ? (
                          cityOptions.map((city) => (
                            <SelectItem key={city.id} value={city.id}>
                              {city.name}
                            </SelectItem>
                          ))
                        ) : (
                          <SelectItem value="other">Other City</SelectItem>
                        )}
                      </SelectContent>
                    </Select>
                    {errors.registrationCity && <p className="text-xs text-red-500">{errors.registrationCity}</p>}
                  </div>
                  
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="registrationNumber">Registration Number <span className="text-red-500">*</span></Label>
                    <Input
                      id="registrationNumber"
                      placeholder="e.g. PB 91 AA 1234"
                      value={registrationNumber}
                      onChange={handleRegistrationNumberChange}
                      className={errors.registrationNumber ? "border-red-500" : ""}
                    />
                    {errors.registrationNumber ? (
                      <p className="text-xs text-red-500">{errors.registrationNumber}</p>
                    ) : (
                      <p className="text-xs text-gray-500">Format: State Code + District Number + Series + Vehicle Number (e.g., PB 91 AA 1234)</p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="insuranceType">Insurance Type</Label>
                    <Select
                      value={insuranceType}
                      onValueChange={setInsuranceType}
                    >
                      <SelectTrigger id="insuranceType">
                        <SelectValue placeholder="Select Insurance Type" />
                      </SelectTrigger>
                      <SelectContent>
                        {insuranceTypes.map((type) => (
                          <SelectItem key={type.id} value={type.id}>
                            {type.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-gray-500">Select your current insurance type</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-4 rounded-md bg-yellow-50">
                  <AlertCircle className="h-5 w-5 text-yellow-600" />
                  <div>
                    <Label htmlFor="challanPending">
                      <span className="font-medium">Does your vehicle have any pending challans or fines?</span>
                    </Label>
                    <div className="flex items-center mt-2">
                      <Switch
                        id="challanPending"
                        checked={challanPending}
                        onCheckedChange={setChallanPending}
                      />
                      <span className="ml-2 text-sm text-gray-600">
                        {challanPending ? "Yes, there are pending challans" : "No pending challans"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between mt-6">
                <Button type="button" variant="outline" onClick={previousStep} className="px-6">
                  Previous Step
                </Button>
                <Button type="button" onClick={nextStep}>
                  Next Step
                </Button>
              </div>
            </TabsContent>
            
            <TabsContent value="step-4">
              <div className="space-y-6">
                <div className="text-center mb-6">
                  <h3 className="text-lg font-semibold text-foreground">Your Contact Details</h3>
                  <p className="text-sm text-muted-foreground">We'll use this to send your valuation report</p>
                </div>
                
                <div className="grid grid-cols-1 gap-6 max-w-md mx-auto">
                  <div className="space-y-2">
                    <Label htmlFor="userName">Full Name <span className="text-red-500">*</span></Label>
                    <Input
                      id="userName"
                      placeholder="Enter your full name"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      className={errors.userName ? "border-red-500" : ""}
                    />
                    {errors.userName && <p className="text-xs text-red-500">{errors.userName}</p>}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="userPhone">Phone Number <span className="text-red-500">*</span></Label>
                    <div className="flex">
                      <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-input bg-muted text-muted-foreground text-sm">
                        +91
                      </span>
                      <Input
                        id="userPhone"
                        type="tel"
                        placeholder="10-digit mobile number"
                        value={userPhone}
                        onChange={handlePhoneChange}
                        className={`rounded-l-none ${errors.userPhone ? "border-red-500" : ""}`}
                      />
                    </div>
                    {errors.userPhone && <p className="text-xs text-red-500">{errors.userPhone}</p>}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="userEmail">Email Address <span className="text-red-500">*</span></Label>
                    <Input
                      id="userEmail"
                      type="email"
                      placeholder="your@email.com"
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      className={errors.userEmail ? "border-red-500" : ""}
                    />
                    {errors.userEmail && <p className="text-xs text-red-500">{errors.userEmail}</p>}
                  </div>
                </div>
                
                <div className="bg-muted/50 rounded-lg p-4 max-w-md mx-auto">
                  <p className="text-xs text-muted-foreground text-center">
                    Your information is secure and will only be used to send your car valuation report.
                  </p>
                </div>
              </div>
              
              {/* Sticky action bar for better visibility */}
              <div className="sticky bottom-0 left-0 right-0 bg-card border-t border-border p-4 mt-6 flex justify-between items-center z-10 shadow-lg">
                <Button type="button" variant="outline" onClick={previousStep} className="px-6">
                  Previous Step
                </Button>
                <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-2.5 font-semibold">
                  Get Valuation
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </form>
  );
};

export default CarValuationForm;
