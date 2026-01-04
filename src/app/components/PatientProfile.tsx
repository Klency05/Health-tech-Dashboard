import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ArrowLeft, User, Phone, MapPin, Calendar, Activity, Heart, Droplets, AlertCircle, FileText } from "lucide-react";

interface PatientProfileProps {
  patientId: string;
  onBack: () => void;
  onViewRiskAnalysis: () => void;
}

export function PatientProfile({ patientId, onBack, onViewRiskAnalysis }: PatientProfileProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-4 py-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex-1">
              <h1 className="font-semibold text-gray-900">Patient Profile</h1>
              <p className="text-sm text-gray-600">ID: PT-{patientId}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-4">
        {/* Patient Info Card */}
        <Card className="p-4 bg-white">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-teal-600" />
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h2 className="font-semibold text-gray-900">Priya Sharma</h2>
                  <p className="text-sm text-gray-600">28 years • Female</p>
                </div>
                <Badge className="bg-red-100 text-red-700 border border-red-300">
                  High Risk
                </Badge>
              </div>
              
              <div className="space-y-2 mt-3">
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span>Rampur Village, Ward 3</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span>Registered: Jan 15, 2025</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Condition Card */}
        <Card className="p-4 bg-gradient-to-br from-blue-50 to-teal-50">
          <div className="flex items-start gap-3">
            <Activity className="w-5 h-5 text-teal-600 mt-1" />
            <div>
              <h3 className="font-medium text-gray-900">Current Condition</h3>
              <p className="text-sm text-gray-700 mt-1">Pregnancy - 32 weeks (8th month)</p>
              <p className="text-sm text-gray-600 mt-1">Expected Due Date: March 8, 2026</p>
            </div>
          </div>
        </Card>

        {/* AI Alert */}
        <Card className="p-4 bg-red-50 border-red-200">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 mt-1" />
            <div className="flex-1">
              <h3 className="font-medium text-red-900">AI Risk Alert</h3>
              <p className="text-sm text-red-700 mt-1">
                Elevated BP detected. Recommend immediate doctor consultation.
              </p>
              <Button 
                className="mt-3 bg-red-600 hover:bg-red-700 text-white"
                onClick={onViewRiskAnalysis}
              >
                View Full Risk Analysis
              </Button>
            </div>
          </div>
        </Card>

        {/* Vitals Section */}
        <div>
          <h3 className="font-medium text-gray-900 mb-3">Latest Vitals</h3>
          <div className="grid grid-cols-1 gap-3">
            {/* Blood Pressure */}
            <Card className="p-4 bg-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                    <Heart className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Blood Pressure</p>
                    <p className="font-semibold text-gray-900">152/94 mmHg</p>
                  </div>
                </div>
                <Badge className="bg-red-100 text-red-700">High</Badge>
              </div>
              <p className="text-xs text-gray-600 mt-2">Recorded: Jan 2, 2026</p>
            </Card>

            {/* Blood Sugar */}
            <Card className="p-4 bg-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Droplets className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Blood Sugar (Fasting)</p>
                    <p className="font-semibold text-gray-900">98 mg/dL</p>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-700">Normal</Badge>
              </div>
              <p className="text-xs text-gray-600 mt-2">Recorded: Jan 2, 2026</p>
            </Card>

            {/* Hemoglobin */}
            <Card className="p-4 bg-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                    <Activity className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Hemoglobin (Hb)</p>
                    <p className="font-semibold text-gray-900">10.2 g/dL</p>
                  </div>
                </div>
                <Badge className="bg-amber-100 text-amber-700">Low</Badge>
              </div>
              <p className="text-xs text-gray-600 mt-2">Recorded: Dec 28, 2025</p>
            </Card>
          </div>
        </div>

        {/* Visit Timeline */}
        <div>
          <h3 className="font-medium text-gray-900 mb-3">Visit Timeline</h3>
          <Card className="p-4 bg-white">
            <div className="space-y-4">
              {/* Visit 1 */}
              <div className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center">
                    <FileText className="w-4 h-4 text-teal-600" />
                  </div>
                  <div className="w-px h-full bg-gray-200 mt-2"></div>
                </div>
                <div className="flex-1 pb-4">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-medium text-gray-900">Home Visit</p>
                    <p className="text-xs text-gray-600">Jan 2, 2026</p>
                  </div>
                  <p className="text-sm text-gray-600">BP check, weight monitoring. High BP detected.</p>
                  <p className="text-xs text-teal-600 mt-1">by ASHA Kavita</p>
                </div>
              </div>

              {/* Visit 2 */}
              <div className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <FileText className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="w-px h-full bg-gray-200 mt-2"></div>
                </div>
                <div className="flex-1 pb-4">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-medium text-gray-900">PHC Checkup</p>
                    <p className="text-xs text-gray-600">Dec 28, 2025</p>
                  </div>
                  <p className="text-sm text-gray-600">Routine antenatal checkup. Hb test done.</p>
                  <p className="text-xs text-blue-600 mt-1">by Dr. Meera Singh</p>
                </div>
              </div>

              {/* Visit 3 */}
              <div className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center">
                    <FileText className="w-4 h-4 text-teal-600" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-medium text-gray-900">Home Visit</p>
                    <p className="text-xs text-gray-600">Dec 20, 2025</p>
                  </div>
                  <p className="text-sm text-gray-600">Nutrition counseling, IFA tablets provided.</p>
                  <p className="text-xs text-teal-600 mt-1">by ASHA Kavita</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 pb-6">
          <Button variant="outline" className="h-12">
            Record Visit
          </Button>
          <Button className="h-12 bg-blue-600 hover:bg-blue-700">
            Request Consult
          </Button>
        </div>
      </div>
    </div>
  );
}
